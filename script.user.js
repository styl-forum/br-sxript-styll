// ==UserScript==
// @name         Black Russia | Центр Модератора
// @namespace    https://forum.blackrussia.online
// @version      3.0.0
// @description  Меню модерации, шаблоны ответов, наказания, префиксы, меню игроков. by K.Mansory
// @author       K.Mansory
// @match        https://forum.blackrussia.online/*
// @grant        GM_setClipboard
// @grant        GM.setClipboard
// @grant        GM_addStyle
// @icon         https://i.postimg.cc/28kMdmFG/e65d50f699ab952ca89c8525058c4a0d.gif
// @run-at       document-end
// @license      MIT
// ==/UserScript==

(function () {
  'use strict';

  if (window.__brModCenterV2) return;
  window.__brModCenterV2 = true;


// ==================== ПРЕФИКСЫ ====================
var PREFIX = {
    VAGNO: 1,
    PIN: 2,
    RESHENO: 6,
    CLOSE: 7,
    ACCEPT: 8,
    WATCHED: 9,
    COMMAND: 10,
    SPECIAL_ADMIN: 11,
    MAIN_ADMIN: 12,
    TECH: 13,
    CHECKED: 15,
    MODERATION: 20,
    REALIZED: 5,
    UNACCEPT: 4,
    WAIT: 14
};

// ==================== ССЫЛКИ НА ПРАВИЛА ПОДАЧИ ====================
var RULES_LINKS = {
    COMPLAINT_PLAYERS: "https://forum.blackrussia.online/threads/Правила-подачи-жалоб-на-игроков.3429394/",
    COMPLAINT_ADMINS: "https://forum.blackrussia.online/threads/Правила-подачи-жалоб-на-администрацию.3429349/",
    APPEAL: "https://forum.blackrussia.online/threads/Правила-подачи-заявки-на-обжалование-наказания.3429398/",
    BIOGRAPHY: "https://forum.blackrussia.online/threads/Правила-составления-rp-биографии.13425782/",
    RP_SITUATION: "https://forum.blackrussia.online/threads/Правила-составления-rp-ситуации.13425780/",
    UNOFF_ORG: "https://forum.blackrussia.online/threads/Правила-создания-неофициальной-rp-организации.13425777/"
};

// ==================== ФУНКЦИЯ ПОЛУЧЕНИЯ ДАННЫХ ТЕМЫ ====================
function getThreadData() {
    var authorElement = document.querySelector('a.username');
    var authorID = authorElement ? authorElement.getAttribute('data-user-id') : '0';
    var authorName = authorElement ? authorElement.innerHTML.trim() : 'пользователь';

    var hours = new Date().getHours();
    var greeting = '';
    if (hours >= 5 && hours < 12) {
        greeting = 'Доброе утро';
    } else if (hours >= 12 && hours < 17) {
        greeting = 'Добрый день';
    } else if (hours >= 17 && hours < 23) {
        greeting = 'Добрый вечер';
    } else {
        greeting = 'Доброй ночи';
    }

    return {
        user: {
            id: authorID,
            name: authorName,
            mention: '[USER=' + authorID + ']' + authorName + '[/USER]'
        },
        greeting: greeting
    };
}

// ==================== ФУНКЦИИ ДЛЯ РЕДАКТИРОВАНИЯ ТЕМЫ ====================
// customTitle — опционально: новый заголовок темы (ник | нарушение)
// Возвращает Promise, чтобы pasteContent мог дождаться смены заголовка перед autoSend
function editThreadData(prefixId, pin, customTitle) {
    var threadTitle = document.querySelector('.p-title-value');
    if (!threadTitle) {
        console.warn('[BR] .p-title-value не найден');
        return Promise.resolve(false);
    }

    var titleText = threadTitle.lastChild ? threadTitle.lastChild.textContent : threadTitle.textContent;
    titleText = (titleText || '').trim();
    if (customTitle && String(customTitle).trim()) {
        titleText = String(customTitle).trim();
    }

    // Надёжный URL: origin + pathname без query/hash + /edit
    var path = (location.pathname || '').replace(/\/+$/, '');
    var editUrl = location.origin + path + '/edit';

    var formData = new FormData();
    // prefix_id только если явно задан — иначе не трогаем текущий префикс
    if (prefixId != null && prefixId !== "") {
        formData.append('prefix_id', prefixId);
    }
    formData.append('title', titleText);
    if (pin) formData.append('sticky', 1);

    var token = document.querySelector('input[name="_xfToken"]');
    if (token && token.value) {
        formData.append('_xfToken', token.value);
    } else {
        console.warn('[BR] _xfToken не найден — edit может не пройти');
    }

    // XenForo AJAX extras
    formData.append('_xfRequestUri', location.pathname + location.search);
    formData.append('_xfWithData', '1');
    formData.append('_xfResponseType', 'json');

    console.log('[BR] editThreadData →', editUrl, '| title=', titleText, '| prefix=', prefixId);

    return fetch(editUrl, {
        method: 'POST',
        body: formData,
        credentials: 'same-origin',
        headers: {
            'X-Requested-With': 'XMLHttpRequest'
        }
    }).then(function (res) {
        if (!res.ok) {
            console.error('[BR] edit HTTP', res.status, res.statusText);
            return res.text().then(function (t) {
                console.error('[BR] body', (t || '').slice(0, 400));
                return false;
            });
        }
        // Обновляем заголовок на странице сразу (сервер уже принял)
        if (customTitle && String(customTitle).trim()) {
            try {
                var labels = threadTitle.querySelectorAll('.label, .labelLink, a.label');
                var labelHtml = '';
                for (var i = 0; i < labels.length; i++) {
                    labelHtml += labels[i].outerHTML + ' ';
                }
                // сохраняем лейблы префикса, меняем только текст
                if (labelHtml) {
                    threadTitle.innerHTML = labelHtml + String(customTitle).trim();
                } else if (threadTitle.lastChild && threadTitle.lastChild.nodeType === 3) {
                    threadTitle.lastChild.textContent = ' ' + String(customTitle).trim();
                } else {
                    threadTitle.textContent = String(customTitle).trim();
                }
            } catch (eDom) {
                console.warn('[BR] DOM title update failed', eDom);
            }
        }
        return res.json().then(function (data) {
            console.log('[BR] edit OK', data);
            return true;
        }).catch(function () {
            // ответ не JSON — часто всё равно успех
            console.log('[BR] edit response not JSON, status', res.status);
            return true;
        });
    }).catch(function (err) {
        console.error('[BR] Ошибка смены префикса/заголовка:', err);
        return false;
    });
}

// ==================== НИКИ НАРУШИТЕЛЯ (общий выбор для темы) ====================
var selectedOffenderNick = null;
var selectedOffenderPageKey = null;

function getComplaintPageKey() {
    return location.pathname;
}

function getSelectedOffenderNick() {
    var key = getComplaintPageKey();
    if (selectedOffenderPageKey !== key) {
        selectedOffenderNick = null;
        selectedOffenderPageKey = key;
    }
    return selectedOffenderNick;
}

function setSelectedOffenderNick(nick) {
    selectedOffenderNick = nick || null;
    selectedOffenderPageKey = getComplaintPageKey();
}

function getComplaintText() {
    var msg = document.querySelector('.messageList .message:first-child .messageText') ||
              document.querySelector('article.message:first-of-type .bbWrapper') ||
              document.querySelector('.block--messages article.message:first-of-type .bbWrapper') ||
              document.querySelector('.message-body .bbWrapper') ||
              document.querySelector('.bbWrapper');
    if (!msg) return "";
    return (msg.innerText || msg.textContent || "").replace(/\r/g, "\n");
}

function isLikelyGameNick(nick) {
    if (!nick || nick.length < 3 || nick.length > 24) return false;
    // Игровые ники BR: латиница, часто с _
    if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(nick)) return false;
    // Должен быть либо _, либо смесь регистра / длина как у RP-ника
    var stop = /^(http|https|www|jpg|png|jpeg|com|ru|online|blackrussia|nick|name|player|nick_name|your|admin|moder|mute|ban|jail|warn|kick|flood|caps|true|false|null|size|font|color|center|quote|image|proof|video|youtube)$/i;
    if (stop.test(nick)) return false;
    return true;
}

// Собирает ВСЕ ники + рекомендуемый из п.2 формы. П.1 «Ваш ник» НЕ рекомендуется.
function collectComplaintNicks() {
    var text = getComplaintText();
    var recommended = null;
    var all = [];
    var seen = {};

    function addNick(n, asRecommended) {
        if (!n) return;
        n = String(n).trim().replace(/^[@«"']+|[@»"']+$/g, "");
        if (!isLikelyGameNick(n)) return;
        if (!seen[n.toLowerCase()]) {
            seen[n.toLowerCase()] = true;
            all.push(n);
        }
        if (asRecommended && !recommended) recommended = n;
    }

    if (text) {
        var lines = text.split(/\n+/);
        for (var i = 0; i < lines.length; i++) {
            var line = lines[i].trim();
            if (!line) continue;

            // П.2 — ник нарушителя (рекомендуем)
            // «2. Nick_Name игрока: Nikita_Advocate»
            // «Игровой никнейм нарушителя: Nikita_Advocate»
            var mOff = line.match(/(?:^|\b)2[\.\):]\s*(?:игровой\s+)?(?:nick_?name|ник(?:нейм)?)\s*(?:игрока|нарушител[яь])\s*[:\-–—]\s*([A-Za-z][A-Za-z0-9_]{2,23})/i)
                    || line.match(/(?:игровой\s+)?(?:nick_?name|ник(?:нейм)?)\s*(?:игрока|нарушител[яь])\s*[:\-–—]\s*([A-Za-z][A-Za-z0-9_]{2,23})/i);
            if (mOff) {
                addNick(mOff[1], true);
                continue;
            }

            // П.1 — «Ваш ник» — только в список, НЕ recommended
            if (/ваш/i.test(line) && /(?:nick_?name|ник)/i.test(line)) {
                var mAuthor = line.match(/[:\-–—]\s*([A-Za-z][A-Za-z0-9_]{2,23})\s*$/);
                if (mAuthor) addNick(mAuthor[1], false);
                continue;
            }
        }

        // Все игровые ники из текста для ручного выбора
        var allNicks = text.match(/\b[A-Za-z][A-Za-z0-9_]{2,23}\b/g) || [];
        for (var j = 0; j < allNicks.length; j++) addNick(allNicks[j], false);
    }

    // Рекомендованный в начале списка
    if (recommended) {
        all = [recommended].concat(all.filter(function (n) {
            return n.toLowerCase() !== recommended.toLowerCase();
        }));
    }

    return { all: all, recommended: recommended };
}

function getViolationLabel(itemTitle) {
    if (!itemTitle) return "";
    return String(itemTitle)
        .replace(/✈️/g, "")
        .replace(/━+/g, "")
        .replace(/^\s*\d+\.\d+\s*[|–—-]?\s*/i, "")
        .trim();
}

// Общий блок выбора нарушителя (НЕ внутри карточки ответа)
function renderOffenderPicker(container) {
    var data = collectComplaintNicks();
    var selected = getSelectedOffenderNick();

    // Если есть recommended и ещё ничего не выбрано — НЕ авто-выбираем,
    // только помечаем как рекомендуемый в UI
    var box = document.createElement("div");
    box.className = "brv2-card";
    box.style.marginBottom = "12px";

    var html = '<div style="font-weight:700;margin-bottom:8px">👤 ВЫБОР НАРУШИТЕЛЯ</div>';

    if (selected) {
        html += '<div style="margin-bottom:8px;color:#8f8">Выбран: <b>' + selected + '</b></div>';
    } else {
        html += '<div style="margin-bottom:8px;color:#fa0">Выбран: не выбран</div>';
    }

    if (data.all.length) {
        html += '<div class="brv2-sec" style="margin-top:4px">Найденные ники</div><div id="br-nick-list"></div>';
    } else {
        html += '<div style="color:#fa0;margin:8px 0">⚠️ Никнеймы не найдены</div>';
    }

    html += '<div class="brv2-act" style="margin-top:8px">' +
            '<button type="button" class="brv2-s" id="br-nick-manual">✏️ Ввести вручную</button>' +
            (selected ? '<button type="button" class="brv2-s" id="br-nick-clear">Сбросить</button>' : '') +
            '</div>';

    box.innerHTML = html;
    container.appendChild(box);

    var listEl = box.querySelector("#br-nick-list");
    if (listEl) {
        data.all.forEach(function (n) {
            var chip = document.createElement("span");
            chip.className = "brv2-chip";
            var isSel = selected && selected.toLowerCase() === n.toLowerCase();
            var isRec = data.recommended && data.recommended.toLowerCase() === n.toLowerCase();
            chip.textContent = n + (isRec && !isSel ? " ★" : "");
            if (isSel) {
                chip.style.background = "#ffd700";
                chip.style.color = "#111";
                chip.style.fontWeight = "700";
            }
            chip.onclick = function () {
                setSelectedOffenderNick(n);
                // перерисовать текущий экран
                if (nav.length) nav[nav.length - 1]();
            };
            listEl.appendChild(chip);
        });
    }

    var manBtn = box.querySelector("#br-nick-manual");
    if (manBtn) {
        manBtn.onclick = function () {
            var entered = prompt("Введите ник нарушителя:", selected || "");
            if (entered != null && entered.trim()) {
                setSelectedOffenderNick(entered.trim());
                if (nav.length) nav[nav.length - 1]();
            }
        };
    }
    var clrBtn = box.querySelector("#br-nick-clear");
    if (clrBtn) {
        clrBtn.onclick = function () {
            setSelectedOffenderNick(null);
            if (nav.length) nav[nav.length - 1]();
        };
    }
}

function closeThread() {
    var checkbox = document.querySelector('input[name="thread_open"]');
    if (checkbox && checkbox.checked) {
        checkbox.checked = false;
        checkbox.dispatchEvent(new Event('change', { bubbles: true }));
    }
}

// ==================== ФУНКЦИЯ ПОДСТАНОВКИ ДАННЫХ ====================
function processTemplate(content, threadData) {
    var processed = content
        .replace(/\{\{greeting\}\}/g, threadData.greeting)
        .replace(/\{\{user\.mention\}\}/g, threadData.user.mention)
        .replace(/\{\{user\.name\}\}/g, threadData.user.name)
        .replace(/\[BR\]/g, '<br>');

    processed = processed.replace(/Приятной игры/g, '[COLOR=#FFFFFF]Приятной игры[/COLOR]');
    processed = processed.replace(/С уважением, администрация сервера/g, 'С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]');

    return processed;
}

// ==================== ФУНКЦИЯ ВСТАВКИ И ОТПРАВКИ ====================
function pasteContent(content, send, btn, threadData) {
    var editor = document.querySelector('.fr-element.fr-view');
    if (!editor) {
        alert('❌ Редактор не найден');
        return;
    }

    // customTitle применяется только если явно передан (ник найден / введён вручную)
    var customTitle = (btn && btn._customTitle) ? String(btn._customTitle).trim() : "";

    var editPromise = Promise.resolve(true);
    if (btn.prefixId || customTitle) {
        editPromise = editThreadData(
            btn.prefixId != null ? btn.prefixId : null,
            btn.needPin || false,
            customTitle || null
        );
    }

    var processedContent = processTemplate(content, threadData);

    if (editor.innerHTML === '' || editor.innerHTML === '<p><br></p>') {
        editor.innerHTML = processedContent;
    } else {
        editor.innerHTML = editor.innerHTML + '<br><br>' + processedContent;
    }
    editor.dispatchEvent(new Event('input', { bubbles: true }));

    if (btn.needClose) {
        closeThread();
    }

    function doSend() {
        if (send) {
            // небольшая пауза после edit, чтобы XenForo успел зафиксировать
            setTimeout(function() {
                var sendBtn = document.querySelector('.button--icon--reply');
                if (sendBtn) sendBtn.click();
            }, 400);
        } else {
            alert('📋 Шаблон скопирован в редактор. Нажмите "Ответить" для отправки.');
        }
    }

    // Ждём смену заголовка (макс ~2.5с), потом шлём ответ
    var timed = new Promise(function (resolve) {
        setTimeout(function () { resolve(false); }, 2500);
    });
    Promise.race([editPromise, timed]).then(function () {
        doSend();
    }).catch(function () {
        doSend();
    });
}

// ==================== ШАБЛОНЫ ====================
var buttons = [

    // ========== ПРИВЕТСТВИЕ ==========
    { title: '━━━━━━━━━━━ 👋 ПРИВЕТСТВИЕ ━━━━━━━━━━━', isHeader: true },

    { title: 'Приветствие + свой текст', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FFA500]▪ (Свой текст)[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: false, prefixId: null, needClose: false, needPin: false },

    // ========== ПЕРЕНАПРАВИТЬ В ДРУГИЕ РАЗДЕЛЫ ==========
    { title: '━━━━━━━━━━━ 🔄 ПЕРЕНАПРАВИТЬ В ДРУГИЕ РАЗДЕЛЫ ━━━━━━━━━━━', isHeader: true },

    { title: 'В ЖБ НА АДМ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Вы ошиблись разделом. Обратитесь в раздел "Жалобы на администрацию".[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.CLOSE, needClose: true, needPin: false },

    { title: 'В ЖБ НА ТЕХ СПЕЦ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Вы ошиблись разделом. Обратитесь в раздел "Жалобы на технических специалистов" — [URL]https://forum.blackrussia.online/forums/Жалобы-на-технических-специалистов.490/[/URL][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.CLOSE, needClose: true, needPin: false },

    { title: 'В ЖБ НА ЛД ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Вы ошиблись разделом. Обратитесь в раздел "Жалобы на лидеров".[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.CLOSE, needClose: true, needPin: false },

    { title: 'В ЖБ НА СОТРУДНИКОВ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Вы ошиблись разделом. Обратитесь в раздел необходимой Вам организации и оставьте там "Жалобу на сотрудников".[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.CLOSE, needClose: true, needPin: false },

    { title: 'В ЖБ НА ИГРОКОВ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Вы ошиблись разделом. Обратитесь в раздел "Жалобы на игроков".[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.CLOSE, needClose: true, needPin: false },

    { title: 'В ТЕХ.РАЗДЕЛ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Вы ошиблись разделом. Обратитесь в "Технический раздел".[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.CLOSE, needClose: true, needPin: false },

    { title: 'В ОБЖ Наказаний ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Обратитесь в раздел обжалований наказаний.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.CLOSE, needClose: true, needPin: false },

    // ========== ЖАЛОБЫ НА АДМИНИСТРАЦИЮ ==========
    { title: '━━━━━━━━━━━ 👥 ЖАЛОБЫ НА АДМИНИСТРАЦИЮ ━━━━━━━━━━━', isHeader: true },

    { title: 'НЕТ ДОК-В (адм) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
В Вашей жалобе отсутствуют доказательства, а значит в рассмотрении отказано.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_ADMINS}]Правила подачи жалобы на администрацию[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Нужен Фрапс ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.4.[/COLOR] Жалобы, в которых требуются доказательства не только скриншотом, но и видео, должны содержать его.[BR][BR]Пример: nRP обман, игнорирование репорта, ответный DM и так далее.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_ADMINS}]Правила подачи жалобы на администрацию[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Неадекватная ЖБ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша жалоба составлена неадекватно. Впредь не допускайте подобных высказываний, иначе Ваш форумный аккаунт может быть заблокирован.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_ADMINS}]Правила подачи жалобы на администрацию[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Прошло 48 часов ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.1.[/COLOR] Срок написания жалобы составляет два дня (48 часов) с момента совершенного нарушения со стороны администратора сервера.[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] в случае истечения срока жалоба рассмотрению не подлежит.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_ADMINS}]Правила подачи жалобы на администрацию[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'От 3-го лица ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша жалоба составлена от третьего лица.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_ADMINS}]Правила подачи жалобы на администрацию[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Уже дан ответ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
В прошлых темах Вам уже был дан корректный ответ. Просьба не создавать дубликаты данной темы, иначе ваш форумный аккаунт может быть заблокирован.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Наказание по ошибке ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Проведя беседу с администратором было выяснено, что наказание было выдано по ошибке. Наказание будет снято в течение 24-х часов.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: 'Беседа с админом ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша жалоба одобрена. Благодарим за предоставленную информацию, в сторону администратора будут приняты необходимые меры.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: 'Нарушений нет ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Исходя из выше предоставленных доказательств, нарушений со стороны администратора не имеется.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_ADMINS}]Правила подачи жалобы на администрацию[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Наказание верное ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
После тщательной проверки доказательств администратора, было принято решение, что наказание было выдано верно.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_ADMINS}]Правила подачи жалобы на администрацию[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Не работает док-во ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваши доказательства находятся не в рабочем состоянии.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_ADMINS}]Правила подачи жалобы на администрацию[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.CLOSE, needClose: true, needPin: false },

    { title: 'УЖЕ НА РАССМ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша прошлая тема уже находится на рассмотрение. Просьба не создавать дубликаты данной темы.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.CLOSE, needClose: true, needPin: false },

    { title: 'Не по форме (адм) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша жалоба составлена не по форме.[BR][BR]
Форма подачи жалобы на администрацию:[BR]
1. Ваш Nick_Name:[BR]
2. Nick_Name администратора:[BR]
3. Дата выдачи/получения наказания:[BR]
4. Суть жалобы:[BR]
5. Доказательство:[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_ADMINS}]Правила подачи жалобы на администрацию[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Недостаточно док-в (адм) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Недостаточно доказательств на нарушения со стороны администрации.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_ADMINS}]Правила подачи жалобы на администрацию[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Док-ва отредактированы (адм) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.7.[/COLOR] Доказательства должны быть в первоначальном виде.[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] видеодоказательства, которые были отредактированы и на которых присутствует посторонняя музыка, неадекватная речь, нецензурные слова или выражения, могут быть не рассмотрены в качестве доказательств. Если видеодоказательство длится более 3 минут, Вы должны указать тайм-коды нарушений.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_ADMINS}]Правила подачи жалобы на администрацию[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Подделка док-в ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваши доказательства являются подделкой.[BR][BR]
Ваш форумный аккаунт будет заблокирован.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_ADMINS}]Правила подачи жалобы на администрацию[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Док-ва в соц.сети (адм) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.6.[/COLOR] Прикрепление доказательств обязательно.[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] загрузка доказательств в соц. сети (ВКонтакте, instagram) запрещается, доказательства должны быть загружены на фото/видео хостинги (YouTube, Япикс, imgur).[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_ADMINS}]Правила подачи жалобы на администрацию[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Нету /time (адм) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.2.[/COLOR] Если на жалобе отсутствует /time, она может быть отклонена.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_ADMINS}]Правила подачи жалобы на администрацию[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Нужен скрин БАНА ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
На Ваших доказательствах отсутствует скриншот окна бана при входе на сервер.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_ADMINS}]Правила подачи жалобы на администрацию[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'АДМ СНЯТ-НАКАЗ СНИМУ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Администратор больше не находится на своей должности. Ваше наказание будет снято.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: 'Плохое качество (адм) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваши доказательства находятся в плохом качестве. В рассмотрении отказано.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_ADMINS}]Правила подачи жалобы на администрацию[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Док-ва обрываются (адм) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваши видео доказательства обрываются. В рассмотрении отказано.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_ADMINS}]Правила подачи жалобы на администрацию[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    // ========== ОБЖАЛОВАНИЯ ==========
    { title: '━━━━━━━━━━━ ⚖️ ОБЖАЛОВАНИЯ ━━━━━━━━━━━', isHeader: true },

    { title: 'НРП ОБМ (обж) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#7FFF04]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Для дальнейшего обжалования блокировки за NonRP обман, Вам стоит связаться с обманутой стороной. С данным игроком вы должны договориться о возврате украденного имущества. Только после этого мы сможем рассмотреть ваше обжалование.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, администрация сервера
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Обж Одобрено ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваше обжалование было одобрено.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: 'Обж Отказ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваше обжалование было отказано.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.APPEAL}]Правила подачи заявки на обжалование наказания[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Обж не по форме ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваше обжалование составлено не по форме.[BR][BR]
Форма подачи обжалования:[BR]
1. Ваш Nick_Name:[BR]
2. Nick_Name администратора:[BR]
3. Дата выдачи/получения наказания:[BR]
4. Суть заявки:[BR]
5. Доказательство:[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.APPEAL}]Правила подачи заявки на обжалование наказания[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Обжалованию не подлежит ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Данное наказание которое вам выдано - обжалованию не подлежит.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.APPEAL}]Правила подачи заявки на обжалование наказания[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Заявка от третьего лица ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Заявка от третьего лица не принимается. Заявка должна быть подана владельцем аккаунта.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.APPEAL}]Правила подачи заявки на обжалование наказания[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Не указаны данные (обж) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.2.[/COLOR] Игровой ник автора заявки, ник администратора, дата выдачи наказания должны быть указаны в соответствии с правилами подачи, даже если эта информация присутствует на доказательствах или в тексте заявки.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.APPEAL}]Правила подачи заявки на обжалование наказания[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Док-ва в соц сетях (обж) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.3.[/COLOR] Прикрепление доказательств обязательно.[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] загрузка доказательств в соц. сети (ВКонтакте, Одноклассники) запрещается, доказательства должны быть загружены на фото или видео хостинги. Доказательства при этом должны быть доступны к просмотру.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.APPEAL}]Правила подачи заявки на обжалование наказания[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Док-ва отредактированы (обж) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.4.[/COLOR] Доказательства должны быть в первоначальном виде.[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] видеодоказательства, которые были отредактированы и на которых присутствует посторонняя музыка, неадекватная речь, нецензурные слова или выражения, могут быть не рассмотрены в качестве доказательств. Если видеодоказательство длится более 3 минут, Вы должны указать тайм-коды нарушений.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.APPEAL}]Правила подачи заявки на обжалование наказания[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'ОБЖ ОДОБР СНИЖЕН ДО 1 ДНЯ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваше обжалование одобрено.[BR][BR]
Срок блокировки Вашего аккаунта был снижен до 1 дня.[BR][BR]
Впредь не допускайте подобных ошибок, в дальнейшем в обжаловании может быть отказано.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: 'ОБЖ ОДОБР СНИЖЕН ДО 7 ДНЕЙ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваше обжалование одобрено.[BR][BR]
Срок блокировки Вашего аккаунта был снижен до 7 дней.[BR][BR]
Впредь не допускайте подобных ошибок, в дальнейшем в обжаловании может быть отказано.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: 'ОБЖ ОДОБР СНИЖЕН ДО 15 ДНЕЙ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваше обжалование одобрено.[BR][BR]
Срок блокировки Вашего аккаунта был снижен до 15 дней.[BR][BR]
Впредь не допускайте подобных ошибок, в дальнейшем в обжаловании может быть отказано.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: 'ОБЖ ОДОБР СНИЖЕН ДО 30 ДНЕЙ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваше обжалование одобрено.[BR][BR]
Срок блокировки Вашего аккаунта был снижен до 30 дней.[BR][BR]
Впредь не допускайте подобных ошибок, в дальнейшем в обжаловании может быть отказано.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: 'Док-ва не работают / приватны ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваши доказательства не работают или находятся в приватном/закрытом доступе. Подайте обжалование снова, загрузив доказательства в рабочем и доступном виде.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.APPEAL}]Правила подачи заявки на обжалование наказания[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Дубликат ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ответ был дан в предыдущей теме. Просьба не создавать дубликаты, иначе форумный аккаунт может быть заблокирован.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Плохое качество (обж) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваши доказательства находятся в плохом качестве. В рассмотрении отказано.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.APPEAL}]Правила подачи заявки на обжалование наказания[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    // ========== ЖАЛОБЫ НА ИГРОКОВ ==========
    { title: '━━━━━━━━━━━ 👥 ЖАЛОБЫ НА ИГРОКОВ ━━━━━━━━━━━', isHeader: true },

    { title: 'На каждого ОДНА ЖБ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
На каждого игрока жалоба пишется отдельно.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Проблема с Условиями ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
На ваших доказательствах отсутствуют условия сделки или они расписаны не корректно.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Нет /time ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.2.[/COLOR] Если на жалобе отсутствует /time, она может быть отклонена.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: '3+ Дня ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.1.[/COLOR] Срок написания жалобы составляет три дня (72 часа) с момента совершенного нарушения со стороны игрока сервера.[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] в случае истечения срока жалоба рассмотрению не подлежит.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'ЖБ ОТ 3-ГО ЛИЦА ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша жалоба составлена от третьего лица.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Дубликат (игр) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ранее Вам уже был дан корректный ответ на подобную жалобу, просьба не создавать дубликаты этой темы, иначе Ваш форумный аккаунт может быть заблокирован.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'ДОЛГ ЧЕРЕЗ ТРЕЙД ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.57.[/COLOR] Запрещается брать в долг игровые ценности и не возвращать их. | Ban 30 дней / permban[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] займ может быть осуществлен только через зачисление игровых ценностей на банковский счет, максимальный срок займа 30 календарных дней, если займ не был возвращен, аккаунт должника блокируется;[BR]• [COLOR=#FF0000]Примечание:[/COLOR] при невозврате игровых ценностей общей стоимостью менее 5 миллионов включительно аккаунт будет заблокирован на 30 дней, если более 5 миллионов, аккаунт будет заблокирован навсегда;[BR]• [COLOR=#FF0000]Примечание:[/COLOR] жалоба на игрока, который занял игровые ценности и не вернул в срок, подлежит рассмотрению только при наличии подтверждения суммы и условий займа в игровом процессе, меры в отношении должника могут быть приняты только при наличии жалобы и доказательств. Жалоба на должника подается в течение 10 дней после истечения срока займа. Договоры вне игры не будут считаться доказательствами.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Игрок наказан ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок был наказан, спасибо за предоставленную информацию.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.CLOSE, needClose: true, needPin: false },

    { title: 'Неадекватная ЖБ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша жалоба составлена неадекватно. Впредь не допускайте подобных высказываний, иначе Ваш форумный аккаунт может быть заблокирован.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Не по форме ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша жалоба составлена не по форме.[BR][BR]
Форма подачи жалоб на игроков:[BR]
1. Ваш Nick_Name:[BR]
2. Nick_Name игрока:[BR]
3. Суть жалобы:[BR]
4. Доказательство:[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Нарушения не найдены ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Просмотрев предоставленные доказательства, выношу вердикт. Нарушений со стороны игрока не обнаружено.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'НЕ просматриваем чат ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Данный чат не подлежит рассмотрению.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'ДОНАТ НА ИВ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.28.[/COLOR] Запрещена покупка/продажа внутриигровой валюты за реальные деньги в любом виде | PermBan с обнулением аккаунта + ЧС проекта[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] любые попытки купить или продать внутриигровую валюту, интересоваться этим у других игроков или обсуждать это – наказуемо.[BR]• [COLOR=#FF0000]Примечание:[/COLOR] обмен донат-услуг на игровую валюту запрещен.[BR]• [COLOR=#FF0000]Примечание:[/COLOR] нельзя обменивать донат валюту (например, рубли, пополненные через сайт) на игровые ценности и наоборот.[BR]• [COLOR=#FF0000]Пример:[/COLOR] пополнение донат-счёта другого игрока в обмен на игровую валюту или другие ценности запрещено.[BR]• [COLOR=#FF0000]Примечание:[/COLOR] продавать или обменивать игровые ценности, которые были куплены за донат-валюту, не запрещено.[BR]• [COLOR=#FF0000]Примечание:[/COLOR] покупка игровой валюты или ценностей через официальный сайт разрешена.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    // ========== ПРОБЛЕМЫ С ДОК-ВАМИ ==========
    { title: '━━━━━━━━━━━ 📷 ПРОБЛЕМЫ С ДОК-ВАМИ ━━━━━━━━━━━', isHeader: true },

    { title: 'Нужен ФРАПС ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.4.[/COLOR] Жалобы, в которых требуются доказательства не только скриншотом, но и видео, должны содержать его.[BR][BR]Пример: nRP обман, DB, ответный DM и так далее.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Ник нарушителя не тот ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.5.[/COLOR] Игровой ник автора жалобы, ник игрока, на которого подается жалоба, должны быть указаны в соответствии с правилами подачи жалоб, даже если эта информация присутствует на доказательствах или в тексте жалобы.[BR][BR]Исправьте ошибки и подайте жалобу снова.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Док-ва в СОЦ.СЕТЯХ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.6.[/COLOR] Прикрепление доказательств обязательно.[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] загрузка доказательств в соц. сети (ВКонтакте, Одноклассники) запрещается, доказательства должны быть загружены на фото или видео хостинги. Доказательства при этом должны быть доступны к просмотру.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Док-ва удалены ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваши доказательства удалены или недоступны для просмотра.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Недостаточно ДОК-В ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Просмотрев предоставленные доказательства, выношу вердикт. Доказательств недостаточно для того, чтобы наказать игрока.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'ССЫЛКА НЕ РАБОТАЕТ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ссылка на ваши доказательства не работает. Проверьте работоспособность Вашей ссылки и отправьте жалобу снова.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'ДОК-ВА ОТРЕДАКТИРОВАНЫ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.7.[/COLOR] Доказательства должны быть в первоначальном виде.[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] видеодоказательства, которые были отредактированы и на которых присутствует посторонняя музыка, неадекватная речь, нецензурные слова или выражения, могут быть не рассмотрены в качестве доказательств. Если видеодоказательство длится более 3 минут, Вы должны указать тайм-коды нарушений.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Отсутствуют ДОК-ВА ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.6.[/COLOR] Прикрепление доказательств обязательно.[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] загрузка доказательств в соц. сети (ВКонтакте, instagram) запрещается, доказательства должны быть загружены на фото/видео хостинги (YouTube, Япикс, imgur).[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'ДОК-ВА Приватны ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваши доказательства закрыты/приватны. Подайте жалобу снова, загрузив доказательства в доступном виде.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'НЕТ сервера ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
На ваших доказательствах отсутствует иконка Вашего игрового сервера.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Плохое качество (док) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваши доказательства находятся в плохом качестве. В рассмотрении отказано.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'ДОК-ВА обрываются ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваши видео доказательства обрываются. В рассмотрении отказано.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.COMPLAINT_PLAYERS}]Правила подачи жалобы на игроков[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Не наказуемо ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Не наказуемо.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.CLOSE, needClose: true, needPin: false },

    // ========== ТАЙМ-КОДЫ ==========
    { title: '━━━━━━━━━━━ ⏱️ ТАЙМ-КОДЫ ━━━━━━━━━━━', isHeader: true },

    { title: 'ТАЙМ-КОДЫ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Так как Ваши видео доказательства длятся более 3 минут, вы должны в течение 24 часов предоставить тайм-коды.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3]Пример оформления:[BR]1. Условия — время.[BR]2. Процесс сделки — время.[BR]3. Момент обмана — время.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR]
[COLOR=#FF0000]Примечание:[/COLOR] тайм-кодов может быть больше. Они должны быть указаны в сути жалобы вместе с видеозаписью.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FFA500]На рассмотрении[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.PIN, needClose: false, needPin: true },

    { title: 'ТАЙМ-КОДЫ НЕ ДЛЯ НРП ОБМ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Так как ваш фрапс длится более 3 минут, вы должны в течение 24 часов предоставить тайм-коды.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3]Пример оформления:[BR]1. Начало нарушения.[BR]2. Само нарушение[BR]3. /time[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR]
[COLOR=#FF0000]Примечание:[/COLOR] тайм-кодов может быть больше. Они должны быть указаны в сути жалобы вместе с видеозаписью.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FFA500]На рассмотрении[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.PIN, needClose: false, needPin: true },

    { title: 'НЕ ДОБАВИЛИ ТАЙМ-КОДЫ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Вы не предоставили тайм-коды, а значит в рассмотрении Вашей жалобы отказано.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    // ========== ROLEPLAY ==========
    { title: '━━━━━━━━━━━ 🎭 ROLEPLAY ━━━━━━━━━━━', isHeader: true },

    { title: '2.01 | nRP поведение ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.01 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.01.[/COLOR] Запрещено поведение, нарушающее нормы Role Play процессов | Jail 30 минут[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] ездить на крышах транспортных средств, бегать или ходить по столам в казино, целенаправленная провокация сотрудников правоохранительных органов с целью развлечения, целенаправленная помеха в проведении различных собеседований и так далее.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.02 | Уход от RP ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.02 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.02.[/COLOR] Запрещено целенаправленно уходить от Role Play процесса все различными способами | Jail 30 минут / Warn[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] уходить в AFK при остановке транспортного средства правоохранительными органами, выходить из игры для избежание смерти, выходить из игры во время процесса задержания или ареста, полное игнорирование отыгровок другого игрока, которые так или иначе могут коснуться Вашего персонажа. Уходить в интерьер или зеленую зону во время перестрелки с целью избежать смерти или уйти от Role Play процесса и так далее.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.03 | nRP Drive ТС ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.03 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.03.[/COLOR] Запрещён NonRP Drive — вождение любого транспортного средства в невозможных для него условиях, а также вождение в неправдоподобной манере | Jail 30 минут[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] нарушением считаются такие действия, как езда на скутере по горам, намеренное создание аварийных ситуаций при передвижении. Передвижение по полям на любом транспорте, за исключением кроссовых мотоциклов и внедорожников.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.04 | Помеха игр проц ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.04 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.04.[/COLOR] Запрещены любые действия способные привести к помехам в игровом процессе, а также выполнению работ, если они этого не предусматривают и если эти действия выходят за рамки игрового процесса данной работы | Ban 10 дней[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR] целенаправленный таран дальнобойщиков, инкассаторов без IC причины.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.05 | nRP обман ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.05 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.05.[/COLOR] Запрещены любые OOC-обманы и их попытки, а также любые IC-обманы с нарушением Role Play правил и логики | 15–30 дней / PermBan[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] после IC договорённости получить денежные средства и сразу же выйти из игры с целью обмана игрока, или же, договорившись через OOC-чат (/n), точно так же получить денежные средства и сразу же выйти из игры, и аналогичные ситуации с игровыми ценностями.[BR]• [COLOR=#FF0000]Примечание:[/COLOR] разблокировка игрового аккаунта нарушителя будет возможна только в случае возврата полной суммы причинённого ущерба либо непосредственно самого имущества, которое было украдено (по решению обманутой стороны). Возврат имущества осуществляется без моральной компенсации.[BR]• [COLOR=#FF0000]Примечание:[/COLOR] перманентная блокировка выдаётся только по факту совершённого обмана. В случае попытки обмана, если он не был завершён и пострадавшая сторона не понесла ущерба, выдаётся временная блокировка.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.07 | AFK без ESC ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.07 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.07.[/COLOR] Запрещено нахождение в AFK без включенного ESC, создающее помеху другим игрокам | Kick[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] созданием помехи считается уход в AFK на дороге, в дверном проёме, у метки вызова транспорта и т.п.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.08 | Аморал. действия ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.08 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.08.[/COLOR] Запрещена любая форма аморальных действий сексуального характера в сторону игроков | Jail 30 минут / Warn[BR][BR]• [COLOR=#FF0000]Исключение:[/COLOR] обоюдное согласие обеих сторон.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.09 | Слив склада ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.09 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.09.[/COLOR] Запрещено сливать склад фракции / семьи путем взятия большого количества ресурсов или превышая допустимый лимит, установленный лидером | Ban 15 - 30 дней / PermBan[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] в описании семьи должны быть указаны условия взаимодействия со складом. Если лидер семьи предоставил неограниченный доступ к складу и забыл снять его, администрация не несет ответственности за возможные последствия. Жалобы по данному пункту правил принимаются только от лидера семьи.[BR]• [COLOR=#FF0000]Примечание:[/COLOR] исключение всех или части игроков из состава семьи без ведома лидера также считается сливом.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.10 | Обман в /do ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.10 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.10.[/COLOR] Запрещено в любой форме обманывать в /do, даже если это в дальнейшем негативно скажется на Вашем игровом персонаже | Jail 30 минут / Warn[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.11 | Фракцион.ТС в ЛЦ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 1.08 общих правил государственных организаций.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.08.[/COLOR] Запрещено использование фракционного транспорта в личных целях | Jail 30 минут[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.12 | Помеха блогерам ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.12 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.12.[/COLOR] Запрещена помеха в работе блогеров, стримеров (медиа лиц), которые находятся на официальном сотрудничестве с проектом | Ban 7 дней[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR] спам в чат оскорблениями и провокационными сообщениями, мешая работе блогера в проведении трансляции и взаимодействии с аудиторией.[BR]• [COLOR=#FF0000]Пример:[/COLOR] игрок умышленно убивает стримера в игре, создавая помеху в процессе стрима.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.13 | DB ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.13 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.13.[/COLOR] Запрещен DB (DriveBy) — намеренное убийство / нанесение урона без веской IC причины на любом виде транспорта | Jail 60 минут[BR][BR]• [COLOR=#FF0000]Исключение:[/COLOR] разрешается на территории проведения мероприятия по захвату упавшего семейного контейнера.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.15 | TK ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.15 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.15.[/COLOR] Запрещен TK (Team Kill) — убийство члена своей или союзной фракции, организации без наличия какой-либо IC причины | Jail 60 минут / Warn (за два и более убийства)[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.16 | SK ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.16 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.16.[/COLOR] Запрещен SK (Spawn Kill) — убийство или нанесение урона на титульной территории любой фракции / организации, на месте появления игрока, а также на выходе из закрытых интерьеров и около них | Jail 60 минут / Warn (за два и более убийства)[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.18 | MG ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.18 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.18.[/COLOR] Запрещён MG (MetaGaming) — использование OOC-информации, которую ваш персонаж никак не мог получить в IC-процессе | Mute 30 минут[BR][BR]• [COLOR=#FF0000]Исключение:[/COLOR] За однократное использование знаков «?» или «!», «))», а также отдельных слов (например, «скин», «донат», «вирты» и др.) в IC-чате, наказание не применяется.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.19 | DM ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.19 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.19.[/COLOR] Запрещён DM (DeathMatch) — убийство или нанесение урона без веской IC-причины | Jail 90 минут[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] разрешён ответный DM в целях защиты, обязательно иметь видеодоказательство в случае наказания администрацией, нанесение урона по транспорту также является нарушением данного пункта правил.[BR][BR]• [COLOR=#FF0000]Исключение:[/COLOR] конфликт между игроками в игровом процессе, территории криминальных организаций, согласованные дуэли между игроками (если они не создают помеху другим игрокам), зона повышенной криминальной активности[BR][BR]На территориях повышенной криминальной активности допускается DM без IC-причины, однако:[BR]- запрещено создавать помехи игрокам, не вовлечённым в конфликт;[BR]- запрещён целенаправленный урон случайным игрокам (в том числе проезжающим мимо);[BR]- администрация оставляет за собой право вводить дополнительные ограничения или полностью приостанавливать действие зоны при поступлении массовых жалоб или выявлении злоупотреблений.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.20 | Mass DM ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.20 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.20.[/COLOR] Запрещен Mass DM (Mass DeathMatch) — убийство или нанесение урона без веской IC причины трем игрокам и более | Warn / Ban 3 - 7 дней[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: 'nRP ВЧ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан за нарушение правил нападения на воинскую часть.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3]За нарушение правил нападения на Войсковую Часть выдаётся предупреждение | Jail 30 минут (NonRP нападение) / Warn (Для сотрудников ОПГ)[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: 'Использование формы ВЧ (NonRP) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан за использование формы военного и путевого листа в личных целях.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3]Участникам криминальных организаций запрещено использовать форму военного и путевой лист в личных целях | Warn NonRP В/Ч[BR][BR]• Примечание: форма военного и путевой лист предназначены исключительно для угона камаза для материалов.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: 'Нападение на ВЧ не через КПП ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан за нападение на воинскую часть не через КПП.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3]Нападение на военную часть разрешено через блокпост "КПП" с последовательностью взлома или взрыва стены, заранее подготовленным динамитом | Warn NonRP В/Ч[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.47 | nRP drive ФУРЫ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.47 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.47.[/COLOR] Запрещено передвигаться по полям на рабочем грузовом транспорте, если это не обусловлено игровым процессом данной работы | Jail 60 минут[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR] курьер ПВЗ, дальнобойщик и инкассатор не имеют права сокращать маршрут через поля. В случае, если на них совершено нападение, они могут использовать поле для попытки скрыться от преследования. Сотрудники МЧС имеют право передвигаться по полям при необходимости оперативного выполнения своих задач.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.52 | nRP аксессуары ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.52 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.52.[/COLOR] Запрещено неадекватное использование аксессуаров: их неестественное расположение (создающее непристойные образы) или чрезмерное увеличение размера, мешающее игровому процессу (огромные объекты, закрывающие персонажа) | Обнуление аксессуаров / обнуление аксессуаров + Jail 30 минут (при повторном нарушении)[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR] слишком большие аксессуары на голове персонажа, имитация гитарой половых органов и тому подобное.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.21 | Багоюз / обход системы ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.21 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.21.[/COLOR] Запрещено пытаться обходить игровую систему или использовать любые баги сервера | Warn / Ban 15 - 30 дней / PermBan (по согласованию с ГА, ЗГА, руководством тех. специалистов)[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] под игровой системой подразумеваются функции и возможности, которые реализованы в игре для взаимодействия между игроками, а также взаимодействия игроков с функциями, у которых есть свое конкретное предназначение.[BR]• [COLOR=#FF0000]Пример:[/COLOR] аптечка предназначена для пополнения уровня здоровья, доступна всем игрокам по фиксированной цене в любом магазине. Но она не предназначена для перепродажи по завышенной цене для передачи виртуальной валюты между игроками; Аксессуары предназначены для украшения внешнего вида персонажа, не предназначены для передачи виртуальной валюты между игроками; Банк и личные счета, система трейда предназначены для передачи денежных средств между игроками; Транспортное средство предназначено для передвижения игроков, не предназначено для передачи денег тем или иным способом, включая обмен с завышенными доплатами.[BR]• [COLOR=#FF0000]Примечание:[/COLOR] в зависимости от степени нарушения администратор может ограничиться выдачей предупреждения (warn) без применения блокировки. Каждая ситуация рассматривается индивидуально. При принятии решения администратор должен опираться на правила проекта и имеющиеся доказательства.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.22 | Стороннее ПО ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.22 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.22.[/COLOR] Запрещено хранить / использовать / распространять стороннее программное обеспечение или иные средства, позволяющие получить преимущество над другими игроками, включая макросы (в том числе с эмуляторов) | Ban 15–30 дней / PermBan[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] запрещено внесение любых изменений в оригинальные файлы игры.[BR]• [COLOR=#FF0000]Исключение:[/COLOR] разрешено изменение шрифта, его размера и длины чата (кол-во строк).[BR]• [COLOR=#FF0000]Исключение:[/COLOR] блокировка за включённый счётчик FPS не выдаётся.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.23 | Сокрытие ошибок системы ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.23 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.23.[/COLOR] Запрещено скрывать от администрации ошибки игровых систем, а также распространять их игрокам | Ban 15 - 30 дней / PermBan[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR] игрок, зная об ошибке, дающей преимущество, при обращении администрации вводит её в заблуждение, чтобы сохранить ошибку в тайне.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.24 | Сокрытие нарушителей ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.24 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.24.[/COLOR] Запрещено скрывать от администрации нарушителей или злоумышленников | Ban 15 - 30 дней / PermBan + ЧС проекта[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.25 | Вред репутации проекта ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.25 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.25.[/COLOR] Запрещены попытки или действия, которые могут навредить репутации проекта | PermBan + ЧС проекта[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.26 | Вред ресурсам проекта ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.26 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.26.[/COLOR] Запрещено намеренно наносить вред ресурсам проекта (игровые серверы, форум, официальные Discord-серверы и так далее) | PermBan + ЧС проекта[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.27 | Слив инф адм ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.27 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.27.[/COLOR] Запрещено распространение информации и материалов, непосредственно связанных с деятельностью администрации проекта, которые могут повлиять на работу и систему администрации | PermBan + ЧС проекта[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR] публикация внутренней переписки администрации, использование и распространение внутренней информации, распространение видеозаписей, а также другие аналогичные действия.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.28 | П/П/И/В ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.28 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.28.[/COLOR] Запрещена покупка/продажа внутриигровой валюты за реальные деньги в любом виде | PermBan с обнулением аккаунта + ЧС проекта[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] любые попытки купить или продать внутриигровую валюту, интересоваться этим у других игроков или обсуждать это – наказуемо.[BR]• [COLOR=#FF0000]Примечание:[/COLOR] нельзя обменивать донат валюту (например, рубли, пополненные через сайт) на игровые ценности и наоборот.[BR]• [COLOR=#FF0000]Пример:[/COLOR] пополнение донат-счёта другого игрока в обмен на игровую валюту или другие ценности запрещено.[BR]• [COLOR=#FF0000]Примечание:[/COLOR] продавать или обменивать игровые ценности, которые были куплены за донат-валюту, не запрещено.[BR]• [COLOR=#FF0000]Исключение:[/COLOR] покупка игровой валюты или ценностей через официальный сайт разрешена.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.30 | Ущерб эко ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.30 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.30.[/COLOR] Запрещено пытаться нанести ущерб экономике сервера | Ban 15 - 30 дней / PermBan[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR] имея достаточное количество денег и имущества игрок начинает раздавать денежные средства и имущество другим игрокам.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.32 | Обман адм ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.32 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.32.[/COLOR] Запрещено введение в заблуждение, обман администрации на всех ресурсах проекта | Ban 7 - 15 дней[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR] подделка доказательств, искажение информации в свою пользу, предоставление неполной информации о ситуации.[BR]• [COLOR=#FF0000]Примечание:[/COLOR] по решению руководства сервера может быть выдана перманентная блокировка как на аккаунт, с которого совершен обман, так и на все аккаунты нарушителя. | PermBan[BR]• [COLOR=#FF0000]Примечание:[/COLOR] за предоставление услуг по прохождению обзвонов на различные должности, а также за услуги, облегчающие процесс обзвона, может быть выдан чёрный список проекта | PermBan + ЧС проекта[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.33 | Пользование уязв. правил. ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.33 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.33.[/COLOR] Запрещено пользоваться уязвимостью правил | Ban 15 - 30 дней / PermBan[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] игрок объясняет свою невиновность тем, что какой-либо пункт правил недостаточно расписан, но вина очевидна. Либо его действия формально не нарушают конкретного пункта, но всё же наносят ущерб другим игрокам или игровой системе.[BR]• [COLOR=#FF0000]Пример:[/COLOR] игрок сознательно берёт долг через трейд, не планируя его возвращать, считая, что по правилам это не считается долгом и наказания не будет.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.38 | Распр. личной инфо ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.38 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.38.[/COLOR] Запрещено распространять личную информацию игроков и их родственников | Ban 15 - 30 дней / PermBan + ЧС проекта[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] распространение личной информации пользователя без его согласия запрещено.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.39 | Злоуп. наруш. ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.39 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.39.[/COLOR] Злоупотребление нарушениями правил сервера | Ban 7 - 15 дней[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] неоднократное (от шести и более) нарушение правил серверов, которые были совершены за прошедшие 7 дней, с момента проверки истории наказаний игрока.[BR]• [COLOR=#FF0000]Примечание:[/COLOR] наказания выданные за нарушения правил текстовых чатов, помеху (kick) не учитываются.[BR]• [COLOR=#FF0000]Исключение:[/COLOR] пункты правил: 2.54, 3.04 учитываются в качестве злоупотребления нарушениями правил серверов.[BR]• [COLOR=#FF0000]Пример:[/COLOR] было получено пять наказаний за DM, шестое будет злоупотреблением. Если было получено одно наказание за упоминание родных, два наказания за DB и два наказания за DM, следующее будет считаться злоупотреблением.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.40 | Оск проекта ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.40 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.40.[/COLOR] Запрещены совершенно любые деструктивные действия по отношению к проекту: неконструктивная критика, призывы покинуть проект, попытки нарушить развитие проекта или любые другие действия, способные привести к помехам в игровом процессе | Mute 300 минут / Ban 30 дней (Ban выдается по согласованию с главным администратором)[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.42 | Продажа аккаунта ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.42 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.42.[/COLOR] Попытка продажи любого игрового имущества или игрового аккаунта за реальные деньги | PermBan[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.43 | Продажа промокодов ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.43 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.43.[/COLOR] Запрещена продажа / обмен / покупка поощрительной составляющей от лица проекта, будь то бонус-код, либо промокод, который выдается безвозмездно игрокам в целях промоакций | Mute 120 Minuten[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.50 | Задержания в интерьерах ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.50 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.50.[/COLOR] Запрещены задержания, аресты, а также любые действия со стороны игроков, состоящих во фракциях, в интерьере аукциона, казино, а также во время системных мероприятий | Warn / Ban 10 дней[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] наказание в виде блокировки аккаунта выдается в том случае, если игрок из-за данного нарушения понес ущерб, например, потерял ставку в казино.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.53 | Нецензурное название семьи биз и др. ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.53 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.53.[/COLOR] Запрещено устанавливать названия для внутриигровых ценностей (семей, бизнесов, компаний и др.) с использованием нецензурной лексики, оскорблений, слов политической или религиозной направленности | Принудительная смена названия семьи / Ban 1 день / При повторном нарушении – обнуление бизнеса[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] к данному пункту также приравнивается использование названий, которые содержат: любые виды рекламы: названия букмекерских контор, казино и игорных платформ; бренды и сервисы: названия реально существующих корпораций и сервисов; наименования и обозначения («администрация», «администрация сервера», «admins team» и др.), которые могут вводить игроков в заблуждение и создавать видимость принадлежности к игровой администрации сервера.[BR]• [COLOR=#FF0000]Примечание:[/COLOR] администрация оставляет за собой право ограничивать упоминание любых организаций, если их деятельность связана с насилием, экстремизмом или может вызывать конфликты между игроками.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.55 | Багоюз аним ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.55 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.55.[/COLOR] Запрещается багоюз, связанный с анимацией в любых проявлениях | Jail 120 минут[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] наказание применяется в случаях, когда, используя ошибку, игрок получает преимущество перед другими игроками.[BR]• [COLOR=#FF0000]Исключение:[/COLOR] разрешается использование сбива темпа стрельбы в войне за бизнес при согласии обеих сторон и с предварительным уведомлением следящего администратора в соответствующей беседе.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    // ========== ИГРОВЫЕ ЧАТЫ ==========
    { title: '━━━━━━━━━━━ 💬 ИГРОВЫЕ ЧАТЫ ━━━━━━━━━━━', isHeader: true },

    { title: '3.02 | Caps Lock ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 3.02 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.02.[/COLOR] Запрещено использование верхнего регистра (Caps Lock) при написании любого текста в любом чате | Mute 30 минут[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR] "ПрОдАм", "куплю МАШИНУ".[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '3.03 | Оскорбления OOC ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 3.03 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.03.[/COLOR] Любые формы оскорблений, издевательств, расизма, дискриминации, религиозной враждебности, сексизма в OOC чате запрещены | Mute 30 минут[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '3.04 | Упом/оск РОД ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 3.04 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.04.[/COLOR] Запрещено оскорбление или косвенное упоминание родных вне зависимости от чата (IC или OOC) | Mute 300 минут / Ban 7 дней[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] термины «MQ», «rnq» расцениваются как упоминание родных.[BR]• [COLOR=#FF0000]Исключение:[/COLOR] если упоминание родных было совершено в ходе Role Play процесса и не содержало в себе прямого или завуалированного оскорбления.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '3.05 | Флуд ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 3.05 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.05.[/COLOR] Запрещен флуд — 3 и более повторяющихся сообщений от одного и того же игрока | Mute 30 минут[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '3.06 | Злоуп. символами ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 3.06 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.06.[/COLOR] Запрещено злоупотребление знаков препинания и прочих символов | Mute 30 минут[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR] «???????», «!!!!!!!», «Дааааааааааааааааааааааа» и так далее.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '3.08 | Слив глоб. чатов ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 3.08 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.08.[/COLOR] Запрещены любые формы «слива» посредством использования глобальных чатов | PermBan[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '3.10 | Выдача себя за админа ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 3.10 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.10.[/COLOR] Запрещена выдача себя за администратора, если игрок таковым не является | Ban 7–15 дней + ЧС сервера[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] наказание за данное нарушение применяется в случае, если игрок, притворяясь администратором, пытается получить выгоду или преимущество в игровом процессе.[BR]• [COLOR=#FF0000]Пример:[/COLOR] игрок, представившись администратором, угрожает блокировкой аккаунта с целью снижения цены при покупке чего-либо.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '3.11 | Ввод в заблуждение ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 3.11 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.11.[/COLOR] Запрещено введение игроков проекта в заблуждение путем злоупотребления командами | Ban 15 - 30 дней / PermBan[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] /me чтобы поднять кошелек введите /pay 228 5000. Для продажи автомобиля введите /sellmycar id 2828 (счёт в банке) цена.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '3.12 | ОФФТОП в реп ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 3.12 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.12.[/COLOR] Запрещено подавать репорт, написанный транслитом, с сообщением не по теме (Offtop), с включённым Caps Lock, с использованием нецензурной брани, и повторять обращение (если ответ уже был дан ранее) | Report Mute 30 минут[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '3.14 | Музыка в Voice ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 3.14 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.14.[/COLOR] Запрещено включать музыку в Voice Chat | Mute 60 минут[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '3.16 | Шум в voice ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 3.16 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.16.[/COLOR] Запрещено создавать посторонние шумы или звуки | Устное предупреждение / Mute 30 минут[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] посторонние звуки на фоне речи, мешающие взаимодействию игроков посредством голосового чата. Сильное искажение звука, исходящее из микрофона. Намеренно портить игру другим игрокам (кричать, перебивать).[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '3.18 | Политика/религия ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 3.18 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.18.[/COLOR] Запрещены любые споры, конфликты и обсуждения на политические, религиозные, расовые и национальные темы, а также провокация игроков к коллективному флуду и токсичным беспорядкам в любом из чатов | Mute 180 минут[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '3.19 | Софт для голоса ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 3.19 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.19.[/COLOR] Запрещено использование сторонних программ для изменения голоса | Mute 60 минут[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '3.20 | Транслит ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 3.20 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.20.[/COLOR] Запрещено использование транслита в любом из чатов | Mute 30 минут[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR] «Privet», «Kak dela», «Narmalna».[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '3.22 | Объявления в гос. орг ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 3.22 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.22.[/COLOR] Запрещено публиковать любые объявления в помещениях государственных организаций вне зависимости от чата (IC или OOC) | Mute 30 минут[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR] в помещении центральной больницы писать в чат: "Продам эксклюзивную шапку дешево!!!"[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '3.24 | Оскорбление (Токсик) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 3.24 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.24.[/COLOR] Запрещено токсичное поведение в IC чате направленное на унижение чести и достоинства личности игрока. В частности, запрещены оскорбления, затрагивающие половую принадлежность, физические или речевые особенности, в том числе в завуалированной форме | Устное предупреждение / Mute 30 минут[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] токсичным поведением считается если оно: носит навязчивый и регулярный характер (не разовая реплика, а поток оскорблений); не обусловлено игровым процессом (не имеет IC-логики или сильно выходит за её рамки); сопровождается обильным использованием нецензурной лексики; направлено на унижение личности, а не отыгрыш ситуации; продолжается после реакции/предупреждения со стороны других игроков или администрации; создает дискомфорт и мешают игровому процессу окружающих.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '3.23 | Мат в VIP чат ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 3.23 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.23.[/COLOR] Запрещено использование нецензурных слов, в том числе завуалированных и литературных в VIP чате | Mute 30 минут[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.31 | Реклама ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.31 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.31.[/COLOR] Запрещено рекламировать на серверах любые проекты, серверы, сайты, сторонние Discord-серверы, YouTube-каналы и тому подобное | Ban 7 дней / PermBan[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] если игрок не использует глобальный чат, чтобы дать свои контактные данные для связи, это не будет являться рекламой.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.35 | Конфликты ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.35 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.35.[/COLOR] На игровых серверах запрещено устраивать IC и OOC конфликты на почве разногласия о национальности и / или религии совершенно в любом формате | Mute 120 минут / Ban 7 дней[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.37 | OOC угрозы ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.37 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.37.[/COLOR] Запрещены OOC-угрозы, в том числе и завуалированные, а также угрозы наказанием со стороны администрации | Mute 120 минут / Ban 7 - 15 дней[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] блокировка аккаунта выдаётся в случае, если есть прямые угрозы жизни, здоровью игрока или его близким. По решению главного администратора может быть выдана перманентная блокировка.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.54 | Оск адм ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.54 общих правил проекта.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.54.[/COLOR] Запрещено неуважительное обращение, оскорбление, неадекватное поведение, угрозы в любом их проявлении по отношению к администрации в любом из чатов | Mute 180 / 300 минут (при повторном нарушении)[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR] оформление жалобы в игре с текстом: «Идиоты, когда работать будете?», «Ждите снятия клоуны. Меня тут ДБшат, я 3 жалобы уже подал!!!!!!!!», «МОЗГИ ВКЛЮЧИТЕ, Я УВОЛЮ ВАС ЩА» и аналогичные ситуации, а также при взаимодействии с другими игроками.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    // ========== ПРАВИЛА ГОСС ==========
    { title: '━━━━━━━━━━━ 🏛️ ПРАВИЛА ГОСС ━━━━━━━━━━━', isHeader: true },

    { title: '1.07 | Работа в форме ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 1.07 общих правил государственных организаций.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.07.[/COLOR] Всем сотрудникам государственных организаций запрещено выполнять работы где-либо в форме, принадлежащей своей фракции | Jail 30 минут[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '1.11 | Урон на терр. организации ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 1.11 общих правил государственных организаций.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.11.[/COLOR] Всем силовым структурам запрещено наносить урон без IC причины на территории своей организации | Jail 60 минут[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] За нарушение Mass DM игроку выдается предупреждение | Warn[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '1.13 | Б/у, казино в форме госс ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 1.13 общих правил государственных организаций.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.13.[/COLOR] Запрещено находиться в форме внутри казино, участвовать в битве за контейнеры, участвовать в семейных активностях, находится на Б/У рынке с целью покупки или продажи авто, находится на аукционе с целью покупки или продажи лота | Jail 30 минут[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR] Семейные активности — захват семейного контейнера, битва за территорию, битва семей[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] за участие в семейных активностях в форме организации, игроку по решению администрации может быть выдано предупреждение | Warn[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '1.14 | Задерж до БВ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 1.14 общих правил государственных организаций.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.14.[/COLOR] Сотрудникам правоохранительных органов запрещается задерживать состав участников войны за бизнес за 10 минут непосредственно до самого начала бизвара | Jail 30 Minuten[BR][BR]• [COLOR=#FF0000]Исключение:[/COLOR] в случае, если состав участников войны за бизнес первый начал совершать действия, которые нарушают закон.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '1.16 | Территория ОПГ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 1.16 общих правил государственных организаций.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.16.[/COLOR] Игроки, состоящие в силовых структурах, не имеют права находиться и открывать огонь на территории ОПГ с целью поимки или ареста преступника вне проведения облавы | Warn[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] территория ОПГ — это место, где находятся автопарк криминальной организации и её штаб со складом.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.02 | Урон вне воинской части ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.02 общих правил государственных организаций.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.02.[/COLOR] Наносить урон игрокам, которые находятся вне территории воинской части, запрещено | Jail 60 минут[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] За нарушение Mass DM игроку выдается предупреждение | Warn[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '2.03 | Закрытие метки сбора ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 2.03 общих правил государственных организаций.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.03.[/COLOR] Запрещено закрывать метку сбора автомобилями, с целью сохранения материалов на складе | Jail 30 минут[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '3.01 | Адвокат вне комнаты ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 3.01 общих правил государственных организаций.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.01.[/COLOR] Запрещено оказывать услуги адвоката на территории ФСИН находясь вне комнаты свиданий | Warn[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '4.01 | Редактирование обьяв (НПРО) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 4.01 общих правил государственных организаций.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]4.01.[/COLOR] Запрещено редактирование объявлений, не соответствующих ПРО | Mute 30 минут[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR] игрок отправил одно слово, а редактор вставил полноценное объявление.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '4.02 | Проведение эфиров ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 4.02 общих правил государственных организаций.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]4.02.[/COLOR] Запрещено проведение эфиров, не соответствующих игровым правилам и логике | Mute 30 Minuten[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '4.03 | Реклама промокодов ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 4.03 общих правил государственных организаций.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]4.03.[/COLOR] Запрещена реклама промокодов в объявлениях | Ban 30 дней[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '4.04 | Редакт обьяв в ЛЦ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 4.04 общих правил государственных организаций.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]4.04.[/COLOR] Запрещено редактировать поданные объявления в личных целях заменяя текст объявления на несоответствующий отправленному игроком | Ban 7 дней + ЧС организации[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '5.01 | Оружие в рабочей форме ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 5.01 общих правил государственных организаций.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]5.01.[/COLOR] Запрещено использование оружия в рабочей форме | Jail 30 минут[BR][BR]• [COLOR=#FF0000]Исключение:[/COLOR] защита в целях самообороны, обязательно иметь видео доказательство в случае наказания администрации.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '5.02 | Ввод в заблуждение ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 5.02 общих правил государственных организаций.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]5.02.[/COLOR] Запрещено вводить в заблуждение игроков, путем злоупотребления фракционными командами | Ban 3-5 дней + ЧС организации[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR] Игрок обращается к сотруднику больницы с просьбой о лечении. Сотрудник применяет команду лечения, а затем выполняет команду для смены пола.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '6.02 | Розыск без IC причины ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 6.02 общих правил государственных организаций.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]6.02.[/COLOR] Запрещено выдавать розыск без IC причины | Warn[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '6.03 | nRP поведение ГОСС ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 6.03 общих правил государственных организаций.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]6.03.[/COLOR] Запрещено nRP поведение | Warn[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] поведение, не соответствующее сотруднику УМВД.[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR][BR]- открытие огня по игрокам без причины,[BR]- расстрел машин без причины,[BR]- нарушение ПДД без причины,[BR]- сотрудник на служебном транспорте кричит о наборе в свою семью на спавне,[BR]- сотрудник с целью облегчить процесс конвоирования, убивает преступника в наручниках.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: '7.02 | Розыск/штраф без IC причины ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Игрок будет наказан по пункту 7.02 общих правил государственных организаций.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]7.02.[/COLOR] Запрещено выдавать розыск, штраф без IC причины | Warn[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    // ========== РП БИОГРАФИИ НА ДОПОЛНЕНИЕ ==========
    { title: '━━━━━━━━━━━ 📖 РП БИОГРАФИИ НА ДОПОЛНЕНИЕ ━━━━━━━━━━━', isHeader: true },

    { title: 'Нет фото ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
В вашей РП биографии отсутствуют фото и иные материалы, относящиеся к истории Вашего персонажа.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.7.[/COLOR] В биографии должны присутствовать фотографии и иные материалы, относящиеся к истории Вашего персонажа.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.BIOGRAPHY}]Правила составления РП биографии[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано по причине: отсутствуют фотографии/материалы.[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Ошибки ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
В Вашей РП биографии присутствуют грамматические ошибки.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.BIOGRAPHY}]Правила составления РП биографии[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано по причине: грамматические ошибки.[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'ОБЪЕМ ИНФ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша РП биография имеет не соответствующий объем информации.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.9.[/COLOR] Минимальный объём RP биографии — 200 слов, максимальный — 600.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.BIOGRAPHY}]Правила составления РП биографии[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано по причине: некорректный объём биографии.[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'ЗАГОЛОВОК ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Заголовок Вашей РП Биографии не соответствует правилам подачи.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.1.[/COLOR] Заголовок RP биографии должен быть составлен по следующей форме: Биография | Nick_Name[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.BIOGRAPHY}]Правила составления РП биографии[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано по причине: некорректный заголовок.[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    // ========== РП БИОГРАФИИ ==========
    { title: '━━━━━━━━━━━ 📖 РП БИОГРАФИИ ━━━━━━━━━━━', isHeader: true },

    { title: 'nRP NickName ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
NickName Вашего персонажа не является RP ником.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.BIOGRAPHY}]Правила составления РП биографии[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Биография одобрена ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша РП биография одобрена.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: false, needPin: false },

    { title: 'Биография не по форме ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша РП биография составлена не по форме.[BR][BR]
Создайте новую Биографию по форме.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3]Имя и фамилия персонажа:[BR]Укажите полное имя (можно придумать необычное, но реалистичное).[BR]Пол:[BR]Мужской / Женский.[BR]Возраст:[BR]Реалистичный возраст, соответствующий опыту и занятиям персонажа.[BR]Национальность:[BR]Укажите страну или народ, к которому принадлежит персонаж.[BR]Образование:[BR]Опишите, где и чему учился персонаж: школа, колледж, университет, курсы или самообразование.[BR]Описание внешности:[BR]Рост, телосложение, цвет волос, глаз, особенности (шрамы, татуировки, манера одеваться).[BR]Характер:[BR]Опишите сильные и слабые стороны, темперамент, привычки.[BR]Пример: общительный и открытый, но быстро вспыхивает; спокойный и расчётливый, склонен к упрямству.[BR]Детство:[BR]Кратко опишите семью, условия жизни, важные события в ранние годы (бедность, переезд, утрата, дружба).[BR]Настоящее время:[BR]Чем персонаж занимается сейчас: работа, место жительства, социальный статус, круг общения.[BR]Итог:[BR]Опишите, какие качества и цели сформировались у персонажа после всех событий. Это подводит итог всей биографии.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.BIOGRAPHY}]Правила составления РП биографии[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Заголовок не по форме ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Заголовок Вашей РП Биографии не соответствует правилам подачи.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.1.[/COLOR] Заголовок RP биографии должен быть составлен по следующей форме: Биография | Nick_Name[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.BIOGRAPHY}]Правила составления РП биографии[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Мало информации ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
В Вашей РП биографии недостаточно информации.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.BIOGRAPHY}]Правила составления РП биографии[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Ошибки в биографии ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
В биографии содержится много грамматических ошибок.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.BIOGRAPHY}]Правила составления РП биографии[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Объем текста ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша РП биография имеет не соответствующий объем информации.[BR][BR]
Доведите объем до требуемого (200-600 слов)[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.9.[/COLOR] Минимальный объём RP биографии — 200 слов, максимальный — 600.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.BIOGRAPHY}]Правила составления РП биографии[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Логические ошибки ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Содержание биографии имеет логические противоречия.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.10.[/COLOR] В биографии не должно быть логических противоречий.[BR]Пример: в пункте «Возраст» Вы указываете, что Вам 16 лет, а дальше описываете, что окончили университет, открыли свой бизнес и зарабатываете миллионы рублей.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.BIOGRAPHY}]Правила составления РП биографии[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Суперспособности ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Вы присвоили своему персонажу супер-способности.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.BIOGRAPHY}]Правила составления РП биографии[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Копипаст (био) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша РП биография скопирована у другого пользователя.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.4.[/COLOR] Запрещено копировать чужие RP биографии.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.BIOGRAPHY}]Правила составления РП биографии[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Неадекватная биография ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
В биографии присутствует нецензурная брань или оскорбления.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.BIOGRAPHY}]Правила составления РП биографии[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Повтор (биография) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ответ был дан в предыдущей теме.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'ШРИФТ/РАЗМЕР ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша РП биография отказана по пункту 1.6.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.6.[/COLOR] Шрифт биографии должен быть Times New Roman либо Verdana, минимальный размер — 15.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.BIOGRAPHY}]Правила составления РП биографии[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    // ========== RP СИТУАЦИИ ==========
    { title: '━━━━━━━━━━━ 🎭 RP СИТУАЦИИ ━━━━━━━━━━━', isHeader: true },

    { title: 'Одобрено ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша RP ситуация одобрена.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: true, needPin: false },

    { title: 'Невнутриигр инфо ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.1.[/COLOR] В RP ситуации должна быть отражена только внутриигровая информация.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.RP_SITUATION}]Правила составления RP ситуации[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Не по форме (сит) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша RP ситуация составлена не по форме.[BR][BR]
Создайте новую RP ситуацию по форме.[BR][BR]
Форма подачи RP ситуации:[BR]
1. Название:[BR]
2. Пролог: (введение / предыстория)[BR]
3. Сюжет: (основная часть RP ситуации)[BR]
4. Эпилог: (заключение / итоги)[BR]
5. Ссылка на исходные материалы с отыгровками:[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.RP_SITUATION}]Правила составления RP ситуации[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Заголовок не по форме (сит) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.5.[/COLOR] Название темы с RP ситуацией оформляется по форме: [Краткое название события] Событие[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR] [Катастрофа] Взрыв на химическом заводе[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.RP_SITUATION}]Правила составления RP ситуации[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'НА ФОТО ООС ИНФО ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.7.[/COLOR] Скриншоты не должны содержать OOC-информацию и интерфейс, кроме того, который нельзя убрать системно.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.RP_SITUATION}]Правила составления RP ситуации[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'НЕТ ССЫЛОК НА МАТЕРИАЛЫ C RP СИТ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.8.[/COLOR] В конце RP ситуации игрок должен предоставить ссылку на исходные материалы, где видны RP отыгровки.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.RP_SITUATION}]Правила составления RP ситуации[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Шрифт/размер (сит) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.9.[/COLOR] RP ситуация должна быть читабельной. Минимальный размер шрифта — 15. Разрешенные шрифты: Verdana, Times New Roman.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.RP_SITUATION}]Правила составления RP ситуации[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'КОПИПАСТ (сит) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.10.[/COLOR] Запрещено копировать чужие RP ситуации[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.RP_SITUATION}]Правила составления RP ситуации[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'ИГРОК ОШИБСЯ РАЗДЕЛОМ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша тема не относится к данному разделу.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Неадекватная ситуация (сит) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
В Вашей RP ситуации присутствует нецензурная брань или оскорбления.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.11.[/COLOR] При составлении RP ситуации запрещено нарушать правила форума.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.RP_SITUATION}]Правила составления RP ситуации[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'ПОВТОР (сит) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ответ был дан в предыдущей теме.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    // ========== НЕОФИЦИАЛЬНЫЕ РП ОРГАНИЗАЦИИ ==========
    { title: '━━━━━━━━━━━ 🏢 НЕОФИЦИАЛЬНЫЕ РП ОРГАНИЗАЦИИ ━━━━━━━━━━━', isHeader: true },

    { title: 'Нет активности (орг) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша неофициальная RP организация закрыта из-за длительного отсутствия активности.[BR][BR]
Закрыто.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.UNOFF_ORG}]Правила создания неофициальной RP организации[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Одобрено (орг) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша неофициальная RP организация одобрена.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.2.[/COLOR] После одобрения организация получает собственную тему на форуме, которая остаётся открытой. Лидер обязан публиковать отчёты о её деятельности.[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] если в течение недели в теме не будет сообщений от лидера, организация считается распущенной, а тема закрывается.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: true, needPin: false },

    { title: 'Меньше 3х чел ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша неофициальная RP организация отказана. Минимальный состав — 3 человека.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.UNOFF_ORG}]Правила создания неофициальной RP организации[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'РОД ДЕЯТ/ИСТОРИЯ ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша неофициальная RP организация отказана. Организация должна иметь чёткий род деятельности и свою историю.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.UNOFF_ORG}]Правила создания неофициальной RP организации[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'ОШИБКИ (орг) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша неофициальная RP организация отказана. Описание должно быть составлено грамотно и читабельно, с соблюдением норм русского языка.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.UNOFF_ORG}]Правила создания неофициальной RP организации[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Копипаст (орг) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.5.[/COLOR] Запрещено копировать чужие неофициальные RP организации, а также воссоздавать собственные ранее созданные неофициальные RP организации, которые были распущены.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.UNOFF_ORG}]Правила создания неофициальной RP организации[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Заголовок не по форме (орг) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.8.[/COLOR] Название темы должно быть оформлено по шаблону: Неофициальная RP организация [Название][/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.UNOFF_ORG}]Правила создания неофициальной RP организации[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Организация в форме ГОСС ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.6.[/COLOR] Запрещено создавать организации в форме государственных фракций.[BR][BR]• [COLOR=#FF0000]Пример:[/COLOR] неофициальная RP организация «Росгвардия».[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.UNOFF_ORG}]Правила создания неофициальной RP организации[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Отсутствуют фото (орг) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.10.[/COLOR] Заявка на организацию должна сопровождаться фото- или видеоматериалами.[BR][BR]• [COLOR=#FF0000]Примечание:[/COLOR] скриншоты не должны содержать OOC-информацию и интерфейс (кроме тех элементов, которые невозможно убрать системно).[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.UNOFF_ORG}]Правила создания неофициальной RP организации[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Неадекватная организация ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
В Вашей неофициальной RP организации присутствует нецензурная брань и оскорбления, что нарушает правила форума.[BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]1.4.[/COLOR] При составлении заявки запрещено нарушать правила форума.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
❗[URL=${RULES_LINKS.UNOFF_ORG}]Правила создания неофициальной RP организации[/URL]❗[BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'OFFTOP (орг) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ваша тема не относится к данному разделу.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    { title: 'Повтор (орг) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
Ответ был дан в предыдущей теме.[BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#FF0000]Отказано, закрыто[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.UNACCEPT, needClose: true, needPin: false },

    // ========== ПРАВИЛА ФОРУМА ==========
    { title: '━━━━━━━━━━━ 📜 ПРАВИЛА ФОРУМА ━━━━━━━━━━━', isHeader: true },

    { title: 'Неадекватное поведение (ф) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.02.[/COLOR] Запрещено неадекватное поведение в любой возможной форме, от оскорблений простых пользователей, до оскорбления администрации или других членов команды проекта.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: true, needPin: false },

    { title: 'Травля пользователя ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.03.[/COLOR] Запрещена массовая травля, то есть агрессивное преследование одного из пользователей данного форума.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: true, needPin: false },

    { title: 'Провокация/розжиг конфликта ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.04.[/COLOR] Запрещены латентные, то есть скрытные (завуалированные), саркастические сообщения/действия, созданные в целях оскорбления того или иного лица, либо для его провокации и дальнейшего розжига конфликта.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: true, needPin: false },

    { title: 'Реклама (ф) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.05.[/COLOR] Запрещена совершенно любая реклама любого направления.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: true, needPin: false },

    { title: '18+ контент ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.06.[/COLOR] Запрещено размещение любого возрастного контента, которые несут в себе интимный, либо насильственный характер, также фотографии содержащие в себе шок-контент, на примере расчленения и тому подобного.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: true, needPin: false },

    { title: 'FLOOD/OFFTOP (ф) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.07.[/COLOR] Запрещено флудить, оффтопить во всех разделах которые имеют строгое назначение.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: true, needPin: false },

    { title: 'Религия/политика (ф) ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.09.[/COLOR] Запрещены споры на тему религии/политики.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: true, needPin: false },

    { title: 'Помеха развитию проекта ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.14.[/COLOR] Запрещены деструктивные действия по отношению к проекту: неконструктивная критика, призывы покинуть проект, попытки нарушить развитие проекта или любые другие действия, способные привести к помехам в игровом процессе.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: true, needPin: false },

    { title: 'Злоупотребление капсом/транслитом ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]2.17.[/COLOR] Запрещено злоупотребление CapsLockoм или транслитом.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: true, needPin: false },

    { title: 'Бессмысленный никнейм ✈️', content: `
[CENTER][SIZE=4][FONT=Verdana]
[COLOR=#FFFFFF]{{greeting}}, уважаемый(ая) {{user.mention}}.[/COLOR][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[JUSTIFY][QUOTE][B][FONT=Verdana][SIZE=3][COLOR=#FF0000]3.02.[/COLOR] Запрещено регистрировать аккаунты с бессмысленными никнеймами и содержащие нецензурные выражения.[/SIZE][/FONT][/B][/QUOTE][/JUSTIFY][BR][BR]
[IMG]https://i.postimg.cc/ZR4vSyp5/image-%281%29.png[/IMG][BR][BR]
[COLOR=#00AA00]Одобрено[/COLOR][BR][BR]
[COLOR=#FFFFFF]Приятной игры[/COLOR][BR][BR]
С уважением, [COLOR=#FF0000]администрация сервера[/COLOR]
[/FONT][/SIZE][/CENTER]
`, autoSend: true, prefixId: PREFIX.ACCEPT, needClose: true, needPin: false }
];

  // ==================== ГРУППИРОВКА ОРИГИНАЛЬНЫХ КНОПОК ====================
  function buildGroups() {
    const groups = [];
    let current = null;
    buttons.forEach(function (btn, idx) {
      if (btn.isHeader) {
        current = {
          header: btn.title.replace(/━+/g, "").trim(),
          items: []
        };
        groups.push(current);
      } else if (current) {
        btn._idx = idx;
        current.items.push(btn);
      } else {
        // stray
        if (!groups.length) {
          groups.push({ header: "Прочее", items: [] });
          current = groups[0];
        }
        btn._idx = idx;
        current.items.push(btn);
      }
    });
    return groups;
  }

  const GROUPS = buildGroups();

  // Маппинг заголовков оригинала → категории нового меню
  const CAT_MAP = {
    "👋 ПРИВЕТСТВИЕ": "system",
    "🔄 ПЕРЕНАПРАВИТЬ В ДРУГИЕ РАЗДЕЛЫ": "complaints",
    "👥 ЖАЛОБЫ НА АДМИНИСТРАЦИЮ": "complaints_adm",
    "⚖️ ОБЖАЛОВАНИЯ": "complaints",
    "👥 ЖАЛОБЫ НА ИГРОКОВ": "complaints",
    "📷 ПРОБЛЕМЫ С ДОК-ВАМИ": "complaints",
    "⏱️ ТАЙМ-КОДЫ": "complaints",
    "🎭 ROLEPLAY": "gameplay",
    "💬 ИГРОВЫЕ ЧАТЫ": "chat",
    "🏛️ ПРАВИЛА ГОСС": "admin",
    "📖 РП БИОГРАФИИ НА ДОПОЛНЕНИЕ": "rp_bio",
    "📖 РП БИОГРАФИИ": "rp_bio",
    "🎭 RP СИТУАЦИИ": "rp_bio",
    "🏢 НЕОФИЦИАЛЬНЫЕ РП ОРГАНИЗАЦИИ": "rp_bio",
    "📜 ПРАВИЛА ФОРУМА": "rules"
  };

  // ==================== STORAGE ====================
  const STORAGE_KEY = "br_mod_v2";
  const DEFAULTS = {
    signature: "[F] by K.Mansory",
    cmd: {
      mute: "/mute {id} {time} {reason} {sig}",
      jail: "/jail {id} {time} {reason} {sig}",
      ban: "/ban {id} {time} {reason} {sig}",
      permb: "/permban {id} {reason} {sig}",
      kick: "/kick {id} {reason} {sig}",
      warn: "/warn {id} {reason} {sig}",
      reportmute: "/reportmute {id} {time} {reason} {sig}"
    },
    frequent: [
      { label: "Mute 30", type: "mute", time: 30 },
      { label: "Mute 60", type: "mute", time: 60 },
      { label: "Mute 120", type: "mute", time: 120 },
      { label: "Mute 180", type: "mute", time: 180 },
      { label: "Mute 300", type: "mute", time: 300 },
      { label: "Jail 30", type: "jail", time: 30 },
      { label: "Jail 60", type: "jail", time: 60 },
      { label: "Jail 90", type: "jail", time: 90 },
      { label: "Jail 120", type: "jail", time: 120 },
      { label: "Warn", type: "warn", time: 0 },
      { label: "Ban 3", type: "ban", time: 3 },
      { label: "Ban 7", type: "ban", time: 7 },
      { label: "Ban 15", type: "ban", time: 15 },
      { label: "Ban 30", type: "ban", time: 30 },
      { label: "PermBan", type: "permb", time: 0 },
      { label: "Kick", type: "kick", time: 0 },
      { label: "ReportMute 30", type: "reportmute", time: 30 }
    ],
    favorites: [],
    recent: []
  };

  function loadS() {
    try {
      const r = localStorage.getItem(STORAGE_KEY);
      if (r) return Object.assign({}, DEFAULTS, JSON.parse(r));
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULTS));
  }
  function saveS(s) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch (e) {}
  }
  let S = loadS();

  // ==================== ПРАВИЛА → ВАРИАНТЫ НАКАЗАНИЙ ====================
  const PUNISH = {
    "2.01": [{ l: "nRP поведение", t: "jail", time: 30, r: "nRP поведение" }],
    "2.02": [
      { l: "Уход от RP (Jail)", t: "jail", time: 30, r: "Уход от RP" },
      { l: "Уход от RP (Warn)", t: "warn", time: 0, r: "Уход от RP" },
      { l: "Повтор — Ban 3", t: "ban", time: 3, r: "Уход от RP (повтор)" }
    ],
    "2.03": [{ l: "NonRP Drive", t: "jail", time: 30, r: "NonRP Drive" }],
    "2.04": [{ l: "Помеха игр. процессу", t: "ban", time: 3, r: "Помеха игр. процессу" }],
    "2.05": [
      { l: "NonRP обман (PermBan)", t: "permb", time: 0, r: "NonRP обман" },
      { l: "Попытка NonRP обмана (Ban 15)", t: "ban", time: 15, r: "Попытка NonRP обмана" }
    ],
    "2.07": [{ l: "AFK с помехой", t: "kick", time: 0, r: "AFK с помехой" }],
    "2.08": [
      { l: "Сексуальные действия (Jail)", t: "jail", time: 30, r: "Сексуальные действия" },
      { l: "Сексуальные действия (Warn)", t: "warn", time: 0, r: "Сексуальные действия" }
    ],
    "2.09": [
      { l: "Слив склада Ban 15", t: "ban", time: 15, r: "Слив склада" },
      { l: "Слив склада Ban 30", t: "ban", time: 30, r: "Слив склада" },
      { l: "Слив склада PermBan", t: "permb", time: 0, r: "Слив склада" }
    ],
    "2.10": [
      { l: "Ложь в /do (Jail)", t: "jail", time: 30, r: "Ложь в /do" },
      { l: "Ложь в /do (Warn)", t: "warn", time: 0, r: "Ложь в /do" }
    ],
    "2.11": [{ l: "Фракц. ТС", t: "jail", time: 30, r: "Личное использование фракц. ТС" }],
    "2.12": [{ l: "Помеха блогерам", t: "ban", time: 7, r: "Помеха блогерам/стримерам" }],
    "2.13": [{ l: "DB", t: "jail", time: 60, r: "DB" }],
    "2.15": [
      { l: "TK Jail", t: "jail", time: 60, r: "TK" },
      { l: "TK 2+ Warn", t: "warn", time: 0, r: "TK" }
    ],
    "2.16": [
      { l: "SK Jail", t: "jail", time: 60, r: "SK" },
      { l: "SK 2+ Warn", t: "warn", time: 0, r: "SK" }
    ],
    "2.18": [{ l: "MG", t: "mute", time: 30, r: "MG" }],
    "2.19": [
      { l: "DM", t: "jail", time: 90, r: "DM" },
      { l: "Системный DM (Ban 3)", t: "ban", time: 3, r: "Системный DM" }
    ],
    "2.20": [
      { l: "Mass DM Warn", t: "warn", time: 0, r: "Mass DM" },
      { l: "Mass DM Ban 3", t: "ban", time: 3, r: "Mass DM" },
      { l: "Mass DM Ban 7", t: "ban", time: 7, r: "Mass DM" }
    ],
    "2.21": [
      { l: "Багоюз / обход системы Ban 15", t: "ban", time: 15, r: "Багоюз" },
      { l: "Багоюз / обход системы Ban 30", t: "ban", time: 30, r: "Багоюз" },
      { l: "Багоюз / обход системы PermBan", t: "permb", time: 0, r: "Багоюз" }
    ],
    "2.22": [
      { l: "Стороннее ПО Ban 15", t: "ban", time: 15, r: "Стороннее ПО" },
      { l: "Стороннее ПО Ban 30", t: "ban", time: 30, r: "Стороннее ПО" },
      { l: "Стороннее ПО PermBan", t: "permb", time: 0, r: "Стороннее ПО" }
    ],
    "2.23": [
      { l: "Сокрытие ошибок Ban 15", t: "ban", time: 15, r: "Сокрытие ошибок системы" },
      { l: "Сокрытие ошибок Ban 30", t: "ban", time: 30, r: "Сокрытие ошибок системы" },
      { l: "Сокрытие ошибок PermBan", t: "permb", time: 0, r: "Сокрытие ошибок системы" }
    ],
    "2.54": [
      { l: "Оск. администрации Mute 180", t: "mute", time: 180, r: "Оск. администрации" },
      { l: "Оск. администрации Mute 300", t: "mute", time: 300, r: "Оск. администрации" }
    ],
    "3.02": [{ l: "Caps", t: "mute", time: 30, r: "Caps" }],
    "3.03": [{ l: "OOC оскорбление", t: "mute", time: 30, r: "OOC оскорбление" }],
    "3.04": [
      { l: "Упоминание родных", t: "mute", time: 300, r: "Упом. родных" },
      { l: "Оскорбление родных", t: "ban", time: 7, r: "Оск. родных" }
    ],
    "3.05": [{ l: "Flood", t: "mute", time: 30, r: "Flood" }],
    "3.06": [{ l: "Злоуп. пунктуацией", t: "mute", time: 30, r: "Злоупотребление пунктуацией" }],
    "3.08": [{ l: "Слив глоб. чат", t: "permb", time: 0, r: "Слив в глобальный чат" }],
    "3.10": [
      { l: "Выдача за админа Ban 7", t: "ban", time: 7, r: "Представление себя администратором" },
      { l: "Выдача за админа Ban 15", t: "ban", time: 15, r: "Представление себя администратором" }
    ],
    "3.11": [
      { l: "Обман командами Ban 15", t: "ban", time: 15, r: "Введение в заблуждение через команды" },
      { l: "Обман командами PermBan", t: "permb", time: 0, r: "Введение в заблуждение через команды" }
    ],
    "3.12": [{ l: "Неправильная форма /report", t: "reportmute", time: 30, r: "Неправильная форма жалобы" }],
    "3.14": [{ l: "Музыка в Voice", t: "mute", time: 60, r: "Музыка в голосовом" }],
    "3.16": [
      { l: "Шум (пред.)", t: "warn", time: 0, r: "Шум" },
      { l: "Шум Mute 30", t: "mute", time: 30, r: "Шум" }
    ],
    "3.18": [{ l: "Политика/религия", t: "mute", time: 180, r: "Политика/религия/расовые конфликты" }],
    "3.19": [{ l: "Voice changer", t: "mute", time: 60, r: "Voice changer" }],
    "3.20": [{ l: "Транслит", t: "mute", time: 30, r: "Транслит" }],
    "3.21": [{ l: "Реклама промокода", t: "ban", time: 15, r: "Реклама промокода" }],
    "3.22": [{ l: "Реклама в гос. интерьере", t: "mute", time: 30, r: "Реклама в интерьере гос. орг." }],
    "3.23": [{ l: "Мат в VIP", t: "mute", time: 30, r: "Мат в VIP-чате" }],
    "3.24": [
      { l: "Токсичное IC (пред.)", t: "warn", time: 0, r: "Токсичное IC-поведение" },
      { l: "Токсичное IC Mute 30", t: "mute", time: 30, r: "Токсичное IC-поведение" }
    ]
  };

  function detectRule(title) {
    const m = title.match(/(\d+\.\d+)/);
    return m ? m[1] : null;
  }

  // ==================== UTILS ====================
  // Диагностическое синхронное копирование (iPhone Safari + userscript).
  // Без Promise / setTimeout — иначе Safari теряет user gesture.
  function copyPunishmentCommand(text, sourceLabel) {
    sourceLabel = sourceLabel || "unknown";
    console.log("[BR COPY] ===== START (" + sourceLabel + ") =====");
    console.log("[BR COPY] FINAL TEXT:", JSON.stringify(text));
    console.log("[BR COPY] GM typeof:", typeof GM_setClipboard);
    console.log("[BR COPY] GM value:", typeof GM_setClipboard === "function" ? "function" : String(GM_setClipboard));
    console.log("[BR COPY] navigator.clipboard:", typeof (navigator.clipboard && navigator.clipboard.writeText));

    if (!text) {
      console.log("[BR COPY] RESULT: empty text");
      alert("❌ Пустая команда\n[diag] text empty");
      return false;
    }

    var gmTried = false;
    var gmOk = false;
    var execOk = false;

    // 1) GM_setClipboard
    if (typeof GM_setClipboard === "function") {
      gmTried = true;
      try {
        GM_setClipboard(text, "text");
        gmOk = true;
        console.log("[BR COPY] GM_setClipboard CALLED (with type)");
      } catch (e) {
        console.error("[BR COPY] GM_setClipboard error:", e);
        try {
          GM_setClipboard(text);
          gmOk = true;
          console.log("[BR COPY] GM_setClipboard CALLED (no type)");
        } catch (e2) {
          console.error("[BR COPY] GM_setClipboard retry error:", e2);
        }
      }
    } else {
      console.log("[BR COPY] GM_setClipboard NOT AVAILABLE");
    }

    // 2) execCommand fallback (всегда пробуем, даже если GM «вызвался» —
    // на iOS GM может быть заглушкой и реально ничего не копировать)
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.left = "0";
      ta.style.width = "1px";
      ta.style.height = "1px";
      ta.style.opacity = "0";
      ta.style.fontSize = "16px";
      ta.style.border = "none";
      ta.style.outline = "none";
      ta.style.padding = "0";
      ta.style.margin = "0";
      ta.style.zIndex = "2147483647";
      document.body.appendChild(ta);

      ta.focus();
      ta.select();
      if (typeof ta.setSelectionRange === "function") {
        ta.setSelectionRange(0, text.length);
      }

      execOk = !!document.execCommand("copy");
      console.log("[BR COPY] execCommand result:", execOk);
      document.body.removeChild(ta);
    } catch (e3) {
      console.error("[BR COPY] fallback error:", e3);
    }

    console.log("[BR COPY] RESULT SUMMARY: gmTried=", gmTried, "gmOk=", gmOk, "execOk=", execOk);

    if (gmOk || execOk) {
      alert("✅ Команда скопирована\n[diag] GM=" + gmOk + " exec=" + execOk + "\n" + text);
      return true;
    }

    alert("❌ Не удалось скопировать\n[diag] GM=" + gmTried + "/" + gmOk + " exec=" + execOk + "\nТекст был:\n" + text);
    return false;
  }

  function addRecent(item) {
    var id = item._idx != null ? "i" + item._idx : item.title;
    S.recent = S.recent.filter(function (r) { return r.id !== id; });
    S.recent.unshift({ id: id, title: item.title });
    if (S.recent.length > 40) S.recent.length = 40;
    saveS(S);
  }
  function toggleFav(item) {
    var id = item._idx != null ? "i" + item._idx : item.title;
    var idx = S.favorites.findIndex(function (f) { return f.id === id; });
    if (idx >= 0) S.favorites.splice(idx, 1);
    else S.favorites.push({ id: id, title: item.title, idx: item._idx });
    saveS(S);
  }
  function isFav(item) {
    var id = item._idx != null ? "i" + item._idx : item.title;
    return S.favorites.some(function (f) { return f.id === id; });
  }

  // ==================== UI ====================
  var panelEl = null;
  var nav = [];

  var CSS = [
    "#brv2-root *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}",
    "#brv2-fab{position:fixed;bottom:20px;right:16px;z-index:99999;width:56px;height:56px;border-radius:50%;",
    "background:linear-gradient(135deg,#ffd700,#b8860b);color:#111;font-size:22px;border:none;",
    "box-shadow:0 4px 16px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;cursor:pointer}",
    "#brv2-ov{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}",
    "#brv2-sheet{width:100%;max-width:480px;max-height:92vh;background:#1a1a1e;color:#eee;border-radius:18px 18px 0 0;",
    "display:flex;flex-direction:column;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}",
    "#brv2-hd{flex-shrink:0;padding:14px 16px;background:#222;display:flex;align-items:center;gap:10px;border-bottom:1px solid #333}",
    "#brv2-hd .t{flex:1;font-size:17px;font-weight:700}",
    "#brv2-hd button{min-width:44px;min-height:44px;border:none;border-radius:10px;background:#333;color:#fff;font-size:16px;cursor:pointer}",
    "#brv2-bd{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px}",
    ".brv2-btn{display:flex;align-items:center;gap:12px;width:100%;padding:14px 16px;margin-bottom:8px;",
    "background:#2a2a32;border:1px solid #3a3a44;border-radius:12px;color:#f2f2f7 !important;font-size:15px;text-align:left;cursor:pointer;min-height:52px}",
    ".brv2-btn:active{background:#3a3a42}",
    ".brv2-btn .ic{font-size:20px;width:28px;text-align:center}",
    ".brv2-btn .lb{flex:1}",
    ".brv2-card{background:#2a2a30;border-radius:14px;padding:16px;margin-bottom:12px}",
    ".brv2-card h3{margin:0 0 8px;font-size:16px}",
    ".brv2-act{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}",
    ".brv2-act button{flex:1;min-width:110px;min-height:48px;padding:12px;border:none;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer;pointer-events:auto;-webkit-user-select:none;user-select:none;touch-action:manipulation;position:relative;z-index:2}",
    ".brv2-p{background:#ffd700;color:#111}",
    ".brv2-s{background:#444;color:#fff}",
    ".brv2-in{width:100%;padding:12px 14px;margin:6px 0 12px;background:#111;border:1px solid #444;border-radius:10px;color:#fff;font-size:16px;min-height:48px}",
    ".brv2-lb{font-size:13px;color:#999;margin-top:4px}",
    ".brv2-prev{background:#111;border-radius:10px;padding:12px;margin:12px 0;font-family:monospace;font-size:13px;word-break:break-all;color:#0f0}",
    ".brv2-sec{font-size:12px;color:#c8c8d0;margin:16px 0 10px;text-transform:uppercase;letter-spacing:.6px;font-weight:700;padding:8px 12px;background:#252530;border-radius:8px;border-left:3px solid #ffd700}",
    ".brv2-chip{display:inline-block;padding:10px 14px;margin:4px;background:#333;border-radius:20px;font-size:14px;cursor:pointer}",
    ".brv2-chip:active{background:#555}"
  ].join("");

  function injectCSS() {
    if (document.getElementById("brv2-css")) return;
    var s = document.createElement("style");
    s.id = "brv2-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function closeP() {
    if (panelEl) { panelEl.remove(); panelEl = null; }
    nav = [];
  }

  function openP(fn) {
    closeP();
    injectCSS();
    var ov = document.createElement("div");
    ov.id = "brv2-ov";
    ov.innerHTML = '<div id="brv2-sheet"><div id="brv2-hd"></div><div id="brv2-bd"></div></div>';
    document.body.appendChild(ov);
    panelEl = ov;
    ov.addEventListener("click", function (e) { if (e.target === ov) closeP(); });
    fn();
  }

  function setHd(title, back) {
    var hd = document.getElementById("brv2-hd");
    hd.innerHTML = "";
    if (back) {
      var b = document.createElement("button");
      b.textContent = "←";
      b.onclick = function () {
        if (nav.length > 1) { nav.pop(); nav[nav.length - 1](); }
        else closeP();
      };
      hd.appendChild(b);
    }
    var t = document.createElement("div");
    t.className = "t";
    t.textContent = title;
    hd.appendChild(t);
    var c = document.createElement("button");
    c.textContent = "✕";
    c.onclick = closeP;
    hd.appendChild(c);
  }

  // ---------- MAIN MENU ----------
  function renderPlayerMenu() {
    nav.push(renderPlayerMenu);
    setHd("🎮 ДЛЯ ИГРОКОВ", true);
    var bd = document.getElementById("brv2-bd");
    bd.innerHTML = "";
    var items = [
      { ic: "🖼️", title: "Рамки / Баннеры", key: "frames" },
      { ic: "🏛️", title: "ГОСС организации", key: "goss" },
      { ic: "📋", title: "IC / OOC", key: "icoc" },
      { ic: "🎌", title: "Аниме", key: "anime" },
      { ic: "🎁", title: "Гифты / Росписи", key: "gifts" },
      { ic: "✅", title: "Одобрено / Отказ", key: "verdict" }
    ];
    items.forEach(function(it) {
      var btn = document.createElement("button");
      btn.className = "brv2-btn";
      btn.innerHTML = "<span class=\"ic\">" + it.ic + "</span><span class=\"lb\">" + it.title + "</span>";
      btn.onclick = function() {
        alert("Раздел «" + it.title + "» — галерея будет добавлена полностью");
      };
      bd.appendChild(btn);
    });
  }

var PLAYER_GALLERY = {
    normal: [],
    gov: {
      fsb: [
        { name: "ФСБ 1", url: "https://i.postimg.cc/V6qGYGFc/IMG-9425.jpg" },
        { name: "ФСБ 2", url: "https://i.postimg.cc/zBCtJtk8/IMG-9437.jpg" },
        { name: "ФСБ 3", url: "https://i.postimg.cc/V6qGYGFs/IMG-9441.jpg" },
        { name: "ФСБ 4", url: "https://i.postimg.cc/bJxCzCRN/IMG-9445.webp" },
        { name: "ФСБ 5", url: "https://i.postimg.cc/0j9trYt1/IMG-9447.jpg" },
        { name: "ФСБ 6", url: "https://i.postimg.cc/tT3SXSz9/IMG-9451.jpg" },
        { name: "ФСБ 7", url: "https://i.postimg.cc/7hqBb3By/IMG-9461.jpg" },
        { name: "ФСБ 8", url: "https://i.postimg.cc/qqpmgsmT/IMG-9464.jpg" },
        { name: "ФСБ 9", url: "https://i.postimg.cc/7hqBb3B4/IMG-9470.jpg" },
        { name: "ФСБ 10", url: "https://i.postimg.cc/d3JWD2Ww/IMG-9480.jpg" }
      ],
      gibdd: [
        { name: "ГИБДД 1", url: "https://i.postimg.cc/hGkmCKTW/IMG-9425.jpg" },
        { name: "ГИБДД 2", url: "https://i.postimg.cc/MGCBszR4/IMG-9426.jpg" },
        { name: "ГИБДД 3", url: "https://i.postimg.cc/BvrFhJDr/IMG-9427.jpg" },
        { name: "ГИБДД 4", url: "https://i.postimg.cc/1zkFWy6L/IMG-9428.jpg" },
        { name: "ГИБДД 5", url: "https://i.postimg.cc/XvR52ndM/IMG-9435.webp" },
        { name: "ГИБДД 6", url: "https://i.postimg.cc/6QkZHBnx/IMG-9441.jpg" },
        { name: "ГИБДД 7", url: "https://i.postimg.cc/j5N7BCr6/IMG-9491.jpg" },
        { name: "ГИБДД 8", url: "https://i.postimg.cc/nz7DNMt1/IMG-9492.jpg" }
      ],
      army: [
        { name: "Армия 1", url: "https://i.postimg.cc/v8gYY5Jg/IMG-9432.jpg" },
        { name: "Армия 2", url: "https://i.postimg.cc/sfQjj5k5/IMG-9438.jpg" },
        { name: "Армия 3", url: "https://i.postimg.cc/3r4882sg/IMG-9450.webp" },
        { name: "Армия 4", url: "https://i.postimg.cc/BZLSS2rT/IMG-9485.png" }
      ],
      smi: [
        { name: "СМИ 1", url: "https://i.postimg.cc/QM26pGMr/IMG-9444.jpg" },
        { name: "СМИ 2", url: "https://i.postimg.cc/TPzkrMPR/IMG-9453.webp" },
        { name: "СМИ 3", url: "https://i.postimg.cc/zfsdnZfD/IMG-9454.webp" },
        { name: "СМИ 4", url: "https://i.postimg.cc/d0bW8P0V/IMG-9465.jpg" },
        { name: "СМИ 5", url: "https://i.postimg.cc/N03N1q0F/IMG-9472.png" },
        { name: "СМИ 6", url: "https://i.postimg.cc/yNMfF4NW/IMG-9473.png" },
        { name: "СМИ 7", url: "https://i.postimg.cc/Pqg6msqP/IMG-9474.png" },
        { name: "СМИ 8", url: "https://i.postimg.cc/vmJPWFmf/IMG-9475.png" },
        { name: "СМИ 9", url: "https://i.postimg.cc/25sH4R5W/IMG-9476.png" },
        { name: "СМИ 10", url: "https://i.postimg.cc/tgKrhQg1/IMG-9477.png" },
        { name: "СМИ 11", url: "https://i.postimg.cc/FKMPj5K0/IMG-9478.png" },
        { name: "СМИ 12", url: "https://i.postimg.cc/cJpDQyJJ/IMG-9486.jpg" }
      ],
      hospital: [
        { name: "Больница 1", url: "https://i.postimg.cc/9QvPkPjc/IMG-9431.png" },
        { name: "Больница 2", url: "https://i.postimg.cc/qv9cFcdB/IMG-9433.webp" },
        { name: "Больница 3", url: "https://i.postimg.cc/mrC3Wcbf/IMG-9458.jpg" },
        { name: "Больница 4", url: "https://i.postimg.cc/QM1gZBXr/IMG-9466.png" },
        { name: "Больница 5", url: "https://i.postimg.cc/BvH5f8qq/IMG-9481.gif" },
        { name: "Больница 6", url: "https://i.postimg.cc/rpxG2d8q/IMG-9482.png" }
      ],
      govt: [
        { name: "Правительство 1", url: "https://i.postimg.cc/02zwq6fV/IMG-9440.jpg" },
        { name: "Правительство 2", url: "https://i.postimg.cc/fTV9h3Kr/IMG-9448.jpg" },
        { name: "Правительство 3", url: "https://i.postimg.cc/c4vnNKmk/IMG-9449.jpg" },
        { name: "Правительство 4", url: "https://i.postimg.cc/5NXCMH3G/IMG-9452.png" },
        { name: "Правительство 5", url: "https://i.postimg.cc/8P76VFHn/IMG-9460.webp" },
        { name: "Правительство 6", url: "https://i.postimg.cc/DySXKW63/IMG-9467.gif" },
        { name: "Правительство 7", url: "https://i.postimg.cc/ZKWdh9Hk/IMG-9468.png" },
        { name: "Правительство 8", url: "https://i.postimg.cc/CLRqVZ7T/IMG-9483.webp" }
      ],
      opg: [
        { name: "ОПГ 1", url: "https://i.postimg.cc/jdfSXyvd/IMG-9441.jpg" },
        { name: "ОПГ 2", url: "https://i.postimg.cc/jdfSXyvT/IMG-9455.webp" },
        { name: "ОПГ 3", url: "https://i.postimg.cc/rF4wJ5g8/IMG-9459.jpg" },
        { name: "ОПГ 4", url: "https://i.postimg.cc/YqFC3Q8r/IMG-9479.jpg" },
        { name: "ОПГ 5", url: "https://i.postimg.cc/qRkrHZP2/IMG-9439.jpg" },
        { name: "ОПГ 6", url: "https://i.postimg.cc/hG8nwq52/IMG-9487.jpg" },
        { name: "ОПГ 7", url: "https://i.postimg.cc/R01m8zDT/IMG-9497.jpg" },
        { name: "ОПГ 8", url: "https://i.postimg.cc/W4mVKPHS/IMG-9498.jpg" },
        { name: "ОПГ 9", url: "https://i.postimg.cc/vm7yjdNP/IMG-9499.jpg" },
        { name: "ОПГ 10", url: "https://i.postimg.cc/nLKx5tPY/IMG-9500.gif" },
        { name: "ОПГ 11", url: "https://i.postimg.cc/hjSnR3kT/IMG-9501.jpg" },
        { name: "ОПГ 12", url: "https://i.postimg.cc/CKC0tVQm/IMG-9502.jpg" }
      ],
      fsin: [
        { name: "ФСИН 1", url: "https://i.postimg.cc/76C5rd1Q/IMG-9446.jpg" },
        { name: "ФСИН 2", url: "https://i.postimg.cc/HxJr1R0F/IMG-9451.jpg" },
        { name: "ФСИН 3", url: "https://i.postimg.cc/fL3VQp76/IMG-9462.png" }
      ],
      umvd: [
        { name: "УМВД 1", url: "https://i.postimg.cc/jdfSXyvd/IMG-9441.jpg" },
        { name: "УМВД 2", url: "https://i.postimg.cc/3JhxtdqG/IMG-9425.jpg" },
        { name: "УМВД 3", url: "https://i.postimg.cc/WbV15hyM/IMG-9456.jpg" },
        { name: "УМВД 4", url: "https://i.postimg.cc/hPnt2fYV/IMG-9469.jpg" }
      ],
      leaders: [
        { name: "Лидер 1", url: "https://i.postimg.cc/hG8nwq52/IMG-9487.jpg" },
        { name: "Лидер 2", url: "https://i.postimg.cc/mr795t43/IMG-9503.jpg" },
        { name: "Лидер 3", url: "https://i.postimg.cc/XJ35S4NQ/IMG-9506.png" },
        { name: "Лидер 4", url: "https://i.postimg.cc/Y9kFKMqK/IMG-9507.gif" },
        { name: "Лидер 5", url: "https://i.postimg.cc/sXyWdsDz/IMG-9508.gif" },
        { name: "Лидер 6", url: "https://i.postimg.cc/MTDQzNvK/IMG-9509.gif" },
        { name: "Лидер 7", url: "https://i.postimg.cc/MTxB2qKp/IMG-9511.gif" },
        { name: "Лидер 8", url: "https://i.postimg.cc/tT5x9wYk/IMG-9512.gif" },
        { name: "Лидер 9", url: "https://i.postimg.cc/fbYdrJsB/IMG-9513.png" },
        { name: "Лидер 10", url: "https://i.postimg.cc/RFRHvyNT/IMG-9514.gif" },
        { name: "Лидер 11", url: "https://i.postimg.cc/NFjrFDHX/IMG-9515.gif" },
        { name: "Лидер 12", url: "https://i.postimg.cc/KYtTHRbQ/IMG-9516.jpg" },
        { name: "Лидер 13", url: "https://i.postimg.cc/QMc7yHDP/IMG-9517.jpg" },
        { name: "Лидер 14", url: "https://i.postimg.cc/76V2qdfZ/IMG-9518.gif" },
        { name: "Лидер 15", url: "https://i.postimg.cc/sXch3qvZ/IMG-9519.gif" }
      ]
    },
    frames: [
      { name: "Рамка 1", url: "https://i.postimg.cc/XNk6sp3Y/IMG-9407.png" },
      { name: "Рамка 2", url: "https://i.postimg.cc/jd80rmLX/IMG-9408.jpg" },
      { name: "Рамка GIF", url: "https://i.postimg.cc/G2PVgSWS/IMG-2272.gif" },
      { name: "Рамка 4", url: "https://i.postimg.cc/056q7m0H/IMG-9532.png" },
      { name: "Рамка 5", url: "https://i.postimg.cc/056q7m04/IMG-9533.png" },
      { name: "Рамка 6", url: "https://i.postimg.cc/WpDP0rwB/IMG-9534.png" },
      { name: "Рамка 7", url: "https://i.postimg.cc/jqWryN4G/IMG-9535.png" },
      { name: "Рамка 8", url: "https://i.postimg.cc/L4qMjf3w/IMG-9536.png" },
      { name: "Рамка 9", url: "https://i.postimg.cc/BZ8G2DC9/IMG-9537.png" },
      { name: "Рамка 10", url: "https://i.postimg.cc/8kFVLWbg/IMG-9538.png" },
      { name: "Рамка 11", url: "https://i.postimg.cc/NGywRTxw/IMG-9539.png" },
      { name: "Рамка 12", url: "https://i.postimg.cc/mZcG7MSB/IMG-9540.png" },
      { name: "Рамка 13", url: "https://i.postimg.cc/mZcG7MST/IMG-9540.png" },
      { name: "Рамка 14", url: "https://i.postimg.cc/WpDP0r7p/IMG-9541.png" },
      { name: "Рамка 15", url: "https://i.postimg.cc/gk8FTW5n/IMG-9542.png" },
      { name: "Рамка 16", url: "https://i.postimg.cc/G3B1vYjc/IMG-9544.png" },
      { name: "Рамка 17", url: "https://i.postimg.cc/BZdfp6hW/IMG-9545.png" },
      { name: "Рамка 18", url: "https://i.postimg.cc/FF2XpRPQ/IMG-9546.png" },
      { name: "Рамка 19", url: "https://i.postimg.cc/FF2XpRP5/IMG-9547.png" },
      { name: "Рамка 20", url: "https://i.postimg.cc/7Ppr96Bw/IMG-9548.png" },
      { name: "Рамка 21", url: "https://i.postimg.cc/Y2JBR9X7/IMG-9549.png" },
      { name: "Рамка 22", url: "https://i.postimg.cc/WpQc839j/IMG-9550.png" },
      { name: "Рамка 23", url: "https://i.postimg.cc/T2Zv0wkR/IMG-9551.png" },
      { name: "Рамка 24", url: "https://i.postimg.cc/h4HRsjC4/IMG-9552.png" },
      { name: "Рамка 25", url: "https://i.postimg.cc/HWf1zxSk/IMG-9553.png" },
      { name: "Рамка 26", url: "https://i.postimg.cc/xjWV5CsC/IMG-9554.png" },
      { name: "Рамка 27", url: "https://i.postimg.cc/MZhJ5TsX/IMG-9555.png" },
      { name: "Рамка 28", url: "https://i.postimg.cc/CMWp71vR/IMG-9556.png" },
      { name: "Рамка 29", url: "https://i.postimg.cc/J79CxnTy/IMG-9557.webp" },
      { name: "Рамка 30", url: "https://i.postimg.cc/dQzc61WT/IMG-9558.png" },
      { name: "Рамка 31", url: "https://i.postimg.cc/mZ0WjDdz/IMG-9559.gif" },
      { name: "Рамка 32", url: "https://i.postimg.cc/1RL1BtW6/IMG-9560.png" },
      { name: "Рамка 33", url: "https://i.postimg.cc/Dft36ZCL/IMG-9561.png" },
      { name: "Рамка 34", url: "https://i.postimg.cc/bYKfgJ61/IMG-9562.png" },
      { name: "Рамка 35", url: "https://i.postimg.cc/XNT6LJ25/IMG-9563.png" },
      { name: "Рамка 36", url: "https://i.postimg.cc/G3ZnK2MF/IMG-9564.png" },
      { name: "Рамка 37", url: "https://i.postimg.cc/y8LffpVJ/IMG-9565.gif" },
      { name: "Рамка 38", url: "https://i.postimg.cc/VkK77ZYC/IMG-9566.png" },
      { name: "Рамка 39", url: "https://i.postimg.cc/4xW882Jh/IMG-9567.gif" },
      { name: "Рамка 40", url: "https://i.postimg.cc/4xW882Jc/IMG-9568.gif" },
      { name: "Рамка 41", url: "https://i.postimg.cc/9QLxxgWT/IMG-9569.png" },
      { name: "Рамка 42", url: "https://i.postimg.cc/sgTnnHV5/IMG-9570.png" },
      { name: "Рамка 43", url: "https://i.postimg.cc/FHTPPC93/IMG-9571.gif" },
      { name: "Рамка 44", url: "https://i.postimg.cc/y8LffpVF/IMG-9572.gif" },
      { name: "Рамка 45", url: "https://i.postimg.cc/pLs00c2f/IMG-9573.png" },
      { name: "Рамка 46", url: "https://i.postimg.cc/DwxCCp2Q/IMG-9574.png" },
      { name: "Рамка 47", url: "https://i.postimg.cc/t4BrrvXt/IMG-9575.png" }
    ],
    dividers: [
      { name: "Разделитель 1", url: "https://i.postimg.cc/HWf1zxSk/IMG-9553.png" },
      { name: "Разделитель 2", url: "https://i.postimg.cc/FRTs14m9/IMG-9576.png" },
      { name: "Разделитель 3", url: "https://i.postimg.cc/26083DmS/IMG-9577.gif" },
      { name: "Разделитель 4", url: "https://i.postimg.cc/k4TXDm9J/IMG-9578.png" },
      { name: "Разделитель 5", url: "https://i.postimg.cc/Jnp4tLm7/IMG-9579.png" },
      { name: "Разделитель 6", url: "https://i.postimg.cc/QtfxV3sM/IMG-9580.png" },
      { name: "Разделитель 7", url: "https://i.postimg.cc/zBxX3r5v/IMG-9581.gif" },
      { name: "Разделитель 8", url: "https://i.postimg.cc/85ZPsSD5/IMG-9582.png" },
      { name: "Разделитель 9", url: "https://i.postimg.cc/d15tDYvD/IMG-9583.gif" },
      { name: "Разделитель 10", url: "https://i.postimg.cc/mDm2hsRF/IMG-9584.gif" },
      { name: "Разделитель 11", url: "https://i.postimg.cc/Hx6sjgHV/IMG-9586.png" },
      { name: "Разделитель 12", url: "https://i.postimg.cc/SsgNjhq9/IMG-9587.png" },
      { name: "Разделитель 13", url: "https://i.postimg.cc/tTBC7jyP/IMG-9588.png" },
      { name: "Разделитель 14", url: "https://i.postimg.cc/50sNjV1C/IMG-9589.png" },
      { name: "Разделитель 15", url: "https://i.postimg.cc/hj2PhBgb/IMG-9590.png" },
      { name: "Разделитель 16", url: "https://i.postimg.cc/TwtYh6Gj/IMG-9591.gif" },
      { name: "Разделитель 17", url: "https://i.postimg.cc/G2Xh9Crv/IMG-9592.png" },
      { name: "Разделитель 18", url: "https://i.postimg.cc/26083DmT/IMG-9593.png" },
      { name: "Разделитель 19", url: "https://i.postimg.cc/RFgVqB9T/IMG-9595.png" },
      { name: "Разделитель 20", url: "https://i.postimg.cc/zBxX3r5d/IMG-9596.png" },
      { name: "Разделитель 21", url: "https://i.postimg.cc/ydLYWHBL/IMG-9597.gif" },
      { name: "Разделитель 22", url: "https://i.postimg.cc/RFgVqB9d/IMG-9598.gif" },
      { name: "Разделитель 23", url: "https://i.postimg.cc/PJNfwRrW/IMG-9599.gif" },
      { name: "Разделитель 24", url: "https://i.postimg.cc/Fz1FLBsj/IMG-9600.gif" },
      { name: "Разделитель 25", url: "https://i.postimg.cc/hvh4d5PV/IMG-9601.gif" }
    ],
    ic: [
      { name: "IC 1", url: "https://i.postimg.cc/L6HwN1t2/IMG-9602.gif" },
      { name: "IC 2", url: "https://i.postimg.cc/TYCSS30w/IMG-9603.gif" },
      { name: "IC 3", url: "https://i.postimg.cc/RVMyXH7W/IMG-9604.gif" },
      { name: "IC 4", url: "https://i.postimg.cc/fTwpB9c3/IMG-9604.gif" },
      { name: "IC 5", url: "https://i.postimg.cc/HspRBywp/IMG-9605.gif" },
      { name: "IC 6", url: "https://i.postimg.cc/Dy2HBXrw/IMG-9607.webp" },
      { name: "IC 7", url: "https://i.postimg.cc/L6HwN1tg/IMG-9608.png" },
      { name: "IC 8", url: "https://i.postimg.cc/QxXw0TQW/IMG-9609.jpg" }
    ],
    ooc: [
      { name: "OOC 1", url: "https://i.postimg.cc/qMSczfvd/IMG-9610.gif" },
      { name: "OOC 2", url: "https://i.postimg.cc/DwGrGCSF/IMG-9611.gif" },
      { name: "OOC 3", url: "https://i.postimg.cc/8P9dj8z1/IMG-9612.png" },
      { name: "OOC 4", url: "https://i.postimg.cc/BQk5XWns/IMG-9613.gif" },
      { name: "OOC 5", url: "https://i.postimg.cc/bwnxn6Zf/IMG-9614.gif" },
      { name: "OOC 6", url: "https://i.postimg.cc/qvKsKmNV/IMG-9615.gif" },
      { name: "OOC 7", url: "https://i.postimg.cc/jSfHf8DV/IMG-9616.gif" },
      { name: "OOC 8", url: "https://i.postimg.cc/x1mvmsXC/IMG-9617.webp" },
      { name: "OOC 9", url: "https://i.postimg.cc/52zBzPXN/IMG-9618.png" },
      { name: "OOC 10", url: "https://i.postimg.cc/x1mvmsXS/IMG-9619.png" }
    ],
    status: {
      approved: [
        { name: "Одобрено 1", url: "https://i.postimg.cc/d1v5Wbb8/IMG-9520.webp" },
        { name: "Одобрено 2", url: "https://i.postimg.cc/J0zP8b7S/IMG-9521.gif" },
        { name: "Одобрено 3", url: "https://i.postimg.cc/ryffJYQy/IMG-9522.gif" },
        { name: "Одобрено 4", url: "https://i.postimg.cc/zX30PSck/IMG-9523.gif" },
        { name: "Одобрено 5", url: "https://i.postimg.cc/ZRcVXfmF/IMG-9524.gif" },
        { name: "Одобрено 6", url: "https://i.postimg.cc/c4jXqgpb/IMG-9525.gif" },
        { name: "Одобрено 7", url: "https://i.postimg.cc/rsZgwKKd/IMG-9526.gif" }
      ],
      rejected: [
        { name: "Отказ 1", url: "https://i.postimg.cc/vmjVTfzg/IMG-9527.gif" },
        { name: "Отказ 2", url: "https://i.postimg.cc/vBV6VTq4/IMG-9528.webp" },
        { name: "Отказ 3", url: "https://i.postimg.cc/762T2hsJ/IMG-9529.gif" },
        { name: "Отказ 4", url: "https://i.postimg.cc/qR3C3qbt/IMG-9530.jpg" },
        { name: "Отказ 5", url: "https://i.postimg.cc/mDHFHkXz/IMG-9531.gif" }
      ]
    },
    anime: [
      { name: "Аниме 1", url: "https://i.postimg.cc/SNmBx1NT/IMG-9655.gif" },
      { name: "Аниме 2", url: "https://i.postimg.cc/Hs3fc0VZ/IMG-9656.gif" },
      { name: "Аниме 3", url: "https://i.postimg.cc/TYQZLjp9/IMG-9657.jpg" },
      { name: "Аниме 4", url: "https://i.postimg.cc/Hs3fc0VP/IMG-9658.gif" },
      { name: "Аниме 5", url: "https://i.postimg.cc/ncT6jKC0/IMG-9659.jpg" },
      { name: "Аниме 6", url: "https://i.postimg.cc/5NpZY5Xd/IMG-9660.gif" },
      { name: "Аниме 7", url: "https://i.postimg.cc/cLb2Ts7c/IMG-9661.gif" },
      { name: "Аниме 8", url: "https://i.postimg.cc/CxQXJFCb/IMG-9662.gif" },
      { name: "Аниме 9", url: "https://i.postimg.cc/JznSbyX0/IMG-9663.gif" },
      { name: "Аниме 10", url: "https://i.postimg.cc/T3wBrybJ/IMG-9664.gif" },
      { name: "Аниме 11", url: "https://i.postimg.cc/Jz2vK13f/IMG-9665.gif" },
      { name: "Аниме 12", url: "https://i.postimg.cc/RZDyGM1y/IMG-9666.gif" },
      { name: "Аниме 13", url: "https://i.postimg.cc/T34FQRjy/IMG-9667.gif" },
      { name: "Аниме 14", url: "https://i.postimg.cc/vZNkXQ7C/IMG-9668.gif" },
      { name: "Аниме 15", url: "https://i.postimg.cc/6Q4SmDzS/IMG-9669.gif" },
      { name: "Аниме 16", url: "https://i.postimg.cc/bvSMBKLK/IMG-9670.gif" }
    ],
    gifts: [
      { name: "Гифт 1", url: "https://i.postimg.cc/DZSb3PRX/IMG-9671.gif" },
      { name: "Гифт 2", url: "https://i.postimg.cc/vB46wtCS/IMG-9672.gif" },
      { name: "Гифт 3", url: "https://i.postimg.cc/SsHYSzpZ/IMG-9673.gif" },
      { name: "Гифт 4", url: "https://i.postimg.cc/V620fbcg/IMG-9674.gif" },
      { name: "Гифт 5", url: "https://i.postimg.cc/SsnzbfHf/IMG-9675.webp" },
      { name: "Гифт 6", url: "https://i.postimg.cc/W3xqNJP5/IMG-9676.jpg" },
      { name: "Гифт 7", url: "https://i.postimg.cc/yd231Szv/IMG-9677.gif" },
      { name: "Гифт 8", url: "https://i.postimg.cc/HxF8Y7C0/IMG-9678.jpg" },
      { name: "Гифт 9", url: "https://i.postimg.cc/C5DBzLhy/IMG-9679.gif" },
      { name: "Гифт 10", url: "https://i.postimg.cc/sXbGjZRq/IMG-9680.jpg" },
      { name: "Гифт 11", url: "https://i.postimg.cc/4djHfhgR/IMG-9681.gif" },
      { name: "Гифт 12", url: "https://i.postimg.cc/c4ytPYh8/IMG-9682.gif" },
      { name: "Гифт 13", url: "https://i.postimg.cc/D0sJ8yvk/IMG-9683.gif" },
      { name: "Гифт 14", url: "https://i.postimg.cc/fL1Sz0NW/IMG-9684.gif" }
    ],
  };


  function renderPlayerMenu() {
    nav.push(renderPlayerMenu);
    setHd("🎨 ОФОРМЛЕНИЕ", true);
    var bd = document.getElementById("brv2-bd");
    bd.innerHTML = "";
    var cats = [
      { ic: "🖼️", title: "Баннеры / рамки", key: "frames" },
      { ic: "➖", title: "Разделители", key: "dividers" },
      { ic: "ℹ️", title: "IC INFORMATION", key: "ic" },
      { ic: "💬", title: "OOC INFORMATION", key: "ooc" },
      { ic: "🏛️", title: "Госс. организации", key: "gov" },
      { ic: "🖼️", title: "Обычные", key: "normal" },
      { ic: "✅", title: "Одобрено / Отказано", key: "status" },
      { ic: "🌸", title: "Аниме", key: "anime" },
      { ic: "🎁", title: "Гифт росписи", key: "gifts" }
    ];
    cats.forEach(function(c) {
      var b = document.createElement("button");
      b.className = "brv2-btn";
      b.innerHTML = '<span class="ic">' + c.ic + '</span><span class="lb">' + c.title + '</span>';
      b.onclick = function() { renderPlayerGallery(c.key, c.title); };
      bd.appendChild(b);
    });
  }

  function renderPlayerGallery(key, title) {
    nav.push(function() { renderPlayerGallery(key, title); });
    setHd("🎨 " + title, true);
    var bd = document.getElementById("brv2-bd");
    bd.innerHTML = "";
    var data = PLAYER_GALLERY[key];
    if (!data) { bd.innerHTML = '<div style="padding:20px;text-align:center;color:#888">Пусто</div>'; return; }
    if (Array.isArray(data)) {
      showGalleryGrid(bd, data);
    } else if (typeof data === "object") {
      Object.keys(data).forEach(function(sub) {
        if (Array.isArray(data[sub]) && data[sub].length) {
          var sec = document.createElement("div");
          sec.className = "brv2-sec";
          sec.textContent = sub.toUpperCase();
          sec.style.marginTop = "12px";
          bd.appendChild(sec);
          showGalleryGrid(bd, data[sub]);
        }
      });
    }
  }

  function showGalleryGrid(container, items) {
    var grid = document.createElement("div");
    grid.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px";
    items.forEach(function(it) {
      var wrap = document.createElement("div");
      wrap.style.cssText = "background:#1a1a1a;border-radius:8px;overflow:hidden;cursor:pointer";
      var img = document.createElement("img");
      img.src = it.url;
      img.alt = it.name || "";
      img.style.cssText = "width:100%;height:90px;object-fit:cover;background:#111";
      img.onerror = function() { this.style.display = "none"; };
      wrap.appendChild(img);
      var lbl = document.createElement("div");
      lbl.style.cssText = "padding:6px;font-size:11px;color:#ccc;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis";
      lbl.textContent = it.name || "Картинка";
      wrap.appendChild(lbl);
      wrap.onclick = function() {
        var bb = "[IMG]" + it.url + "[/IMG]";
        var modal = document.createElement("div");
        modal.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:200000;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px";
        var imgFull = document.createElement("img");
        imgFull.src = it.url;
        imgFull.style.cssText = "max-width:96%;max-height:65vh;object-fit:contain;border-radius:10px";
        var btnRow = document.createElement("div");
        btnRow.style.cssText = "display:flex;gap:10px;margin-top:14px";
        var copyBtn = document.createElement("button");
        copyBtn.textContent = "📋 Скопировать";
        copyBtn.style.cssText = "padding:12px 22px;background:#7c3aed;border:none;border-radius:10px;color:#fff;font-weight:700;font-size:14px;cursor:pointer";
        copyBtn.onclick = function() {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(bb).then(function() { copyBtn.textContent = "✅ Скопировано!"; });
          } else { prompt("Скопируй:", bb); }
        };
        var closeBtn = document.createElement("button");
        closeBtn.textContent = "✕ Закрыть";
        closeBtn.style.cssText = "padding:12px 22px;background:#333;border:none;border-radius:10px;color:#fff;font-weight:700;font-size:14px;cursor:pointer";
        closeBtn.onclick = function() { modal.remove(); };
        btnRow.appendChild(copyBtn);
        btnRow.appendChild(closeBtn);
        modal.appendChild(imgFull);
        modal.appendChild(btnRow);
        modal.onclick = function(e) { if (e.target === modal) modal.remove(); };
        document.body.appendChild(modal);
      };
      grid.appendChild(wrap);
    });
    container.appendChild(grid);
  }


  function renderMain() {
    setHd("⚡ МЕНЮ", false);
    var bd = document.getElementById("brv2-bd");
    bd.innerHTML = "";
    var tabs = document.createElement("div");
    tabs.style.cssText = "display:flex;gap:6px;margin-bottom:12px;background:#1a1a1a;border-radius:10px;padding:4px";
    ["Ответы","Инструменты","Стиль"].forEach(function(label, i) {
      var btn = document.createElement("button");
      btn.textContent = label;
      btn.style.cssText = "flex:1;padding:8px 0;border:none;border-radius:8px;font-weight:700;font-size:13px;cursor:pointer;background:" + (i===0?"#7c3aed":"transparent") + ";color:" + (i===0?"#fff":"#aaa");
      btn.onclick = function() {
        tabs.querySelectorAll("button").forEach(function(b,j){ b.style.background=j===i?"#7c3aed":"transparent"; b.style.color=j===i?"#fff":"#aaa"; });
        grid.innerHTML = "";
        var items = i===0 ? [["📋","Жалобы","complaints"],["👤","RP Био","rp_bio"],["💬","Чат","chat"],["📜","Правила","rules"],["⭐","ЗКА+","complaints_adm"],["🎮","Игровой","gameplay"]] :
                    i===1 ? [["⚖️","Наказание","punish"],["📌","Префиксы","prefixes"],["🔎","Поиск","search"],["⚙️","Настройки","settings"],["🖤","Black Log","log"]] :
                            [["🎨","Стиль форума","style"],["🎮","Для игроков","player"]];
        items.forEach(function(it) {
          var b = document.createElement("button");
          b.style.cssText = "display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px 8px;min-height:90px;background:#2a2a32;border:1px solid #3d3d48;border-radius:14px;color:#fff;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.25)";
          b.innerHTML = '<span style="font-size:28px;line-height:1">' + it[0] + '</span><span style="margin-top:8px;font-size:13px;font-weight:700;color:#f0f0f5;letter-spacing:.2px">' + it[1] + '</span>';
          b.onclick = function() {
            nav = [renderMain];
            if (it[2]==="punish") renderPunish(null);
            else if (it[2]==="prefixes") renderPrefixes();
            else if (it[2]==="search") renderSearch();
            else if (it[2]==="settings") renderSettings();
            else if (it[2]==="log") renderBlackLog();
            else if (it[2]==="player") renderPlayerMenu();
            else if (it[2]==="style") alert("Стиль Style Forum");
            else renderCat(it[2], it[1]);
          };
          grid.appendChild(b);
        });
      };
      tabs.appendChild(btn);
    });
    bd.appendChild(tabs);
    var grid = document.createElement("div");
    grid.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:10px";
    bd.appendChild(grid);
    tabs.querySelector("button").click();
  }

  function renderCat(catKey, title) {
    nav.push(function () { renderCat(catKey, title); });
    setHd(title, true);
    var bd = document.getElementById("brv2-bd");
    bd.innerHTML = "";

    // Общий блок выбора нарушителя — ПЕРЕД списком ответов
    if (catKey === "chat" || catKey === "gameplay" || catKey === "complaints" || catKey === "complaints_adm" || catKey === "rules" || catKey === "admin") {
      renderOffenderPicker(bd);
    }

    // Collect groups matching this cat
    var shown = false;
    GROUPS.forEach(function (g) {
      var key = CAT_MAP[g.header];
      // flexible match
      var match = false;
      if (catKey === "rp_bio" && (g.header.indexOf("БИОГРАФ") >= 0 || g.header.indexOf("СИТУАЦ") >= 0 || g.header.indexOf("ОРГАНИЗАЦ") >= 0)) match = true;
      else if (catKey === "complaints" && (g.header.indexOf("ЖАЛОБ") >= 0 || g.header.indexOf("ОБЖАЛОВ") >= 0 || g.header.indexOf("ДОК-ВА") >= 0 || g.header.indexOf("ТАЙМ") >= 0 || g.header.indexOf("ПЕРЕНАПРАВ") >= 0) && g.header.indexOf("АДМИНИСТРАЦ") < 0) match = true;
      else if (catKey === "complaints_adm" && g.header.indexOf("АДМИНИСТРАЦ") >= 0) match = true;
      else if (catKey === "chat" && g.header.indexOf("ЧАТ") >= 0) match = true;
      else if (catKey === "gameplay" && g.header.indexOf("ROLEPLAY") >= 0) match = true;
      else if (catKey === "admin" && g.header.indexOf("ГОСС") >= 0) match = true;
      else if (catKey === "rules" && g.header.indexOf("ФОРУМА") >= 0) match = true;
      else if (key === catKey) match = true;

      if (!match) return;
      shown = true;
      var sec = document.createElement("div");
      sec.className = "brv2-sec";
      sec.textContent = g.header;
      bd.appendChild(sec);
      g.items.forEach(function (item) {
        var b = document.createElement("button");
        b.className = "brv2-btn";
        b.innerHTML = '<span class="lb">' + item.title + '</span>';
        b.onclick = function () { renderCard(item); };
        bd.appendChild(b);
      });
    });
    if (!shown) {
      bd.innerHTML = '<div style="padding:20px;color:#888;text-align:center">В этой категории нет пунктов</div>';
    }
  }

  function renderCard(item) {
    nav.push(function () { renderCard(item); });
    setHd(item.title.replace(/✈️/g, "").trim(), true);
    var bd = document.getElementById("brv2-bd");
    bd.innerHTML = "";

    var rule = detectRule(item.title);
    var card = document.createElement("div");
    card.className = "brv2-card";

    var info = "";
    if (rule && PUNISH[rule]) {
      info = '<div style="color:#aaa;font-size:14px;margin:8px 0;line-height:1.45"><b>Варианты наказания:</b><br>';
      PUNISH[rule].forEach(function (v) {
        var tt = v.t === "permb" ? "PermBan" : (v.t + " " + (v.time || ""));
        info += "• " + v.l + " → " + tt + "<br>";
      });
      info += "</div>";
    }

    // Заголовок из ВЫБРАННОГО ника (блок выбора остаётся в списке ответов)
    var selectedNick = getSelectedOffenderNick();
    var violLabel = getViolationLabel(item.title);
    var suggestedTitle = selectedNick ? (selectedNick + " | " + violLabel) : "";

    var titleBlock =
      '<div style="margin:10px 0 4px;font-size:13px;color:#999">Заголовок темы</div>' +
      '<input class="brv2-in" id="br-title-input" type="text" placeholder="' +
      (selectedNick ? "" : "сначала выберите нарушителя в списке ответов") +
      '" value="' + (suggestedTitle ? suggestedTitle.replace(/"/g, "&quot;") : "") + '">' +
      '<div style="font-size:12px;color:#777;margin-bottom:8px">' +
      (selectedNick
        ? "На основе выбранного ника. Можно править перед вставкой."
        : "Ник не выбран — заголовок не будет применён автоматически.") +
      "</div>";

    card.innerHTML = "<h3>" + item.title + "</h3>" + info + titleBlock +
      '<div class="brv2-act">' +
      '<button class="brv2-p" id="br-ins">📋 ВСТАВИТЬ ОТВЕТ</button>' +
      '<button class="brv2-s" id="br-pun">⚖️ НАКАЗАНИЕ</button>' +
      '<button class="brv2-s" id="br-fav">' + (isFav(item) ? "★ В ИЗБРАННОМ" : "☆ В ИЗБРАННОЕ") + "</button>" +
      "</div>";
    bd.appendChild(card);

    document.getElementById("br-ins").onclick = function () {
      var threadData = getThreadData();
      var titleInput = document.getElementById("br-title-input");
      var manualTitle = titleInput ? String(titleInput.value || "").trim() : "";
      var btnCopy = {
        content: item.content,
        autoSend: item.autoSend,
        prefixId: item.prefixId,
        needClose: item.needClose,
        needPin: item.needPin,
        _customTitle: manualTitle || ""
      };
      pasteContent(item.content, item.autoSend, btnCopy, threadData);
      addRecent(item);
      closeP();
    };
    document.getElementById("br-pun").onclick = function () {
      addRecent(item);
      renderPunish(rule);
    };
    document.getElementById("br-fav").onclick = function () {
      toggleFav(item);
      renderCard(item);
    };
  }

  // ---------- SEARCH ----------
  function renderSearch() {
    nav.push(renderSearch);
    setHd("🔎 ПОИСК", true);
    var bd = document.getElementById("brv2-bd");
    bd.innerHTML = '<input class="brv2-in" id="br-q" type="search" placeholder="родных, 3.04, flood, caps…" autocomplete="off"><div id="br-res"></div>';
    var q = document.getElementById("br-q");
    var res = document.getElementById("br-res");
    q.focus();
    q.oninput = function () {
      var s = q.value.trim().toLowerCase();
      res.innerHTML = "";
      if (s.length < 2) return;
      var found = 0;
      buttons.forEach(function (item) {
        if (item.isHeader) return;
        var hay = (item.title || "").toLowerCase();
        if (hay.indexOf(s) >= 0) {
          found++;
          var b = document.createElement("button");
          b.className = "brv2-btn";
          b.innerHTML = '<span class="lb">' + item.title + "</span>";
          b.onclick = function () { renderCard(item); };
          res.appendChild(b);
        }
      });
      if (!found) res.innerHTML = '<div style="padding:16px;color:#888">Ничего не найдено</div>';
    };
  }

  // ---------- FAV / RECENT ----------
  function renderFav() {
    nav.push(renderFav);
    setHd("⭐ ИЗБРАННОЕ", true);
    var bd = document.getElementById("brv2-bd");
    bd.innerHTML = "";
    if (!S.favorites.length) {
      bd.innerHTML = '<div style="padding:20px;color:#888;text-align:center">Пусто. Добавляйте ★ на карточках.</div>';
      return;
    }
    S.favorites.forEach(function (f) {
      var item = f.idx != null ? buttons[f.idx] : null;
      if (!item || item.isHeader) return;
      var b = document.createElement("button");
      b.className = "brv2-btn";
      b.innerHTML = '<span class="lb">' + item.title + "</span>";
      b.onclick = function () { renderCard(item); };
      bd.appendChild(b);
    });
  }

  function renderRecent() {
    nav.push(renderRecent);
    setHd("🕘 ПОСЛЕДНИЕ", true);
    var bd = document.getElementById("brv2-bd");
    bd.innerHTML = "";
    if (!S.recent.length) {
      bd.innerHTML = '<div style="padding:20px;color:#888;text-align:center">Пусто</div>';
      return;
    }
    S.recent.forEach(function (f) {
      var item = null;
      if (f.id && f.id.charAt(0) === "i") {
        var ix = parseInt(f.id.slice(1), 10);
        item = buttons[ix];
      }
      if (!item || item.isHeader) return;
      var b = document.createElement("button");
      b.className = "brv2-btn";
      b.innerHTML = '<span class="lb">' + item.title + "</span>";
      b.onclick = function () { renderCard(item); };
      bd.appendChild(b);
    });
  }

  // ---------- НАКАЗАНИЕ ----------
  function renderPunish(rule) {
    nav.push(function () { renderPunish(rule); });
    setHd("⚖️ НАКАЗАНИЕ", true);
    var bd = document.getElementById("brv2-bd");

    var selT = "mute", selTime = 30, selR = "";
    if (rule && PUNISH[rule]) {
      selT = PUNISH[rule][0].t;
      selTime = PUNISH[rule][0].time;
      selR = PUNISH[rule][0].r;
    }

    bd.innerHTML =
      '<div class="brv2-lb">ID игрока</div><input class="brv2-in" id="p-id" type="text" inputmode="numeric" placeholder="123456">' +
      '<div class="brv2-lb">Тип</div><select class="brv2-in" id="p-type">' +
      '<option value="mute">Mute</option><option value="jail">Jail</option><option value="ban">Ban (дни)</option>' +
      '<option value="permb">PermBan</option><option value="kick">Kick</option><option value="warn">Warn</option>' +
      '<option value="reportmute">Report Mute</option></select>' +
      '<div class="brv2-lb">Срок (мин / дни)</div><input class="brv2-in" id="p-time" type="number" value="' + selTime + '">' +
      '<div class="brv2-lb">Причина</div><input class="brv2-in" id="p-reason" type="text" value="' + selR + '">' +
      '<div class="brv2-sec">⭐ Частые</div><div id="p-freq"></div>' +
      '<div class="brv2-sec">Предпросмотр</div><div class="brv2-prev" id="p-prev">—</div>' +
      '<div class="brv2-act">' +
      '<button type="button" class="brv2-p" id="p-copy">📋 СКОПИРОВАТЬ КОМАНДУ</button>' +
      '</div>' +
      '<div class="brv2-act" style="margin-top:8px">' +
      '<button type="button" class="brv2-s" id="p-test-copy">📋 ТЕСТ КОПИРОВАНИЯ</button>' +
      '</div>' +
      '<div id="p-diag" style="margin-top:10px;padding:10px;background:#111;border-radius:8px;font-size:12px;color:#8f8;font-family:monospace;white-space:pre-wrap">[diag] waiting click…</div>';

    var elId = document.getElementById("p-id");
    var elType = document.getElementById("p-type");
    var elTime = document.getElementById("p-time");
    var elReason = document.getElementById("p-reason");
    var elPrev = document.getElementById("p-prev");
    var elDiag = document.getElementById("p-diag");
    elType.value = selT;

    function build() {
      var id = elId.value.trim() || "ID";
      var type = elType.value;
      var time = elTime.value.trim() || "0";
      var reason = elReason.value.trim() || "причина";
      var sig = S.signature || "";
      var fmt = (S.cmd && S.cmd[type]) || ("/" + type + " {id} {time} {reason} {sig}");
      return fmt.replace(/\{id\}/g, id).replace(/\{time\}/g, time).replace(/\{reason\}/g, reason).replace(/\{sig\}/g, sig).trim();
    }
    function upd() { elPrev.textContent = build(); }
    [elId, elType, elTime, elReason].forEach(function (el) {
      el.addEventListener("input", upd);
      el.addEventListener("change", upd);
    });
    upd();

    S.frequent.forEach(function (fp) {
      var ch = document.createElement("span");
      ch.className = "brv2-chip";
      ch.textContent = fp.label;
      ch.onclick = function () {
        elType.value = fp.type;
        elTime.value = fp.time;
        upd();
      };
      document.getElementById("p-freq").appendChild(ch);
    });

    if (rule && PUNISH[rule]) {
      var box = document.createElement("div");
      box.innerHTML = '<div class="brv2-sec">Варианты ' + rule + "</div>";
      PUNISH[rule].forEach(function (v) {
        var ch = document.createElement("span");
        ch.className = "brv2-chip";
        ch.textContent = v.l;
        ch.onclick = function () {
          elType.value = v.t;
          elTime.value = v.time;
          elReason.value = v.r;
          upd();
        };
        box.appendChild(ch);
      });
      var firstSec = bd.querySelector(".brv2-sec");
      if (firstSec) bd.insertBefore(box, firstSec);
    }

    // ---- Привязка кнопок с диагностикой (click + touchend, без двойного срабатывания) ----
    var btnCopy = document.getElementById("p-copy");
    var btnTest = document.getElementById("p-test-copy");

    console.log("[BR COPY] bind: btnCopy=", !!btnCopy, "btnTest=", !!btnTest);

    function setDiag(msg) {
      console.log(msg);
      if (elDiag) elDiag.textContent = msg;
    }

    var lastFire = 0;
    function bindOnce(btn, handler) {
      if (!btn) {
        setDiag("[BR COPY] BUTTON NOT FOUND");
        return;
      }
      // сброс старых
      btn.onclick = null;
      var locked = false;
      function run(e, via) {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        var now = Date.now();
        if (locked || (now - lastFire < 600)) {
          console.log("[BR COPY] skip double fire via=" + via);
          return;
        }
        locked = true;
        lastFire = now;
        try {
          handler(via);
        } finally {
          setTimeout(function () { locked = false; }, 400);
        }
      }
      btn.addEventListener("touchend", function (e) { run(e, "touchend"); }, { passive: false });
      btn.addEventListener("click", function (e) { run(e, "click"); }, false);
    }

    bindOnce(btnCopy, function (via) {
      setDiag("[BR COPY] CLICK via=" + via + "\nBUTTON ok\nGM=" + (typeof GM_setClipboard));
      console.log("[BR COPY] CLICK");
      console.log("[BR COPY] BUTTON:", btnCopy);
      console.log("[BR COPY] via:", via);
      console.log("[BR COPY] GM:", typeof GM_setClipboard);

      if (!elId.value.trim()) {
        setDiag("[BR COPY] CLICK ok, but ID empty");
        alert("Введите ID игрока");
        return;
      }

      var cmd = build();
      console.log("[BR COPY] TEXT:", cmd);
      console.log("[BR COPY] FINAL TEXT:", JSON.stringify(cmd));
      setDiag("[BR COPY] CLICK via=" + via + "\nTEXT=" + cmd + "\nGM=" + (typeof GM_setClipboard));

      copyPunishmentCommand(cmd, "punish-button");
    });

    // Независимая тестовая кнопка — фиксированный текст
    bindOnce(btnTest, function (via) {
      var testText = "TEST COPY 123456";
      setDiag("[BR COPY] TEST via=" + via + "\nTEXT=" + testText + "\nGM=" + (typeof GM_setClipboard));
      console.log("[BR COPY] TEST CLICK via=" + via);
      console.log("[BR COPY] FINAL TEXT:", JSON.stringify(testText));
      console.log("[BR COPY] GM:", typeof GM_setClipboard);
      copyPunishmentCommand(testText, "test-button");
    });
  }

  // ---------- BLACK LOG ----------
  function moscowNow() {
    var now = new Date();
    var utc = now.getTime() + now.getTimezoneOffset() * 60000;
    return new Date(utc + 3 * 3600000);
  }
  function toLocalVal(d) {
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    var h = String(d.getHours()).padStart(2, "0");
    var min = String(d.getMinutes()).padStart(2, "0");
    return y + "-" + m + "-" + day + "T" + h + ":" + min;
  }

  function renderBlackLog() {
    nav.push(renderBlackLog);
    setHd("🖤 BLACK LOG", true);
    var bd = document.getElementById("brv2-bd");
    var now = moscowNow();
    var startD = new Date(now.getTime() - 6 * 3600000);

    bd.innerHTML =
      '<div class="brv2-lb">Ник</div><input class="brv2-in" id="bl-nick" type="text" placeholder="Nickname">' +
      '<div class="brv2-lb">Начало (МСК)</div><input class="brv2-in" id="bl-start" type="datetime-local" value="' + toLocalVal(startD) + '">' +
      '<div class="brv2-lb">Конец (МСК)</div><input class="brv2-in" id="bl-end" type="datetime-local" value="' + toLocalVal(now) + '">' +
      '<div class="brv2-sec">Быстрые</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px">' +
      '<button class="brv2-s" id="bl-6" style="flex:1;min-width:90px">6 ЧАСОВ</button>' +
      '<button class="brv2-s" id="bl-24" style="flex:1;min-width:90px">24 ЧАСА</button>' +
      '<button class="brv2-s" id="bl-td" style="flex:1;min-width:90px">СЕГОДНЯ</button>' +
      '<button class="brv2-s" id="bl-3" style="flex:1;min-width:90px">3 ДНЯ</button></div>' +
      '<div class="brv2-act"><button class="brv2-p" id="bl-go">🔎 ПЕРЕЙТИ В ЛОГ</button></div>';

    function setH(hours) {
      var end = moscowNow();
      var st = new Date(end.getTime() - hours * 3600000);
      document.getElementById("bl-start").value = toLocalVal(st);
      document.getElementById("bl-end").value = toLocalVal(end);
    }
    document.getElementById("bl-6").onclick = function () { setH(6); };
    document.getElementById("bl-24").onclick = function () { setH(24); };
    document.getElementById("bl-3").onclick = function () { setH(72); };
    document.getElementById("bl-td").onclick = function () {
      var end = moscowNow();
      var st = new Date(end);
      st.setHours(0, 0, 0, 0);
      document.getElementById("bl-start").value = toLocalVal(st);
      document.getElementById("bl-end").value = toLocalVal(end);
    };
    // Нормализация datetime-local → "YYYY-MM-DD HH:mm" БЕЗ timezone и БЕЗ Date.parse.
    // Не используем encodeURIComponent на всё поле: иначе ":" → %3A и сайт логов
    // часто не применяет фильтр времени. Кодируем только пробел → %20.
    function normalizeLogDT(raw) {
      if (!raw) return "";
      var s = String(raw).trim();
      s = s.replace("T", " ");
      s = s.replace(/\.\d+/, "").replace(/Z$/i, "").replace(/[+-]\d{2}:?\d{2}$/, "");
      if (/^\d{4}-\d{2}-\d{2}$/.test(s)) s = s + " 00:00";
      // Обрезка до YYYY-MM-DD HH:mm (как в исходной спецификации)
      var m = s.match(/^(\d{4}-\d{2}-\d{2})[ T](\d{1,2}):(\d{2})(?::\d{2})?/);
      if (m) {
        var hh = m[2].length === 1 ? "0" + m[2] : m[2];
        s = m[1] + " " + hh + ":" + m[3];
      }
      return s;
    }

    function encodeLogDT(s) {
      // только пробел → %20; цифры, "-" и ":" оставляем
      return String(s).replace(/ /g, "%20");
    }

    document.getElementById("bl-go").onclick = function () {
      var nick = document.getElementById("bl-nick").value.trim();
      if (!nick) { alert("Введите ник"); return; }
      var rawStart = document.getElementById("bl-start").value;
      var rawEnd = document.getElementById("bl-end").value;
      var tstart = normalizeLogDT(rawStart);
      var tend = normalizeLogDT(rawEnd);
      if (!tstart || !tend) {
        alert("Укажите дату и время начала/окончания");
        return;
      }
      // tstart=YYYY-MM-DD%20HH:mm  (двоеточия НЕ кодируем)
      var url = "https://logs.blackrussia.online/gslogs/87/?" +
        "tstart=" + encodeLogDT(tstart) +
        "&tend=" + encodeLogDT(tend) +
        "&ci=-1" +
        "&pname=" + encodeURIComponent(nick);
      console.log("[BR LOG] raw start=", rawStart, "end=", rawEnd);
      console.log("[BR LOG] normalized tstart=", tstart, "tend=", tend);
      console.log("[BR LOG] URL:", url);
      window.location.href = url;
    };
  }

  // ---------- ПРЕФИКСЫ ----------
  function renderPrefixes() {
    nav.push(renderPrefixes);
    setHd("📌 ПРЕФИКСЫ", true);
    var bd = document.getElementById("brv2-bd");
    bd.innerHTML = "";
    var list = [
      { id: PREFIX.WATCHED, name: "На рассмотрении" },
      { id: PREFIX.ACCEPT, name: "Одобрено" },
      { id: PREFIX.UNACCEPT, name: "Отказано" },
      { id: PREFIX.CLOSE, name: "Закрыто" },
      { id: PREFIX.RESHENO, name: "Решено" },
      { id: PREFIX.MAIN_ADMIN, name: "Главному администратору" },
      { id: PREFIX.TECH, name: "Тех. специалисту" },
      { id: PREFIX.COMMAND, name: "Команда проекта" },
      { id: PREFIX.MODERATION, name: "Руководству модерации" },
      { id: PREFIX.SPECIAL_ADMIN, name: "Специальному администратору" }
    ];
    list.forEach(function (p) {
      var b = document.createElement("button");
      b.className = "brv2-btn";
      b.innerHTML = '<span class="lb">' + p.name + "</span>";
      b.onclick = function () {
        editThreadData(p.id, false);
        alert("Префикс «" + p.name + "» установлен");
        closeP();
      };
      bd.appendChild(b);
    });
  }

  // ---------- НАСТРОЙКИ ----------
  function renderSettings() {
    nav.push(renderSettings);
    setHd("⚙️ НАСТРОЙКИ", true);
    var bd = document.getElementById("brv2-bd");
    bd.innerHTML =
      '<div class="brv2-lb">Подпись (signature)</div><input class="brv2-in" id="s-sig" value="' + (S.signature || "") + '">' +
      '<div class="brv2-lb">Формат Mute</div><input class="brv2-in" id="s-mute" value="' + (S.cmd.mute || "") + '">' +
      '<div class="brv2-lb">Формат Jail</div><input class="brv2-in" id="s-jail" value="' + (S.cmd.jail || "") + '">' +
      '<div class="brv2-lb">Формат Ban</div><input class="brv2-in" id="s-ban" value="' + (S.cmd.ban || "") + '">' +
      '<div class="brv2-lb">Формат PermBan</div><input class="brv2-in" id="s-permb" value="' + (S.cmd.permb || "") + '">' +
      '<div class="brv2-act" style="margin-top:16px"><button class="brv2-p" id="s-save">💾 СОХРАНИТЬ</button></div>' +
      '<p style="color:#888;font-size:12px;margin-top:10px">Плейсхолдеры: {id} {time} {reason} {sig}</p>';
    document.getElementById("s-save").onclick = function () {
      S.signature = document.getElementById("s-sig").value.trim();
      S.cmd.mute = document.getElementById("s-mute").value.trim();
      S.cmd.jail = document.getElementById("s-jail").value.trim();
      S.cmd.ban = document.getElementById("s-ban").value.trim();
      S.cmd.permb = document.getElementById("s-permb").value.trim();
      saveS(S);
      alert("✅ Сохранено");
    };
  }

  // ---------- LAUNCH ----------
  function addUI() {
    if (document.getElementById("brv2-fab")) return;
    injectCSS();
    var fab = document.createElement("button");
    fab.id = "brv2-fab";
    fab.innerHTML = "⚡";
    fab.title = "Меню модерации";
    fab.onclick = function (e) {
      e.preventDefault();
      e.stopPropagation();
      openP(renderMain);
    };
    document.body.appendChild(fab);
    var pfab = document.createElement("button");
    pfab.id = "brv2-pfab";
    pfab.innerHTML = "🎨";
    pfab.title = "Оформление";
    pfab.style.cssText = "position:fixed;bottom:80px;right:20px;width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#00d4ff,#7c3aed);border:none;color:#fff;font-size:26px;cursor:pointer;z-index:99998;box-shadow:0 4px 15px rgba(0,212,255,.5)";
    pfab.onclick = function(e) { e.preventDefault(); e.stopPropagation(); openP(renderPlayerMenu); };
    document.body.appendChild(pfab);

    var reply = document.querySelector(".button--icon--reply");
    if (reply && !document.getElementById("brv2-quick")) {
      var q = document.createElement("button");
      q.id = "brv2-quick";
      q.type = "button";
      q.innerHTML = "⚡ МЕНЮ";
      q.style.cssText = "margin-left:8px;padding:8px 14px;background:linear-gradient(135deg,#ffd700,#b8860b);border:none;border-radius:12px;color:#000;font-weight:bold;cursor:pointer;font-size:13px";
      q.onclick = function (e) { e.preventDefault(); openP(renderMain); };
      reply.parentNode.insertBefore(q, reply.nextSibling);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addUI);
  } else {
    addUI();
  }
  setInterval(function () {
    if (!document.getElementById("brv2-fab")) addUI();
  }, 2500);

})();
// Menu positioning fix
(function() {
  var st = document.createElement('style');
  st.textContent = `
    #brv2-ov { position: fixed !important; inset: 0 !important; z-index: 100000 !important; overflow: hidden !important; }
    #brv2-sheet { position: relative !important; max-height: 72vh !important; max-height: 72dvh !important; }
    #brv2-bd { overflow-y: auto !important; -webkit-overflow-scrolling: touch; max-height: calc(72vh - 56px); }
    #brv2-hd { position: sticky !important; top: 0 !important; z-index: 10; }
  `;
  document.head.appendChild(st);
})();
