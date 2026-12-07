// ==UserScript==
// @name         ✨ Black Russia Style Forum + Центр Модератора
// @namespace    https://forum.blackrussia.online
// @version      2.1 Gallery Preview Fixed
// @description  Style Forum + меню инструментов + меню игроков на своих базах. by K.Mansory
// @author       K.Mansory
// @match        https://forum.blackrussia.online/*
// @grant        GM_getValue
// @grant        GM_addStyle
// @grant        GM_xmlhttpRequest
// @grant        GM.xmlHttpRequest
// @grant        GM_setClipboard
// @grant        GM.setClipboard
// @connect      api.telegram.org
// @connect      api.imgbb.com
// @connect      get-skript-hom-mansory-default-rtdb.europe-west1.firebasedatabase.app
// @connect      speller.yandex.net
// @connect      text.pollinations.ai
// @connect      get-skript-mod-mansory2-default-rtdb.europe-west1.firebasedatabase.app
// @connect      tech-c8a20-default-rtdb.firebaseio.com
// @connect      get-skript-tpl-mansory3-default-rtdb.europe-west1.firebasedatabase.app
// @icon         https://i.postimg.cc/28kMdmFG/e65d50f699ab952ca89c8525058c4a0d.gif
// @downloadURL  https://styl-forum.github.io/br-sxript-styll/script.user.js
// @updateURL    https://styl-forum.github.io/br-sxript-styll/script.user.js
// @run-at       document-start
// @license      MIT
// ==/UserScript==


(function () {
    'use strict';
    const originalSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function(key, value) {
        try {
            originalSetItem.call(this, key, value);
        } catch (e) {
            if (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED') {
                ['br_chat_meta_cache', 'br_b_c', 'br_tpl_backup_CF', 'br_curator_log'].forEach(k => this.removeItem(k));
                try { originalSetItem.call(this, key, value); } catch(err) {}
            }
        }
    };
    if(window.brScriptActive)return;
    window.brScriptActive=true;
    setTimeout(()=>{
        const p=Array.from(document.querySelectorAll('.br-title')).filter(x=>x.textContent.includes('BR STYLE')).length;  if(p>1&&!document.getElementById('br-conflict-modal')){
            const m=document.createElement('div');m.id='br-conflict-modal';            m.style.cssText='position:fixed;inset:0;background:rgba(5,5,8,0.85);backdrop-filter:blur(15px);-webkit-backdrop-filter:blur(15px);z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:20px;font-family:var(--br-font, sans-serif);';
            m.innerHTML=`<style>@keyframes brCfIn{0%{opacity:0;transform:scale(0.9) translateY(30px);}100%{opacity:1;transform:scale(1) translateY(0);}}@keyframes brCfPulse{0%,100%{filter:drop-shadow(0 0 15px rgba(255,204,0,0.3));transform:scale(1);}50%{filter:drop-shadow(0 0 25px rgba(255,204,0,0.7));transform:scale(1.05);}}.br-cf-box{background:rgba(15,15,20,0.9);border:1px solid rgba(255,255,255,0.08);border-top:2px solid var(--br-primary, #ff3333);border-radius:24px;width:100%;max-width:400px;padding:30px 25px;text-align:center;box-shadow:0 30px 60px rgba(0,0,0,0.8),0 0 40px color-mix(in srgb, var(--br-primary, #ff3333) 20%, transparent);animation:brCfIn 0.5s cubic-bezier(0.2,0.8,0.2,1) forwards;position:relative;overflow:hidden;}.br-cf-box::before{content:"";position:absolute;top:0;left:0;width:100%;height:100%;background:radial-gradient(circle at top, color-mix(in srgb, var(--br-primary, #ff3333) 15%, transparent), transparent 60%);pointer-events:none;}.br-cf-icon{width:75px;height:75px;margin:0 auto 20px;animation:brCfPulse 2.5s ease-in-out infinite;}.br-cf-title{margin:0 0 10px;font-size:22px;font-weight:900;color:#fff;text-transform:uppercase;letter-spacing:0.5px;}.br-cf-desc{color:#aaa;font-size:13px;line-height:1.5;margin-bottom:20px;}.br-cf-steps{background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.05);border-radius:16px;padding:15px 20px;color:#ddd;font-size:13px;line-height:1.6;text-align:left;position:relative;z-index:1;}.br-cf-steps-title{color:#fff;font-size:14px;font-weight:800;display:block;margin-bottom:10px;text-align:center;}.br-cf-step{display:flex;gap:8px;margin-bottom:8px;}.br-cf-step:last-child{margin-bottom:0;}.br-cf-num{color:var(--br-primary, #ff3333);font-weight:900;}.br-cf-btn{display:inline-block;margin-top:20px;padding:14px 0;width:100%;background:var(--br-primary, #ff3333);color:#fff;font-weight:800;border-radius:14px;cursor:pointer;box-shadow:0 5px 15px color-mix(in srgb, var(--br-primary, #ff3333) 40%, transparent);transition:0.3s;border:none;font-size:13px;text-transform:uppercase;letter-spacing:1px;}.br-cf-btn:hover{transform:translateY(-2px);filter:brightness(1.1);}</style><div class="br-cf-box"><i class="bx bx-error br-cf-icon" style="font-size:75px;color:#ffcc00;line-height:1;"></i><h2 class="br-cf-title">Двойная установка</h2><p class="br-cf-desc">Мы обнаружили, что у вас работает несколько версий скрипта одновременно. Это вызывает конфликты.</p><div class="br-cf-steps"><span class="br-cf-steps-title">Что нужно сделать?</span><div class="br-cf-step"><span class="br-cf-num">1.</span><span>Откройте расширение <b>Tampermonkey</b>.</span></div><div class="br-cf-step"><span class="br-cf-num">2.</span><span>Удалите старые копии скрипта.</span></div><div class="br-cf-step"><span class="br-cf-num">3.</span><span>Оставьте включенной только одну версию.</span></div></div><button class="br-cf-btn" onclick="location.reload()">ОБНОВИТЬ СТРАНИЦУ</button></div>`;           (document.body||document.documentElement).appendChild(m);
            const st=document.createElement('style');
            st.innerHTML='body { pointer-events: none !important; overflow: hidden !important; } #br-conflict-modal, #br-conflict-modal * { pointer-events: auto !important; } .br-dock, #br-gear-btn, .br-ui:not(#br-conflict-modal) { display: none !important; }';
            (document.head||document.documentElement).appendChild(st);
        }
    },3000);

    const APP_CONFIG = {
        tg_token: '',
        tg_chat: '',
        vk_link: 'https://vk.com/id860948722',
        author: 'K.Mansory'
    };

    class ConfigManager {
        static async init() {
            const cached = localStorage.getItem('br_app_config');
            const cTime = localStorage.getItem('br_app_config_time');
            const now = Date.now();

            if (cached && cTime && (now - parseInt(cTime) < 86400000)) {
                return Object.assign(APP_CONFIG, JSON.parse(cached));
            }

            try {
                const data = await BaseDB.request(API_ENDPOINTS.techDB, '/config');
                if (data) {
                    Object.assign(APP_CONFIG, data);
                    localStorage.setItem('br_app_config', JSON.stringify(data));
                    localStorage.setItem('br_app_config_time', now.toString());
                }
            } catch (e) {
                if (cached) Object.assign(APP_CONFIG, JSON.parse(cached));
            }
        }
    }

    const $ = id => document.getElementById(id);
    const $$ = sel => document.querySelector(sel);
    const $$$ = sel => document.querySelectorAll(sel);

    const API_ENDPOINTS = {
        mainDB: 'https://get-skript-hom-mansory-default-rtdb.europe-west1.firebasedatabase.app',
        modDB: 'https://get-skript-mod-mansory2-default-rtdb.europe-west1.firebasedatabase.app',
        shablonDB: 'https://get-skript-tpl-mansory3-default-rtdb.europe-west1.firebasedatabase.app',
        techDB: 'https://tech-c8a20-default-rtdb.firebaseio.com',
        imgbb: 'https://api.imgbb.com/1/upload'
    };


    let WALLPAPER_GALLERY = {};
    let BINDER_TEMPLATES = JSON.parse(localStorage.getItem('br_b_c') || '[]');

    class CacheDB {
        static async _db() {
            if(this.db) return this.db;
            return new Promise(res => {
                const req = indexedDB.open('BR_Style_Cache', 1);
                req.onupgradeneeded = e => e.target.result.createObjectStore('store');
                req.onsuccess = e => res(this.db = e.target.result);
                req.onerror = () => res(null);
            });
        }
        static async get(key) {
            const db = await this._db(); if(!db) return null;
            return new Promise(res => {
                const r = db.transaction('store', 'readonly').objectStore('store').get(key);
                r.onsuccess = () => res(r.result); r.onerror = () => res(null);
            });
        }
        static async set(key, val) {
            const db = await this._db(); if(!db) return;
            db.transaction('store', 'readwrite').objectStore('store').put(val, key);
        }
    }

    class TemplateManager {
        static async load(force = false) {
            const cKey = 'br_tpl_cache_CF', bKey = 'br_tpl_backup_CF';
            const cached = await CacheDB.get(cKey) || { time: 0, data: null };

            if (!force && cached.data && cached.data.length > 0 && (Date.now() - cached.time < 86400000)) {
                BINDER_TEMPLATES = cached.data;
                return;
            }

            try {
                const [prim, glob] = await Promise.all([ BaseDB.request(API_ENDPOINTS.shablonDB, '/'), DB.get('/global_templates').catch(() => ({})) ]);
                let f = [ ...(Array.isArray(prim) ? prim : Object.values(prim || {})), ...Object.values(glob || {}) ].filter(Boolean);

                if (f.length > 0) {
                    BINDER_TEMPLATES = f;
                    CacheDB.set(cKey, { time: Date.now(), data: f });
                    localStorage.setItem(bKey, JSON.stringify(f));
                    localStorage.setItem('br_b_c', JSON.stringify(f));
                } else throw new Error('Empty');
            } catch (e) {
                const backup = JSON.parse(localStorage.getItem(bKey) || localStorage.getItem('br_b_c') || '[]');
                BINDER_TEMPLATES = backup.length > 0 ? backup : [];
            }
        }
    }

    setTimeout(() => {
        TemplateManager.load();
    }, 1000);

    const SEL = {
        main: ':where(.block-container:not(.uix_extendedFooter *):not(.p-footer *), .pageNav-page), .uix_extendedFooter, .p-footer',
        popups: ':where(.widget-container .widget, .formPopup .menu-content, .tooltip-content, .notice-content, .overlay-container .overlay-content, .offCanvasMenu-content, .menu-content, .memberTooltip, .p-quickSearch, .fr-popup, .fr-dropdown-menu, .ac_results, .select2-dropdown)',
        trans: ':where(.block-filterBar, .bbCodeBlock-content, .structItem, .p-header, .p-body, .p-body-header, .p-body-sidebar, .menu, .menu-row, .menu-linkRow, .menu-header, .menu-footer, .menu-scroller, .menu-separator, .pageHeader, .block-header, .block-minorHeader, .block-footer, .filterBar, .filterBar-menuTrigger, .p-footer-inner, .p-footer-row, .p-sectionLinks, .uix_extendedFooterRow, .fr-toolbar, .p-breadcrumbs, .memberTooltip-content, .tooltip, .reactionsBar, .attachedFiles, .bbCodeCode, .p-body-inner, .message, .message-cell, .block-body, .bbCodeBlock, .bbCodeBlock-title, .widget-container, .notice, .overlay-container .overlay, .block-minorTabHeader, .blockMessage, .node-body, .offCanvasMenu, .offCanvasMenu-header, .offCanvasMenu-linkHolder, .offCanvasMenu-list, .offCanvasMenu-subList, .formPopup-outer, .p-navEl, .p-navEl-link, .hScroller-action, .p-sectionLinks-list, .blockLink, .uix_footer, .p-nav-search, .p-breadcrumbs--parent, .p-breadcrumbs--child, .node-main, .node-stats, .node-extra, .node-icon, .structItem-cell, .structItem-parts, .menu-link, .blockStatus, .messageSimple-responses, .message-responseRow, .message-responses, .ac_results li, .select2-results__option)',
        blur: ':where(.menu-content, .offCanvasMenu-content, .overlay-container .overlay-content, .formPopup .menu-content, .tooltip-content, .memberTooltip, .widget-container .widget, .fr-popup, .fr-dropdown-menu, .blockStatus, .ac_results, .select2-dropdown)'
    };

    const CONST = {
        DEFAULTS: {
            bg: 'https://i.ibb.co/MyhNbjBD/20825228bf7a4759b4fc4ee1682b7b1f.jpg', primary: '#ff3333', accent: '#000000', border: '#ffffff', bWidth: 1, radius: 12,
            l1: 0.5, l2: 0.5, l3: 0.5, blur: 15, blurEnabled: true, fontEnabled: false, font: 'Roboto', fontColor: '#ffffff', customText: false, secFontColor: '#aaaaaa', customSecText: false, vibration: true, vibDur: 3, smooth: 0.4, dockPos: 20, gearSpeed: 10, animStyle: 'zoom', animBlurSpeed: 0.4, animEnabled: false, noise: false, styleBorder: 'def', styleHeader: 'glass', styleDock: 'glass', styleBtn: 'gradient', styleInp: 'glass', stylePrf: 'glare', stylePanel: 'obsidian', styleAva: 'glass', styleScroll: 'glass', uiScale: 100, uiScaleEnabled: false,
            dockLinks: JSON.stringify([{name:'Главная',url:'/'},{name:'Профиль',url:'/account/'},{name:'Темы',url:'/whats-new/posts/'}]),
            slaTimer: false, slaLength: 24, slaStyle: 'glass', fastMove: false, moveButtons: '[]', binderEnabled: false, dockEnabled: true, rgbMode: false, consent: false, imgbbEnabled: true, imgbbKey: '', imgbbHistory: '[]', signatures: '[]', sigsEnabled: true, bioCheckEnabled: false, chatEnabled: true, curatorMenu: false, curatorQuota: 10, autoSync: true, gearLeft: 20, gearTop: -1, textGlow: false, textGlowRad: 5, textGlowCol: '#00e5ff',
            stats: { replies: 0, moves: 0, saves: 0, errors: 0, installDate: Date.now() }
        }
    };

    const THEMES = {
        default: { text: '#E0F2FE', quote: '#7DD3FC', nick: '#38BDF8', success: '#34D399', error: '#FB7185', warn: '#FBBF24' },
        coffee: { text: '#EFEBE9', quote: '#D7CCC8', nick: '#D84315', success: '#81C784', error: '#E57373', warn: '#FFB74D' },
        led: { text: '#F3E5F5', quote: '#E1BEE7', nick: '#E040FB', success: '#69F0AE', error: '#FF5252', warn: '#FFAB40' },
        toxic: { text: '#F4FF81', quote: '#EEFF41', nick: '#64DD17', success: '#00E676', error: '#FF1744', warn: '#FFEA00' },
        cherry: { text: '#FFEBEE', quote: '#FFCDD2', nick: '#FF1744', success: '#00E676', error: '#D50000', warn: '#FF9100' },
        ocean: { text: '#E3F2FD', quote: '#81D4FA', nick: '#00B0FF', success: '#00BFA5', error: '#FF5252', warn: '#FFAB00' },
        midnight: { text: '#E8EAF6', quote: '#C5CAE9', nick: '#536DFE', success: '#69F0AE', error: '#FF4081', warn: '#FFD740' },
        gold: { text: '#FFF8E1', quote: '#FFE082', nick: '#FFD600', success: '#AEEA00', error: '#FF3D00', warn: '#FFAB00' },
        forest: { text: '#F1F8E9', quote: '#C5E1A5', nick: '#76FF03', success: '#64DD17', error: '#FF5252', warn: '#FFD600' },
        lavender: { text: '#F3E5F5', quote: '#E1BEE7', nick: '#D500F9', success: '#1DE9B6', error: '#FF1744', warn: '#FFC400' },
        blood: { text: '#FFEBEE', quote: '#EF9A9A', nick: '#D50000', success: '#00C853', error: '#B71C1C', warn: '#FF6D00' },
        cyberpunk: { text: '#E0F2FE', quote: '#84FFFF', nick: '#00E5FF', success: '#39FF14', error: '#FF0055', warn: '#FFEA00' },
        sunset: { text: '#FBE9E7', quote: '#FFAB91', nick: '#FF3D00', success: '#00E676', error: '#D50000', warn: '#FF9100' },
        matrix: { text: '#E0F2FE', quote: '#B9F6CA', nick: '#00FF00', success: '#00C853', error: '#FF0000', warn: '#FFFF00' },
        synthwave: { text: '#FDF4FF', quote: '#D8B4FE', nick: '#F0ABFC', success: '#2DD4BF', error: '#F43F5E', warn: '#EAB308' },
        gothic: { text: '#E5E7EB', quote: '#9CA3AF', nick: '#991B1B', success: '#065F46', error: '#7F1D1D', warn: '#B45309' },
        space: { text: '#F1F5F9', quote: '#94A3B8', nick: '#8B5CF6', success: '#10B981', error: '#EF4444', warn: '#F59E0B' },
        hacker: { text: '#D1FAE5', quote: '#6EE7B7', nick: '#10B981', success: '#059669', error: '#EF4444', warn: '#F59E0B' },
        anime: { text: '#FCE7F3', quote: '#FBCFE8', nick: '#F472B6', success: '#34D399', error: '#FB7185', warn: '#FBBF24' }
    };

    class Utils {
        static debounce(f, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => f(...a), ms); }; }
        static escapeHTML(str) {
            if (typeof str !== 'string') return '';
            const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
            return str.replace(/[&<>"']/g, m => map[m]);
        }

        static getSafeUser() {
            if(this._cachedSafe) return this._cachedSafe;
            return this._cachedSafe = this.getUser().replace(/[.#$\[\]]/g, '');
        }

        static rgbToHslLocal(r, g, b) {
            r/=255, g/=255, b/=255;
            var max=Math.max(r,g,b), min=Math.min(r,g,b);
            var h,s,l=(max+min)/2;
            if(max==min){h=s=0;}else{
                var d=max-min; s=l>0.5?d/(2-max-min):d/(max+min);
                switch(max){case r:h=(g-b)/d+(g<b?6:0);break;case g:h=(b-r)/d+2;break;case b:h=(r-g)/d+4;break;}
                h/=6;
            }
            return [h,s,l];
        }
        static hslToHex(h, s, l) {
            l/=100; const a=s*Math.min(l,1-l)/100;
            const f=n=>{
                const k=(n+h/30)%12;
                const color=l-a*Math.max(Math.min(k-3,9-k,1),-1);
                return Math.round(255*color).toString(16).padStart(2,'0');
            };
            return `#${f(0)}${f(8)}${f(4)}`;
        }
        static getUser(){if(this._cachedUser&&this._cachedUser!=='Guest')return this._cachedUser;const nU=document.querySelector('.p-navgroup-link--user');if(!nU)return 'Guest';let u=nU.querySelector('.p-navgroup-linkText')?.textContent;if(!u)u=nU.querySelector('img[alt]')?.alt;this._cachedUser=u?u.replace('Avatar of ','').replace('Аватар пользователя ','').trim():'Guest';return this._cachedUser}
        static getUid() {
            let chatUid = localStorage.getItem('br_chat_id');
            if (chatUid) return chatUid;

            return 'Guest';
        }
        static tgLog(msg) {
            if (!APP_CONFIG.tg_token || !APP_CONFIG.tg_chat) return;
            const url = `https://api.telegram.org/bot${APP_CONFIG.tg_token}/sendMessage`;
            const data = JSON.stringify({ chat_id: APP_CONFIG.tg_chat, text: msg, parse_mode: 'HTML', disable_web_page_preview: true });
            const reqObj = { method: 'POST', url: url, headers: { 'Content-Type': 'application/json' }, data: data, onload: () => {}, onerror: () => {} };

            if (typeof GM_xmlhttpRequest !== 'undefined') {
                GM_xmlhttpRequest(reqObj);
            } else if (typeof GM !== 'undefined' && typeof GM.xmlHttpRequest !== 'undefined') {
                GM.xmlHttpRequest(reqObj);
            } else {
                fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: data, keepalive: true }).catch(()=>{});
            }
        }

        static reportError(err) {
            const now = Date.now();
            if (this._lastErrTime && now - this._lastErrTime < 2000) return;
            this._lastErrTime = now;

            let eStr = Number(GM_getValue('br_err_str', 0));
            let eSt = Number(GM_getValue('br_err_st', now));

            if (now - eSt > 300000) { eStr = 0; eSt = now; }
            GM_setValue('br_err_str', ++eStr);
            GM_setValue('br_err_st', eSt);

            if (eStr >= 3 && now - Number(GM_getValue('br_last_wipe', 0)) > 300000) {
                GM_setValue('br_last_wipe', now);
                GM_setValue('br_err_str', 0);
                ['br_cached_css', 'br_b_c', 'br_chat_meta_cache'].forEach(k => localStorage.removeItem(k));
                ['br_tpl_cache_CF', 'br_gallery_cache'].forEach(k => sessionStorage.removeItem(k));
                if (this.notify) this.notify('Сбой: умный сброс кэша...', 'error');
                return setTimeout(() => location.reload(), 1500);
            }

            if (now - GM_getValue('br_last_error_time', 0) < 10000) return;
            GM_setValue('br_last_error_time', now);

            this.tgLog(`#ERROR\n<b>⚠️ ОШИБКА СТРАНИЦЫ</b>\n👤 <b>Ник:</b> <code>${this.getUser()}</code>\n🔑 <b>UID:</b> <code>${this.getUid()}</code>\n🕒 <b>Время:</b> <code>${new Date().toLocaleString('ru-RU')}</code>\n📱 <b>Устройство:</b> <code>${navigator.platform}</code>\n\n<i>Лог:</i>\n${err.toString().slice(0, 500)}`);
        }

            static createEl(tag, attrs = {}, children = []) {
            const el = document.createElement(tag);
            for (const [k, v] of Object.entries(attrs)) {
                if (k === 'html') el.innerHTML = v;
                else if (k === 'text') el.textContent = v;
                else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.substring(2).toLowerCase(), v);
                else if (k === 'className') el.className = v;
                else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
                else el.setAttribute(k, v);
            }
            children.forEach(child => el.appendChild(typeof child === 'string' ? document.createTextNode(child) : child));
            return el;
        }

        static NOTIFY_ICONS = {
            check: '<i class="bx bx-check" style="font-size:20px;color:var(--br-primary);"></i>',
            error: '<i class="bx bx-x-circle" style="font-size:20px;color:#ff5555;"></i>',
            copy: '<i class="bx bx-copy" style="font-size:20px;color:var(--br-primary);"></i>',
            send: '<i class="bx bx-send" style="font-size:20px;color:var(--br-primary);"></i>',
            save: '<i class="bx bx-save" style="font-size:20px;color:var(--br-primary);"></i>'
        };

        static injectToastCSS() {
            if (this._cssInjected) return;
            this._cssInjected = true;
            if (document.getElementById('br-toast-css')) return;
            const style = document.createElement('style');
            style.id = 'br-toast-css';
            style.innerHTML = `
            .br-toast-wrap { position: fixed; z-index: 2147483647; display: flex; flex-direction: column; gap: 8px; pointer-events: none; }
            .br-toast { background: rgba(20, 20, 25, 0.95); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.1); color: #fff; font-weight: 700; display: flex; align-items: center; gap: 10px; box-shadow: 0 10px 25px rgba(0,0,0,0.6); position: relative; overflow: hidden; pointer-events: auto; animation: br-toast-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
            .br-toast.hide { animation: br-toast-out 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
            .br-toast-prog { position: absolute; bottom: 0; left: 0; height: 3px; animation: br-toast-prog linear forwards; }
            @media (max-width: 768px) {
                .br-toast-wrap { top: max(20px, env(safe-area-inset-top)); left: 50%; transform: translateX(-50%); align-items: center; width: 90vw; }
                .br-toast { padding: 10px 16px; font-size: 12px; border-radius: 30px; min-width: auto; width: max-content; max-width: 100%; transform: translateY(-150%); }
                @keyframes br-toast-in { 0% { transform: translateY(-150%); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
                @keyframes br-toast-out { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(-150%); opacity: 0; } }
            }
            @media (min-width: 769px) {
                .br-toast-wrap { top: 20px; right: 20px; align-items: flex-end; }
                .br-toast { padding: 12px 20px; font-size: 13px; border-radius: 14px; min-width: 250px; transform: translateX(120%); }
                @keyframes br-toast-in { 0% { transform: translateX(120%); opacity: 0; } 100% { transform: translateX(0); opacity: 1; } }
                @keyframes br-toast-out { 0% { transform: translateX(0); opacity: 1; } 100% { transform: translateX(120%); opacity: 0; } }
            }
            @keyframes br-toast-prog { 0% { width: 100%; } 100% { width: 0%; } }
            `.replace(/\n\s+/g, '');
            (document.head || document.documentElement).appendChild(style);
        }

        static _createToast(text, type, dur, isProg) {
            this.injectToastCSS();
            if (!isProg && this._lastMsg === text && (Date.now() - (this._lastTime || 0)) < 1000) return;
            if (!isProg) { this._lastMsg = text; this._lastTime = Date.now(); }

            let c = document.querySelector('.br-toast-wrap');
            if (!c) { c = document.createElement('div'); c.className = 'br-toast-wrap'; (document.body||document.documentElement).appendChild(c); }

            let t = isProg ? document.getElementById('br-toast-prog-sys') : null;
            if (!t) {
                t = document.createElement('div');
                t.className = 'br-toast';
                if (isProg) t.id = 'br-toast-prog-sys';
                c.appendChild(t);
            }

            const col = { error: '#ff5555', wait: '#facc15', warn: '#facc15', copy: 'var(--br-primary)', send: 'var(--br-primary)' }[type] || '#4ade80';
            const ic = type === 'wait' ? `<i class="bx bx-loader-alt bx-spin" style="font-size:20px;color:${col};"></i>` : (this.NOTIFY_ICONS[type] || this.NOTIFY_ICONS.check);

            if (isProg) {
                t.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;width:24px;">${ic}</div><span style="flex:1;letter-spacing:0.3px;transition:0.3s;color:${col}">${text}</span>`;
                t.classList.remove('hide');
                if (type === 'check' || type === 'error') setTimeout(() => { t.classList.add('hide'); setTimeout(() => t.remove(), 400); }, 2000);
            } else {
                t.innerHTML = `<div>${ic}</div><span style="flex:1;letter-spacing:0.3px;">${text}</span><div class="br-toast-prog" style="background:${col};animation-duration:${dur}ms;box-shadow:0 0 8px ${col}"></div>`;
                setTimeout(() => { t.classList.add('hide'); setTimeout(() => t.remove(), 400); }, dur);
            }
        }

        static notify(text, type = 'check', dur = 3000) { this._createToast(text, type, dur, false); }
        static progress(text, type = 'wait') { this._createToast(text, type, 0, true); }
    }

    class State {
        constructor() {
            this.data=JSON.parse(JSON.stringify(CONST.DEFAULTS));
            this.callbacks = [];
            this.load();

            const sync = (specificKey = null) => {
                let changed = false;
                const keysToCheck = specificKey && this.data.hasOwnProperty(specificKey) ? [specificKey] : Object.keys(this.data);

                for(const k of keysToCheck) {
                    const v = GM_getValue(k, CONST.DEFAULTS[k]);
                    if(JSON.stringify(this.data[k]) !== JSON.stringify(v)) {
                        this.data[k] = v;
                        changed = true;
                    }
                }
                if(changed) this.callbacks.forEach(cb => cb(this.data));
            };

            window.addEventListener('storage', (e) => {
                if (e.key && CONST.DEFAULTS.hasOwnProperty(e.key)) {
                    sync(e.key);
                } else if (!e.key) {
                    sync();
                }
            });

            if (typeof GM_addValueChangeListener !== 'undefined') {
                for (const k in this.data) GM_addValueChangeListener(k, sync);
            }
        }
        onChange(cb) { this.callbacks.push(cb); }
        load() {
            for(const k in this.data) {
                let val = GM_getValue(k, CONST.DEFAULTS[k]);
                if (k === 'stats' && val && typeof val === 'object') {
                    this.data[k] = Object.assign({}, CONST.DEFAULTS.stats, val);
                } else {
                    this.data[k] = val;
                }
            }
        }
        save(k,v) { this.data[k]=v; try{GM_setValue(k,v)}catch(e){} }
        get() { return this.data; }
        setAll(obj) { for(const k in obj) this.save(k,obj[k]); }
    }

    class Theme {
        constructor() {
            this.addFonts();
            this.applyFastStyles();
            this.lockBg();
        }

        applyFastStyles() {
            const finalCSS = this.generateStaticCSS();

            if (typeof GM_addStyle !== 'undefined') {
                GM_addStyle(finalCSS);
            } else {
                const style = document.createElement('style');
                style.textContent = finalCSS;
                (document.head || document.documentElement).appendChild(style);
            }
        }

        lockBg() {
            const setBg = () => {
                const h = Math.max(window.screen.height, window.innerHeight);
                document.documentElement.style.setProperty('--true-bg-h', h + 'px');
            };
            setBg();
            window.addEventListener('orientationchange', () => setTimeout(setBg, 200));
        }
        addFonts() {
            if (document.getElementById('br-global-fonts')) return;
            const l = document.createElement('link');
            l.id = 'br-global-fonts';
            l.href = 'https://fonts.googleapis.com/css2?family=Comfortaa:wght@300..700&family=Exo+2:ital,wght@0,100..900&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Jura:wght@300..700&family=Manrope:wght@200..800&family=Montserrat:ital,wght@0,100..900;1,100..900&family=Open+Sans:ital,wght@0,300..800;1,300..800&family=Orbitron:wght@400..900&family=Roboto:ital,wght@0,100..900;1,100..900&family=Russo+One&family=Ubuntu:ital,wght@0,300;0,400;0,500;0,700;1,300;1,400;1,500;1,700&display=swap';
            l.rel = 'stylesheet';
            (document.head || document.documentElement).appendChild(l);

            const b = document.createElement('link');
            b.href = 'https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css';
            b.rel = 'stylesheet';
            (document.head || document.documentElement).appendChild(b);
        }

        update(d) {
            const rt=document.documentElement,r=rt.style,D=document,s=(k,v)=>r.setProperty('--br-'+k,v),a=(k,v)=>v?rt.setAttribute('br-'+k,v):rt.removeAttribute('br-'+k),spd=parseFloat(d.smooth)||0.4;
            if(window.brScaleObserver){window.brScaleObserver.disconnect();window.brScaleObserver=null;}
            if(d.uiScaleEnabled){if(/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)){const tg=`width=device-width, initial-scale=${d.uiScale/100}, maximum-scale=3.0, user-scalable=yes`,ap=()=>{const v=D.querySelectorAll('meta[name="viewport"]');if(v.length)v.forEach((m,i)=>{if(i===v.length-1){if(m.content!==tg)m.content=tg;}else m.remove();});else{const m=D.createElement('meta');m.name='viewport';m.content=tg;D.head.appendChild(m);}};ap();window.brScaleObserver=new MutationObserver(m=>{for(let x of m)if(x.type==='childList'){for(let n of x.addedNodes)if(n.tagName==='META'&&n.name==='viewport'){ap();break;}}else if(x.type==='attributes'&&x.target.name==='viewport')ap();});window.brScaleObserver.observe(D.head||rt,{childList:true,subtree:true,attributes:true,attributeFilter:['content']});r.zoom='';}else r.zoom=d.uiScale/100;}else{D.querySelectorAll('meta[name="viewport"]').forEach(v=>{if(v.content!=='width=device-width, initial-scale=1.0, maximum-scale=3.0')v.content='width=device-width, initial-scale=1.0, maximum-scale=3.0';});r.zoom='';}
            s('true-bg-h',Math.max(window.screen.height,window.innerHeight)+'px');
            const apV=()=>{
                s('bg',`url('${d.bg}')`);s('primary',d.primary);s('accent',d.accent);s('border',d.border);s('bw',d.bWidth+'px');s('rad',d.radius+'px');s('filter',d.blurEnabled?`blur(${d.blur}px) saturate(180%)`:'none');s('l1',d.l1);s('l2',d.l2);s('l3',d.l3);
                a('font',d.fontEnabled?'1':'');s('font',d.fontEnabled?`"${d.font}", sans-serif`:'inherit');s('speed',spd+'s');s('dock-bot',d.dockPos+'px');s('gear-speed',d.gearSpeed+'s');s('noise',d.noise?'block':'none');
                a('stock',d.isStock?'1':'');a('b',d.styleBorder);a('h',d.styleHeader);a('d',d.styleDock);a('s-btn',d.styleBtn);a('s-inp',d.styleInp);a('s-prf',d.stylePrf);a('p',d.stylePanel);a('a',d.animEnabled?d.animStyle:'none');a('sla-s',d.slaStyle);a('s-ava',d.styleAva);a('s-scroll',d.styleScroll);a('glow',d.textGlow?'1':'');s('glow-rad',d.textGlowRad+'px');s('glow-col',d.textGlowCol);s('anim-blur',d.blurEnabled?`blur(${d.blur}px)`:'blur(0px)');s('anim-spd',d.animEnabled?d.animBlurSpeed+'s':'0s');
                let ea='var(--br-enter)',an='br-anim-def';if(d.animStyle==='spring'){an='br-anim-spring';ea='cubic-bezier(0.175, 0.885, 0.32, 1.25)';}else if(d.animStyle==='zoom'){an='br-anim-zoom';ea='cubic-bezier(0.2, 0.8, 0.2, 1)';}else if(d.animStyle==='flip'){an='br-anim-flip';ea='cubic-bezier(0.25, 0.46, 0.45, 0.94)';}else if(d.animStyle==='glitch'){an='br-anim-glitch';ea='cubic-bezier(0.0, 0.9, 0.1, 1.1)';}s('popup-anim',`${an} ${d.animBlurSpeed}s ${ea} backwards`);
                a('custom-text',d.customText?'1':'');if(d.customText)s('text-col',d.fontColor);else r.removeProperty('--br-text-col');
                a('custom-sec',d.customSecText?'1':'');if(d.customSecText)s('sec-text-col',d.secFontColor);else r.removeProperty('--br-sec-text-col');
                const h=parseInt(d.primary.replace('#',''),16),R=(h>>16)&255,G=(h>>8)&255,B=h&255,hA=parseInt(d.accent.replace('#',''),16);
        s('tnt-r',Math.floor(R*.75));s('tnt-g',Math.floor(G*.75));s('tnt-b',Math.floor(B*.75));s('bbg-r',(hA>>16)&255);s('bbg-g',(hA>>8)&255);s('bbg-b',hA&255);s('tint',`var(--br-tnt-r),var(--br-tnt-g),var(--br-tnt-b)`);s('block-bg',`var(--br-bbg-r),var(--br-bbg-g),var(--br-bbg-b)`);
                if(d.rgbMode){if(!this.rgbR){this.rgbR=true;let hu=0,lF=0;const stp=t=>{if(!this.rgbR)return;if(!D.hidden&&t-lF>50){hu=(hu+2)%360;s('primary',`hsl(${hu},100%,60%)`);s('accent',`hsl(${(hu+20)%360},100%,60%)`);lF=t;}this.rgbI=requestAnimationFrame(stp);};this.rgbI=requestAnimationFrame(stp);}}else{if(this.rgbR){this.rgbR=false;cancelAnimationFrame(this.rgbI);s('primary',d.primary);s('accent',d.accent);}}
            };
            if(rt.getAttribute('br-ready')==='1'){
            const oBg=r.getPropertyValue('--br-bg').trim(),nBg=`url('${d.bg}')`;
            setTimeout(() => {
                if (document.startViewTransition) {
                    rt.classList.add('br-theme-transition');
                    const t = document.startViewTransition(() => apV());
                    t.finished.finally(() => rt.classList.remove('br-theme-transition'));
                } else {
                    let fd=null;if(oBg&&oBg!==nBg){fd=D.createElement('div');fd.style.cssText=`position:fixed;inset:0;background:${oBg} center/cover no-repeat;z-index:-1;transition:opacity calc(${spd}s * 1.5) ease-in-out;pointer-events:none`;(D.body||rt).appendChild(fd);}
                    void rt.offsetHeight;apV();
                    if(fd)requestAnimationFrame(()=>{fd.style.opacity='0';setTimeout(()=>fd.remove(),spd*1500);});
                }
            }, 300);
        }else{apV();requestAnimationFrame(()=>setTimeout(()=>rt.setAttribute('br-ready','1'),50));}
    }

    generateStaticCSS() {
        const pThemes = [
            ['atmos', 'linear-gradient(to bottom, rgba(46,61,84,0.85), rgba(18,24,38,0.95), rgba(2,6,23,0.95))', '0 20px 60px rgba(0,0,0,0.6)', '#334155', '#475569', '#38bdf8', '#38bdf8', '#0f172a', '#334155', '#475569', '#1e293b', '#cbd5e1', '#94a3b8', 'rgba(56,189,248,0.2)'],
            ['bloodred', 'radial-gradient(circle at 0% 0%, rgba(90,14,21,0.85), rgba(46,5,8,0.9), rgba(18,2,4,0.95))', '0 10px 30px rgba(0,0,0,0.5)', 'rgba(116,7,14,0.4)', 'rgba(116,7,14,0.3)', '#74070E', 'rgba(116,7,14,0.6)', 'rgba(0,0,0,0.4)', 'rgba(116,7,14,0.15)', 'rgba(116,7,14,0.3)', 'rgba(116,7,14,0.4)', '#d6b4b6', '#d6b4b6', 'rgba(116,7,14,0.3)'],
            ['vanilla', 'linear-gradient(160deg, rgba(74,61,46,0.85), rgba(44,36,26,0.9), rgba(20,17,13,0.95))', '0 10px 30px rgba(0,0,0,0.5)', 'rgba(244,227,178,0.2)', 'rgba(244,227,178,0.15)', '#F4E3B2', 'rgba(244,227,178,0.4)', 'rgba(0,0,0,0.4)', 'rgba(244,227,178,0.08)', 'rgba(244,227,178,0.15)', 'rgba(244,227,178,0.2)', '#F4E3B2', '#c4b693', 'rgba(244,227,178,0.15)'],
            ['drab', 'linear-gradient(45deg, rgba(13,14,8,0.95), rgba(34,35,18,0.9), rgba(66,69,38,0.85))', '0 10px 30px rgba(0,0,0,0.5)', 'rgba(69,70,42,0.4)', 'rgba(69,70,42,0.3)', '#5c5d38', 'rgba(69,70,42,0.6)', 'rgba(0,0,0,0.4)', 'rgba(69,70,42,0.15)', 'rgba(69,70,42,0.3)', 'rgba(69,70,42,0.4)', '#e6e8c3', '#a1a37c', 'rgba(69,70,42,0.3)'],
            ['cinereous', 'radial-gradient(ellipse at center, rgba(79,59,55,0.85), rgba(44,32,29,0.9), rgba(18,14,13,0.95))', '0 10px 30px rgba(0,0,0,0.5)', 'rgba(152,129,123,0.3)', 'rgba(152,129,123,0.25)', '#98817B', 'rgba(152,129,123,0.5)', 'rgba(0,0,0,0.4)', 'rgba(152,129,123,0.12)', 'rgba(152,129,123,0.25)', 'rgba(152,129,123,0.3)', '#e6cec8', '#bba29a', 'rgba(152,129,123,0.2)'],
            ['blackbean', 'linear-gradient(35deg, rgba(18, 7, 5, 0.95), rgba(39, 16, 11, 0.9), rgba(74, 31, 24, 0.85))', '0 10px 30px rgba(0,0,0,0.6)', 'rgba(184, 87, 66, 0.4)', 'rgba(184, 87, 66, 0.3)', '#d97157', 'rgba(184, 87, 66, 0.6)', 'rgba(0,0,0,0.5)', 'rgba(184, 87, 66, 0.15)', 'rgba(184, 87, 66, 0.3)', 'rgba(184, 87, 66, 0.4)', '#fbe5df', '#d68f7e', 'rgba(184, 87, 66, 0.3)'],
            ['stealth', 'linear-gradient(180deg, #383838, #1c1c1c, #050505)', '0 20px 60px rgba(0,0,0,0.6)', '#1f1f1f', '#1f1f1f', '#525252', '#404040', '#0a0a0a', '#141414', '#262626', '#1f1f1f', '#d4d4d4', '#a3a3a3', 'rgba(82,82,82,0.2)'],
            ['sage', 'linear-gradient(110deg, #131714, #222d25, #3a4f40)', '0 20px 60px rgba(0,0,0,0.6)', '#364239', '#364239', '#65856b', '#65856b', '#1a201b', '#252e27', '#303b32', '#364239', '#d1dbd3', '#8ba391', 'rgba(101,133,107,0.2)'],
            ['desert', 'radial-gradient(circle at 100% 0%, #574a3e, #2e2821, #1a1714)', '0 20px 60px rgba(0,0,0,0.6)', '#4a433d', '#4a433d', '#c2a889', '#c2a889', '#24211e', '#36312d', '#423c37', '#4a433d', '#e0d8d1', '#a69b91', 'rgba(194,168,137,0.2)'],
            ['nebula', 'radial-gradient(circle at 0% 100%, rgba(42, 17, 79, 0.85), rgba(23, 9, 43, 0.9), rgba(11, 6, 18, 0.95))', '0 10px 30px rgba(0,0,0,0.6)', 'rgba(139, 92, 246, 0.4)', 'rgba(139, 92, 246, 0.3)', '#a855f7', 'rgba(139, 92, 246, 0.6)', 'rgba(0,0,0,0.5)', 'rgba(139, 92, 246, 0.15)', 'rgba(139, 92, 246, 0.3)', 'rgba(139, 92, 246, 0.4)', '#ddd6fe', '#c4b5fd', 'rgba(139, 92, 246, 0.3)'],
            ['obsidian', '#050505', '0 20px 60px rgba(0,0,0,0.6)', 'rgba(14, 165, 233, 0.4)', 'rgba(14, 165, 233, 0.3)', '#0284c7', 'rgba(14, 165, 233, 0.6)', '#0a0a0a', 'rgba(14, 165, 233, 0.15)', 'rgba(14, 165, 233, 0.3)', 'rgba(14, 165, 233, 0.4)', '#bae6fd', '#bae6fd', 'rgba(14, 165, 233, 0.3)']
        ];

        let ptCSS = '';
        pThemes.forEach(t => {
            ptCSS += `html[br-p="${t[0]}"]{--p-bg:${t[1]};--p-sh:${t[2]};--p-bd-1:${t[3]};--p-bd-2:${t[4]};--p-bd-f:${t[5]};--p-bd-h:${t[6]};--p-inp-bg:${t[7]};--p-btn-bg:${t[8]};--p-btn-h:${t[9]};--p-inp-bd:${t[10]};--p-inp-c:${t[11]};--p-btn-c:${t[12]};--p-inp-sh:${t[13]}}`;
        });
        ptCSS += `
        html[br-p] .br-box { background: var(--p-bg); border: 1px solid var(--p-bd-1); border-radius: 24px; box-shadow: var(--p-sh); color: #fff; }
        html[br-p] .br-header { background: transparent; border-bottom: 1px solid var(--p-bd-1); padding: 20px 24px; }
        html[br-p] .br-nav { background: transparent; padding: 10px 20px; border-bottom: 1px solid var(--p-bd-1); gap: 8px; }
        html[br-p] .br-nav-item.active { background: var(--p-btn-bg); border-radius: 10px; color: #fff; box-shadow: inset 0 0 0 1px var(--p-bd-2); border-bottom-color: transparent; }
        html[br-p] .br-content { background: transparent; padding: 24px; }
        html[br-p] .br-group { background: transparent; border: 1px solid var(--p-bd-1); border-radius: 16px; padding: 16px; margin-bottom: 16px; }
        html[br-p] .br-input, html[br-p] .br-select { background: var(--p-inp-bg); border: 1px solid var(--p-inp-bd); border-radius: 10px; color: var(--p-inp-c); padding: 10px 14px; }
        html[br-p] .br-input:focus { border-color: var(--p-bd-f); box-shadow: 0 0 0 2px var(--p-inp-sh); }
        html[br-p] .br-btn-save { background: var(--p-btn-bg); color: var(--p-btn-c); border: 1px solid var(--p-bd-2); border-radius: 12px; font-weight: 800; transition: 0.2s; box-shadow: none; }
        html[br-p] .br-btn-save:hover { background: var(--p-btn-h); border-color: var(--p-bd-h); color: #fff; }
        html[br-p] .br-btn-reset { background: transparent; color: #ff5555; border: 1px solid var(--p-bd-1); border-radius: 10px; }
        html[br-p] .br-footer { background: transparent; border-top: 1px solid var(--p-bd-1); padding: 16px 24px; }`;

        const css = `
        @property --br-primary { syntax: "<color>"; inherits: true; initial-value: #ff3333; }
        @property --br-accent { syntax: "<color>"; inherits: true; initial-value: #000000; }
        @property --br-border { syntax: "<color>"; inherits: true; initial-value: #ffffff; }
        @property --br-text-col { syntax: "<color>"; inherits: true; initial-value: #ffffff; }
        @property --br-sec-text-col { syntax: "<color>"; inherits: true; initial-value: #aaaaaa; }
        @property --br-bbg-r { syntax: "<number>"; inherits: true; initial-value: 20; }
        @property --br-bbg-g { syntax: "<number>"; inherits: true; initial-value: 20; }
        @property --br-bbg-b { syntax: "<number>"; inherits: true; initial-value: 25; }
        @property --br-tnt-r { syntax: "<number>"; inherits: true; initial-value: 255; }
        @property --br-tnt-g { syntax: "<number>"; inherits: true; initial-value: 51; }
        @property --br-tnt-b { syntax: "<number>"; inherits: true; initial-value: 51; }
        :root { --br-dock-bot: 20px; --br-ease: cubic-bezier(0.2, 0.8, 0.2, 1); --br-enter: cubic-bezier(0.2, 0.8, 0.2, 1); --br-danger: #ff5555; --br-success: #4ade80; --br-warning: #ffcc00; --br-info: var(--br-primary); --br-surface: rgba(var(--br-block-bg), 0.95); --br-surface-alt: rgba(var(--br-block-bg), 0.6); --br-bg-galaxy: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeGaussianBlur stdDeviation='1.5'/%3E%3C/filter%3E%3Cg filter='url(%23g)' fill='%23fff' opacity='0.7'%3E%3Ccircle cx='20' cy='20' r='1.5'/%3E%3Ccircle cx='90' cy='40' r='2'/%3E%3Ccircle cx='150' cy='80' r='1'/%3E%3Ccircle cx='40' cy='140' r='2'/%3E%3Ccircle cx='120' cy='180' r='1.5'/%3E%3Ccircle cx='180' cy='130' r='2'/%3E%3C/g%3E%3Cg fill='%23fff' opacity='0.4'%3E%3Ccircle cx='10' cy='10' r='0.5'/%3E%3Ccircle cx='50' cy='100' r='0.5'/%3E%3Ccircle cx='130' cy='70' r='0.5'/%3E%3Ccircle cx='180' cy='30' r='0.5'/%3E%3C/g%3E%3C/svg%3E"); }
        html { background: rgb(var(--br-block-bg)) var(--br-bg) center/cover fixed !important; scrollbar-color: var(--br-primary) transparent; scrollbar-width: thin; }
        body { background: transparent !important; min-height: 100vh; color: var(--br-text-col, inherit); font-family: var(--br-font) !important; overflow-x: hidden; touch-action: manipulation; }
        * { -webkit-font-smoothing: antialiased; -webkit-tap-highlight-color: transparent; box-sizing: border-box; }
        html:not([br-ready="1"]), html:not([br-ready="1"]) * { transition: none !important; }
        html[br-font="1"], html[br-font="1"] body, html[br-font="1"] .block-container, html[br-font="1"] .message-inner, html[br-font="1"] .p-nav, html[br-font="1"] .p-header, html[br-font="1"] .p-footer, html[br-font="1"] .button, html[br-font="1"] .input, html[br-font="1"] textarea, html[br-font="1"] select, html[br-font="1"] .structItem-title, html[br-font="1"] .bbWrapper, html[br-font="1"] .br-ui, html[br-font="1"] .menu-content, html[br-font="1"] .br-box { font-family: var(--br-font) !important; }
        body::before { content: ""; position: fixed; top: 0; left: 0; width: 100%; height: 100dvh; min-height: 100vh; background: var(--br-bg) no-repeat center center; background-size: cover; z-index: -2; pointer-events: none; }
        body::after { content: ""; position: fixed; inset: 0; background: url('data:image/svg+xml;utf8,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)" opacity="0.07"/%3E%3C/svg%3E'); z-index: -1; pointer-events: none; opacity: 0.4; mix-blend-mode: overlay; display: var(--br-noise); }

        html.br-theme-transition::view-transition-old(root), html.br-theme-transition::view-transition-new(root) { animation-duration: calc(var(--br-speed) * 1.5); animation-timing-function: ease-in-out; }
        @keyframes br-unfold { 0% { opacity: 0; } 100% { opacity: 1; } }
        @keyframes br-bg-shift { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes br-anim-def { 0% { opacity: 0; transform: translateY(15px); } 100% { opacity: 1; transform: translateY(0); } }
        @keyframes br-anim-spring { 0% { opacity: 0; transform: translateY(25px) scale(0.95); } 60% { opacity: 1; transform: translateY(-3px) scale(1.02); } 100% { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes br-anim-zoom { 0% { opacity: 0; transform: scale(0.85); } 100% { opacity: 1; transform: scale(1); } }
        @keyframes br-anim-flip { 0% { opacity: 0; transform: perspective(800px) rotateX(-15deg) translateY(10px); } 100% { opacity: 1; transform: perspective(800px) rotateX(0deg) translateY(0); } }
        @keyframes br-anim-glitch { 0% { opacity: 0; transform: skewX(20deg) translateX(-30px); filter: hue-rotate(-45deg); } 70% { opacity: 1; transform: skewX(-5deg) translateX(5px); } 100% { opacity: 1; transform: skewX(0) translateX(0); filter: hue-rotate(0); } }
        @keyframes brSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes br-glare { 0% { left: -50%; transform: skewX(-20deg); } 100% { left: 150%; transform: skewX(-20deg); } }
        @keyframes br-cat-run { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
        @keyframes br-3d-tumble { 0% { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); } 25% { transform: rotateX(180deg) rotateY(90deg) rotateZ(45deg); } 50% { transform: rotateX(360deg) rotateY(180deg) rotateZ(135deg); } 75% { transform: rotateX(540deg) rotateY(270deg) rotateZ(225deg); } 100% { transform: rotateX(720deg) rotateY(360deg) rotateZ(360deg); } }

        .br-ui, .br-dock, .br-floating-dock, .br-toast-wrap { zoom: var(--br-scale, 1); }
        .br-ui svg:not(.br-user-badge):not(.br-keep-fill) path, .br-ui svg:not(.br-user-badge):not(.br-keep-fill) circle, .br-ui svg:not(.br-user-badge):not(.br-keep-fill) rect, .br-ui svg:not(.br-user-badge):not(.br-keep-fill) polyline, .br-ui svg:not(.br-user-badge):not(.br-keep-fill) line, .br-toast-wrap svg path, .br-toast-wrap svg circle, .br-toast-wrap svg polyline { fill: none !important; }
        .br-bt-item, .br-gal-item, .br-custom-row, .br-o-ulist { will-change: transform; }
        #br-chat-msgs > div { will-change: transform, opacity; }
        .p-pageWrapper { padding-bottom: calc(var(--br-dock-bot) + 80px) !important; background: rgba(var(--br-block-bg, 0,0,0), var(--br-l1)) !important; border-color: transparent !important; }
        .u-scrollButtons { bottom: calc(var(--br-dock-bot) + 80px) !important; z-index: 99998 !important; transition: bottom var(--br-speed); }
        .p-nav { background: linear-gradient(180deg, rgba(var(--br-tint),0.95) 0%, rgba(var(--br-tint),0) 100%) !important; border-color: transparent; box-shadow: none; backdrop-filter: none !important; }
        .menu-separator { display: none !important; }

        :root { --c-bg: var(--br-block-bg); --c-alpha: var(--br-l2); --c-blur: none; }
        ${SEL.main} { --c-bg: var(--br-block-bg); --c-alpha: var(--br-l2); --c-blur: none; }
        ${SEL.popups} { --c-bg: var(--br-block-bg); --c-alpha: calc(var(--br-l2) + 0.1); --c-blur: var(--br-filter); transform-origin: top center; animation: var(--br-popup-anim); }

        :is(${SEL.main}, ${SEL.popups}) {
            background: var(--b-bg, rgba(var(--c-bg), var(--c-alpha))) !important;
            border: 1px solid transparent !important;
            border-top: var(--b-brd-t, 1px solid transparent) !important;
            border-radius: var(--b-rad, var(--br-rad)) !important;
            box-shadow: var(--b-shadow, inset 0 1px 0 rgba(255,255,255,0.05), inset 0 0 0 var(--br-bw, 1px) var(--br-border, #ffffff)) !important;
            backdrop-filter: var(--b-blur, var(--c-blur)) !important;
            -webkit-backdrop-filter: var(--b-blur, var(--c-blur)) !important;
            clip-path: var(--b-clip, none);
            background-image: var(--b-img, var(--b-bg, none)) !important;
            background-size: var(--b-size, auto) !important;
            transition: box-shadow var(--br-speed) var(--br-ease);
        }

        .template-thread_view .message-inner, .template-member_view .messageSimple { background: transparent !important; box-shadow: none !important; }
        .template-thread_view .message, .template-member_view .messageSimple { border-bottom: 1px solid rgba(255, 255, 255, 0.05) !important; margin-bottom: 0 !important; border-radius: 0 !important; }
        .template-thread_view .message:last-child, .template-member_view .messageSimple:last-child { border-bottom: none !important; }
        .message-cell--user { background: linear-gradient(to bottom, rgba(var(--br-block-bg, 0,0,0), calc(var(--br-l2) + 0.1)) 0%, rgba(var(--br-block-bg, 0,0,0), calc(var(--br-l2) + 0.1)) calc(100% - 25px), rgba(var(--br-block-bg, 0,0,0), 0) 100%) !important; border-bottom: none !important; border-top-left-radius: var(--br-rad) !important; border-top-right-radius: var(--br-rad) !important; background-clip: padding-box !important; }
        .actionBar-set, .message-attribution-opposite { background: transparent !important; border: none !important; box-shadow: none !important; padding: 0 !important; }
        .actionBar-action, .message-attribution-opposite a { background: transparent !important; transition: all var(--br-speed) var(--br-ease) !important; border-radius: 8px !important; border: none !important; padding: 6px 10px !important; color: #777 !important; opacity: 0.8 !important; }
        .actionBar-action > i:only-child, .message-attribution-opposite a > i:only-child { display: inline-block !important; transition: transform var(--br-speed); }
        @media (hover: hover) { .actionBar-action:hover, .message-attribution-opposite a:hover { background: rgba(255,255,255,0.03) !important; color: var(--br-primary) !important; opacity: 1 !important; transform: translateY(-1px); box-shadow: none !important; text-decoration: none !important; } }
        .actionBar-action:active, .message-attribution-opposite a:active { transform: scale(0.95); background: color-mix(in srgb, var(--br-primary) 10%, transparent) !important; color: var(--br-primary) !important; opacity: 1 !important; }

        ${SEL.blur} { backdrop-filter: var(--br-filter) !important; -webkit-backdrop-filter: var(--br-filter) !important; }
        ${SEL.trans} { background: transparent !important; border-color: transparent; box-shadow: none; }

        .bbCodeBlock { background: rgba(0,0,0,0.25) !important; border: 1px solid rgba(255,255,255,0.04) !important; border-left: 3px solid var(--br-primary) !important; border-radius: 8px !important; box-shadow: inset 0 2px 8px rgba(0,0,0,0.3) !important; transition: all var(--br-speed) var(--br-ease); }
        .bbCodeBlock-title { background: rgba(255,255,255,0.03) !important; border-bottom: 1px solid rgba(255,255,255,0.05) !important; padding: 6px 12px !important; font-size: 11px !important; text-transform: uppercase; letter-spacing: 0.5px; color: #aaa !important; }
        .bbCodeBlock-content { background: transparent !important; }

        html body .memberTooltip, html body .memberHeader, html body .memberTooltip-header { background-color: rgba(var(--br-block-bg, 0,0,0), calc(var(--br-l2) + 0.1)) !important; border: 1px solid rgba(255,255,255,0.05) !important; border-bottom: none !important; border-radius: var(--br-rad) !important; overflow: visible !important; clip-path: none !important; }
        html body .memberHeader:not([style*="background-image"]), html body .memberTooltip-header:not([style*="background-image"]) { background: linear-gradient(to bottom, rgba(var(--br-block-bg, 0,0,0), calc(var(--br-l2) + 0.1)) 0%, rgba(var(--br-block-bg, 0,0,0), calc(var(--br-l2) + 0.1)) calc(100% - 25px), rgba(var(--br-block-bg, 0,0,0), 0) 100%) !important; }
        .memberHeader-main { background-color: transparent !important; border-radius: var(--br-rad) var(--br-rad) 0 0 !important; overflow: visible !important; clip-path: none !important; }
        .memberTooltip-header { overflow: visible !important; clip-path: none !important; }
        .profileHeader-cover { background-color: transparent !important; border-radius: var(--br-rad) var(--br-rad) 0 0 !important; overflow: hidden; }
        .memberHeader-content { background-color: transparent !important; }

        html body .block-filterBar, html body .structItem.structItem--quickCreate { background: transparent !important; border: none !important; box-shadow: none !important; }
        .filterBar-menuTrigger, .structItem--quickCreate .inputGroup { background: var(--b-bg, rgba(var(--br-block-bg, 0,0,0), var(--br-l2))) !important; background-image: var(--b-img, none) !important; background-size: var(--b-size, auto) !important; backdrop-filter: var(--b-blur, var(--br-filter)) !important; -webkit-backdrop-filter: var(--b-blur, var(--br-filter)) !important; border-radius: var(--br-rad) !important; border: none !important; box-shadow: none !important; }
        .structItem--quickCreate .inputGroup .input, .structItem--quickCreate .inputGroup .inputGroup-text { background: transparent !important; border: none !important; box-shadow: none !important; }
        .node, .block-body { background: transparent !important; border: none !important; box-shadow: none !important; border-radius: 0 !important; }
        .block-header { border-radius: var(--br-rad) var(--br-rad) 0 0 !important; background: transparent !important; border-bottom: 1px solid rgba(255,255,255,0.1) !important; }
        .structItem, .node-body { border-bottom: 1px solid rgba(255,255,255,0.05) !important; }
        .structItem:last-child, .node-body:last-child { border-bottom: none !important; }
        .block-minorHeader, .structItemContainer-groupHeader { background: rgba(var(--br-block-bg, 0,0,0), calc(var(--br-l2) + 0.1)) !important; border: 1px solid rgba(255,255,255,0.08) !important; border-radius: var(--br-rad) !important; }
        .structItem.is-deleted { background: linear-gradient(90deg, rgba(255,50,50,0.15) 0%, transparent 100%) !important; border-left: 4px solid #ff5555 !important; opacity: 0.9; }
        .structItem.is-deleted .structItem-title a { color: #ff5555 !important; text-decoration: line-through; }
        html[data-lazy="1"] .structItem:not(.br-lazy-loaded) { opacity: 0; }
        html[data-lazy="1"] .br-lazy-loaded, .br-lazy-loaded { opacity: 1; }

        :is(.offCanvasMenu-linkHolder, .menu-linkRow, .menu-link) { border-radius: var(--br-rad) !important; background: var(--ml-bg, color-mix(in srgb, var(--br-primary) 12%, rgba(255,255,255,0.07))) !important; border: 1px solid var(--ml-bc, color-mix(in srgb, var(--br-primary) 25%, transparent)) !important; box-shadow: var(--ml-sh, none) !important; z-index: var(--ml-z, 1) !important; transition: background var(--br-speed) ease, box-shadow var(--br-speed) ease !important; }
        :is(.offCanvasMenu-linkHolder, .menu-linkRow, .menu-link):hover, :is(.offCanvasMenu-linkHolder, .menu-linkRow, .menu-link):active { --ml-bg: color-mix(in srgb, var(--br-primary) 25%, rgba(255,255,255,0.1)); --ml-bc: color-mix(in srgb, var(--br-primary) 60%, transparent); --ml-sh: 0 4px 12px rgba(0,0,0,0.3); --ml-z: 2; }

        :is(.input, select:not(.br-select), .textarea, .fr-box.fr-basic .fr-element) {
            color: var(--br-text-col, #fff) !important;
            font-family: var(--br-font) !important;
            background: var(--in-bg, var(--in-bg-c, rgba(var(--br-tint), calc(var(--br-l3) * 0.5)))) !important;
            background-image: var(--in-img, var(--in-bg, none)) !important;
            background-size: var(--in-sz, auto) !important;
            backdrop-filter: var(--in-blur, none) !important;
            -webkit-backdrop-filter: var(--in-blur, none) !important;
            border: var(--in-brd, 1px solid transparent) !important;
            box-shadow: var(--in-sh, none) !important;
            border-radius: var(--in-rad, var(--br-rad)) !important;
            clip-path: var(--in-clip, none);
            transition: background var(--br-speed) var(--br-ease), border-color var(--br-speed) var(--br-ease), box-shadow var(--br-speed) var(--br-ease) !important;
        }

        .fr-box.fr-basic, .fr-box.fr-basic .fr-wrapper { background: transparent !important; border-color: transparent !important; box-shadow: none !important; }

        .buttonGroup { display: inline-flex; gap: 0 !important; border-radius: var(--btn-rad, var(--br-rad)) !important; border: none !important; }
        .buttonGroup .button { background: transparent !important; box-shadow: none !important; border-radius: 0 !important; margin: 0 !important; border: none !important; border-right: 1px solid rgba(255,255,255,0.1) !important; }
        .buttonGroup .button:first-child { border-radius: var(--btn-rad, var(--br-rad)) 0 0 var(--btn-rad, var(--br-rad)) !important; }
        .buttonGroup .button:last-child { border-right: none !important; border-radius: 0 var(--btn-rad, var(--br-rad)) var(--btn-rad, var(--br-rad)) 0 !important; }
        .buttonGroup .button:first-child:last-child { border-radius: var(--btn-rad, var(--br-rad)) !important; }
        .buttonGroup .button::before, .buttonGroup .button::after { display: none !important; }
        .buttonGroup .button:hover { background: rgba(255,255,255,0.1) !important; transform: none !important; box-shadow: none !important; filter: none !important; }

        .pageNav-jump, .pageNavSimple-el, .button--icon, .button--link { border-radius: var(--br-rad) !important; }
        .button, .button--primary, .button--cta, .pageNav-page, .pageNav-jump, .pageNavSimple-el, .button--icon, .button--link { transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1); position: relative; text-decoration: none !important; display: inline-flex; align-items: center; justify-content: center; z-index: 1; }
        .button:not(.buttonGroup .button):hover, .button--primary:not(.buttonGroup .button):hover, .button--cta:not(.buttonGroup .button):hover, .pageNav-page:hover, .pageNav-jump:hover, .pageNavSimple-el:hover, .button--icon:hover, .button--link:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(0,0,0,0.3); z-index: 2; filter: brightness(1.15); }
        .button:not(.buttonGroup .button):active, .button--primary:not(.buttonGroup .button):active, .button--cta:not(.buttonGroup .button):active, .pageNav-page:active, .pageNav-jump:active, .pageNavSimple-el:active, .button--icon:active, .button--link:active { transform: translateY(1px); filter: brightness(0.9); }

        :is(.button:not(.buttonGroup .button), .buttonGroup, .button--primary:not(.buttonGroup .button), .button--cta:not(.buttonGroup .button), .pageNav-page) {
            background: var(--btn-bg, var(--btn-bg-c, transparent)) !important;
            background-image: var(--btn-img, var(--btn-bg, none)) !important;
            background-size: var(--btn-sz, auto) !important;
            backdrop-filter: var(--btn-blur, none) !important;
            -webkit-backdrop-filter: var(--btn-blur, none) !important;
            border-color: transparent !important;
            color: #fff !important;
            box-shadow: var(--btn-sh) !important;
            text-shadow: var(--btn-tsh, none) !important;
            clip-path: var(--btn-clip, none);
            border-radius: var(--btn-rad, var(--br-rad)) !important;
            animation: var(--btn-anim, none);
            font-weight: var(--btn-fw, inherit);
            text-transform: var(--btn-tt, none);
            letter-spacing: var(--btn-ls, normal);
        }

        .label {
            opacity: 1 !important;
            text-shadow: none !important;
            transition: transform var(--br-speed), background-color var(--br-speed), box-shadow var(--br-speed);
            background-image: var(--lbl-img, none) !important;
            background-size: var(--lbl-sz, auto) !important;
            backdrop-filter: var(--lbl-blur, none) !important;
            -webkit-backdrop-filter: var(--lbl-blur, none) !important;
            border: 1px solid transparent !important;
            box-shadow: var(--lbl-sh, none) !important;
            border-radius: var(--lbl-rad, inherit) !important;
            clip-path: var(--lbl-clip, none) !important;
        }

        .avatar {
            background: var(--av-bg, var(--av-bg-c, transparent)) !important;
            background-image: var(--av-img, var(--av-bg, none)) !important;
            background-size: var(--av-sz, auto) !important;
            backdrop-filter: var(--av-blur, none) !important;
            -webkit-backdrop-filter: var(--av-blur, none) !important;
            border-color: transparent !important;
            box-shadow: var(--av-sh, none) !important;
            border-radius: var(--av-rad, 50%) !important;
            clip-path: var(--av-clip, none);
        }
        .avatar img { border-radius: var(--av-img-rad, 50%) !important; clip-path: var(--av-clip, none); }
        .message-avatar-wrapper .message-avatar-online { z-index: 5 !important; }

        .br-dock {
            position: fixed;
            bottom: calc(var(--br-dock-bot) + env(safe-area-inset-bottom));
            left: 50%;
            transform: translateX(-50%);
            height: 56px;
            display: flex;
            align-items: center;
            gap: 8px;
            z-index: 99999;
            width: max-content;
            max-width: 90vw;
            overflow-x: auto;
            scrollbar-width: none;
            transition: transform var(--br-speed) var(--br-ease);
            background: var(--dk-bg, rgba(20,20,25,var(--br-l3)));
            backdrop-filter: var(--dk-blur, none);
            -webkit-backdrop-filter: var(--dk-blur, none);
            border: var(--dk-brd, 1px solid transparent);
            border-radius: var(--dk-rad, 50px);
            box-shadow: var(--dk-sh, none);
            padding: var(--dk-pad, 0 8px);
            background-image: var(--dk-img, var(--dk-bg, none));
            background-size: var(--dk-sz, auto);
            clip-path: var(--dk-clip, none);
            border-left: var(--dk-bl, none);
            border-right: var(--dk-br, none);
        }
        .br-dock.hide { transform: translate(-50%, 150%); }
        .br-dock::-webkit-scrollbar { display: none; }
        .br-dock-item { height: 40px; padding: 0 16px; display: flex; align-items: center; text-decoration: none; transition: var(--br-speed); white-space: nowrap; }
        .br-dock-txt { font: 800 13px var(--br-font); background: linear-gradient(90deg, #cce4ff 0%, #ffffff 50%, #cce4ff 100%); background-size: 200% auto; display: inline-block; -webkit-background-clip: text; -webkit-text-fill-color: transparent; transition: var(--br-speed); }
        .br-dock-gear { width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; cursor: pointer; color: var(--br-primary); transition: var(--br-speed); border-radius: 50% !important; flex-shrink: 0; }
        .br-dock-gear svg { width: 24px; height: 24px; transition: transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1); fill: none !important; }
        .br-dock-gear img { transition: transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1); }
        .br-dock-gear:hover svg, .br-dock-gear:hover img { transform: scale(1.15); }
        .br-dock-gear svg * { fill: none !important; }

        :is(.br-dock-item, .br-dock-gear) { background: var(--dki-bg, transparent); border: var(--dki-brd, none); border-radius: var(--dki-rad, 40px); color: var(--dki-c, inherit); }
        :is(.br-dock-item:hover, .br-dock-gear:hover, .br-active-dock) { background: var(--dka-bg, var(--br-primary)); border-color: var(--dka-bc, transparent); box-shadow: var(--dka-sh, none); transform: var(--dka-tr, translateY(-2px)); color: var(--dka-c, #fff); border-left: var(--dka-bl, none); clip-path: var(--dka-clip, none); animation: var(--dka-anim, none); background-size: var(--dka-sz, auto); }
        .br-dock-item.br-active-dock .br-dock-txt, :is(.br-dock-item:hover .br-dock-txt, .br-dock-gear:hover) { color: var(--dkt-c, #fff); -webkit-text-fill-color: var(--dkt-c, #fff); font-weight: var(--dkt-fw, 800); text-shadow: var(--dkt-tsh, none); text-transform: var(--dkt-tt, none); letter-spacing: var(--dkt-ls, normal); position: var(--dkt-pos, static); z-index: var(--dkt-z, auto); }

        ::-webkit-scrollbar-thumb { background: color-mix(in srgb, var(--sc-bg, var(--br-primary)) 50%, rgba(255,255,255,0.1)); backdrop-filter: var(--sc-blur, none); border: var(--sc-brd, none); border-radius: var(--sc-rad, 10px); box-shadow: var(--sc-sh, none); border-left: var(--sc-bl, none); border-right: var(--sc-br, none); transition: background 0.3s ease; }
        ::-webkit-scrollbar-thumb:hover { background: var(--sc-bg, var(--br-primary)); }

        .tabs, .block-tabHeader.tabs, .pageNav, .pageNavSimple { background: rgba(var(--br-block-bg, 0,0,0), calc(var(--br-l2) + 0.1)) !important; border: none !important; border-radius: var(--br-rad) !important; box-shadow: 0 5px 15px rgba(0,0,0,0.3) !important; }
        .pageNav-main { background: transparent !important; border: none !important; }
        .tabs-tab, .pageNav-page, .pageNav-jump, .pageNavSimple-el { background: var(--tb-bg, transparent) !important; border: var(--tb-brd, 1px solid transparent) !important; border-radius: 8px !important; box-shadow: none; color: var(--tb-col, #888) !important; font-weight: var(--tb-fw, normal) !important; transition: 0.2s !important; }
        .tabs-tab:hover, .pageNav-page:hover, .pageNav-jump:hover, .pageNavSimple-el:hover { --tb-bg: rgba(255,255,255,0.05); --tb-col: #fff; transform: translateY(-1px) !important; }
        .tabs-tab.is-active, .pageNav-page.pageNav-page--current, .pageNavSimple-el.pageNavSimple-el--current { --tb-bg: color-mix(in srgb, var(--br-primary) 20%, transparent); --tb-brd: none; --tb-col: #fff; --tb-fw: 900; }

        .br-btn-cyan { background:color-mix(in srgb, var(--br-info) 15%, transparent); color:var(--br-info); border:1px solid var(--br-info); }
        .br-btn-red { background:color-mix(in srgb, var(--br-danger) 15%, transparent); color:var(--br-danger); border:1px solid var(--br-danger); }
        .br-btn-yel { background:color-mix(in srgb, var(--br-warning) 15%, transparent); color:var(--br-warning); border:1px solid var(--br-warning); }
        .br-btn-grn { background:color-mix(in srgb, var(--br-success) 15%, transparent); color:var(--br-success); border:1px solid var(--br-success); }
        .br-btn-outline { background:color-mix(in srgb, var(--br-primary) 5%, transparent);border:1px solid color-mix(in srgb, var(--br-primary) 20%, transparent);border-radius:10px;color:var(--br-text-col,#fff);font-size:10px;font-weight:800;transition:all 0.3s;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 4px 10px rgba(0,0,0,0.2);cursor:pointer; }
        .br-btn-outline:not(.active):hover { background:var(--br-primary);border-color:transparent;transform:translateY(-2px);color:#fff; }
        .br-btn-outline.active { background:var(--br-primary);border-color:transparent;color:#fff; }
        .br-btn-icon-red { width:34px;height:34px;font-size:14px;background:color-mix(in srgb, var(--br-danger) 10%, transparent);color:var(--br-danger);border:none;border-radius:10px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:0.2s; }
        .br-btn-icon-red:hover { background:var(--br-danger);color:#fff; }
        .br-btn-icon-yellow { width:36px;height:36px;background:color-mix(in srgb, var(--br-warning) 10%, transparent);color:var(--br-warning);border:none;border-radius:10px;cursor:pointer;transition:0.2s;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:14px; }
        .br-btn-icon-yellow:hover { background:var(--br-warning);color:#000; }
        .br-upload-btn { background: color-mix(in srgb, var(--br-surface-alt) 50%, transparent); border: 1px dashed color-mix(in srgb, var(--br-border) 20%, transparent); padding: 14px; border-radius: 10px; text-align: center; font-size: 12px; color: var(--br-sec-text-col); cursor: pointer; width: 100%; transition: var(--br-speed); display: flex; align-items: center; justify-content: center; gap: 8px; }
        .br-upload-btn:hover { background: color-mix(in srgb, var(--br-primary) 15%, transparent); border-color: var(--br-primary); color: var(--br-primary); }
        .br-rand-btn { display:inline-flex; align-items:center; gap:8px; padding:6px 12px; background:linear-gradient(135deg, var(--br-primary), var(--br-accent)); color:#fff; border-radius:10px; font-size:10px; font-weight:800; cursor:pointer; text-transform:uppercase; transition:var(--br-speed); border:1px solid color-mix(in srgb, var(--br-border) 20%, transparent); box-shadow:0 4px 10px rgba(var(--br-tint), 0.3); user-select:none; }
        .br-rand-btn:hover { transform:translateY(-2px); box-shadow:0 6px 15px rgba(var(--br-tint), 0.5); }
        .br-undo-btn { display:none; align-items:center; gap:4px; padding:6px 10px; background:color-mix(in srgb, var(--br-primary) 5%, transparent); color:var(--br-sec-text-col); border-radius:10px; font-size:10px; font-weight:800; cursor:pointer; text-transform:uppercase; transition:var(--br-speed); border:1px solid color-mix(in srgb, var(--br-primary) 10%, transparent); user-select:none; }
        .br-undo-btn:hover { background:color-mix(in srgb, var(--br-danger) 20%, transparent); color:#fff; border-color:var(--br-danger); }
        .br-undo-btn.show { display:inline-flex; animation: br-unfold 0.3s var(--br-ease) backwards; }
        .br-btn-cur { height:42px; font-size:11px; display:flex; align-items:center; justify-content:center; flex:1; text-transform:uppercase; letter-spacing:0.5px; }
        .br-cat-btn { flex: 0 0 auto; position: relative; padding: 6px 12px; background: color-mix(in srgb, var(--br-surface-alt) 50%, transparent); border-radius: 10px; font-size: 11px; font-weight: 700; color: var(--br-sec-text-col); cursor: pointer; white-space: nowrap; transition: 0.3s; border: 1px solid color-mix(in srgb, var(--br-border) 10%, transparent); overflow: hidden; }
        .br-cat-btn:hover { color: var(--br-text-col); background: color-mix(in srgb, var(--br-surface-alt) 80%, transparent); border-color: color-mix(in srgb, var(--br-border) 20%, transparent); }
        .br-cat-btn.active { color: #fff; background: color-mix(in srgb, var(--br-primary) 15%, transparent); border-color: color-mix(in srgb, var(--br-primary) 40%, transparent); text-shadow: 0 0 8px color-mix(in srgb, var(--br-primary) 80%, transparent); }
        .br-cat-btn.active::after { content: ""; position: absolute; bottom: 0; left: 0; width: 100%; height: 2px; background: linear-gradient(90deg, transparent, var(--br-primary), transparent); animation: br-cat-run 1.5s infinite linear; pointer-events: none; }

        .br-bt-item:hover { background:var(--br-primary); border-color:var(--br-primary); color:#fff; box-shadow:0 8px 20px color-mix(in srgb, var(--br-primary) 40%, transparent), 0 4px 10px rgba(0,0,0,0.5); }
        .sig-item-btn:hover { background:var(--br-primary); color:#fff; transform:translateX(4px); }
        .sig-edit-btn:hover { background:var(--br-warning); color:#000; }
        .sig-del-btn:hover, .br-link-del:hover { background:var(--br-danger); color:#fff; }
        .br-chat-act { transition:0.2s; display:inline-block; }
        .br-chat-act:active { transform:scale(0.95); filter:brightness(1.2); }
        @media(hover:hover) { .br-chat-act:hover { transform:scale(1.15); filter:brightness(1.5) drop-shadow(0 0 5px currentColor); } }
        .br-msg-bubble:hover .br-chat-acts { opacity:1 !important; visibility:visible !important; }

        .br-ui { position: fixed; inset: 0; background: rgba(0,0,0,0.3); z-index: 100000; display: flex; align-items: center; justify-content: center; padding: 15px; box-sizing: border-box; opacity: 0; visibility: hidden; pointer-events: none; transition: opacity var(--br-speed) var(--br-ease), visibility 0s linear var(--br-speed); backdrop-filter: none; -webkit-backdrop-filter: none; }
        .br-ui.active { opacity: 1; visibility: visible; pointer-events: auto; transition: opacity var(--br-speed) var(--br-ease), visibility 0s linear 0s; backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px); }
        .br-ui:not(.active) * { animation-play-state: paused !important; }
        .br-box { width: clamp(300px, 95vw, 750px); height: auto; min-height: fit-content; max-height: 90vh; max-height: 90dvh; background: var(--br-surface); border: 1px solid rgba(255,255,255,0.05); border-radius: 24px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 40px 80px rgba(0,0,0,0.6), 0 10px 30px rgba(0,0,0,0.5); transform: scale(0.92) translateY(15px); opacity: 0; transition: transform var(--br-speed) var(--br-enter), opacity var(--br-speed) var(--br-enter); backdrop-filter: blur(15px); -webkit-backdrop-filter: blur(15px); will-change: transform, opacity; margin: auto; }
        .br-ui.active .br-box { transform: scale(1) translateY(0); opacity: 1; }
        .overlay-container { background: rgba(0,0,0,0.3) !important; backdrop-filter: blur(4px) !important; -webkit-backdrop-filter: blur(4px) !important; transition: opacity var(--br-speed) var(--br-ease); }
        .offCanvasMenu-backdrop { background: rgba(0,0,0,0.5) !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; transition: opacity var(--br-speed) var(--br-ease); }
        .overlay-container .overlay { background: rgba(var(--br-block-bg, 0,0,0), var(--br-l2)) !important; backdrop-filter: var(--br-filter) !important; -webkit-backdrop-filter: var(--br-filter) !important; border-radius: var(--br-rad) !important; animation: var(--br-popup-anim) !important; font-family: var(--br-font) !important; border: 1px solid rgba(255,255,255,0.05) !important; box-shadow: 0 20px 60px rgba(0,0,0,0.8) !important; max-height: 90vh !important; }
        .overlay-container .overlay-content { background: transparent !important; border: none !important; overflow-y: auto !important; overscroll-behavior: contain; scrollbar-width: thin; }
        .overlay-container .block-container, .overlay-container .block-body, .dataList-cell, .dataList-row, .block-row { background: transparent !important; border-color: rgba(255,255,255,0.05) !important; box-shadow: none !important; }
        .overlay-container .overlay-title { background: transparent !important; color: var(--br-text-col, #fff) !important; border-bottom: 1px solid rgba(255,255,255,0.03) !important; font-weight: 800 !important; padding: 15px 20px !important; }
        .overlay-container .overlay-titleCloser { color: var(--br-sec-text-col, #888) !important; transition: 0.3s !important; }
        .overlay-container .overlay-titleCloser:hover { color: var(--br-primary) !important; background: transparent !important; transform: scale(1.1); }
        .overlay-container .block-footer { background: transparent !important; border-top: 1px solid rgba(255,255,255,0.03) !important; padding: 15px 20px !important; }
        .overlay-container .formRow { background: transparent !important; border: none !important; margin: 0 !important; border-bottom: 1px solid rgba(255,255,255,0.02) !important; }
        .overlay-container .formRow > dt { background: transparent !important; border: none !important; font-weight: 600 !important; color: var(--br-sec-text-col, #aaa) !important; padding-right: 15px !important; }
        .overlay-container .formRow > dd { background: transparent !important; border: none !important; }
        .overlay-container .formInfoRow { background: transparent !important; color: var(--br-sec-text-col, #aaa) !important; }
        select option { color: #fff !important; background: rgb(var(--br-block-bg, 0,0,0)) !important; }
        .menu, .menu--structural, .fr-popup, .p-quickSearch, .ac_results, .offCanvasMenu, .select2-container { z-index: 100005 !important; }
        .menu-content, .overlay-content, .br-content, .select2-results__options { overscroll-behavior: contain; }
        .select2-search--dropdown { background: transparent !important; padding: 10px !important; }
        .select2-search__field { background: rgba(var(--br-block-bg, 0,0,0), 0.2) !important; border: 1px solid rgba(255,255,255,0.1) !important; color: #fff !important; border-radius: var(--br-rad) !important; outline: none !important; }
        .ac_results li:hover, .select2-results__option--highlighted { background: color-mix(in srgb, var(--br-primary) 30%, transparent) !important; color: #fff !important; border-radius: var(--br-rad) !important; }
        .menu-content, .offCanvasMenu-content { max-height: 80vh; overflow-y: auto; scrollbar-width: thin; }
        .overlay-container { -webkit-overflow-scrolling: touch; }

        .br-header { display: flex; align-items: center; justify-content: space-between; padding: clamp(12px, 3vw, 20px) clamp(16px, 4vw, 24px); border-bottom: 1px solid rgba(255,255,255,0.03); background: var(--br-surface-alt); }
        .br-title { font-size: 15px; font-weight: 800; color: var(--br-text-col, #fff); display: flex; align-items: center; gap: 8px; text-transform: uppercase; letter-spacing: 0.5px; }
        .br-btn-close { width: 32px; height: 32px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.05); border-radius: 10px; color: var(--br-sec-text-col, #aaa); display: flex; align-items: center; justify-content: center; font-size: 14px; cursor: pointer; transition: all var(--br-speed) var(--br-ease); box-shadow: 0 2px 5px rgba(0,0,0,0.2); }
        @media (hover: hover) { .br-btn-close:hover { background: color-mix(in srgb, var(--br-danger) 15%, transparent); color: var(--br-danger); border-color: color-mix(in srgb, var(--br-danger) 30%, transparent); transform: rotate(90deg) scale(1.1); box-shadow: 0 5px 15px color-mix(in srgb, var(--br-danger) 20%, transparent); } }
        .br-btn-close:active { transform: scale(0.95); background: var(--br-danger); color: #fff; border-color: transparent; }
        .br-nav { display: flex; padding: 15px 24px 0 24px; gap: 15px; background: var(--br-surface-alt); }
        .br-nav-item { padding: 10px 0; color: var(--br-sec-text-col, #666); font-weight: 700; cursor: pointer; font-size: 12px; transition: var(--br-speed); border-bottom: 2px solid transparent; flex: 1; text-align: center; position: relative; }
        .br-nav-item.active { color: var(--br-text-col, #fff); border-bottom-color: var(--br-primary); text-shadow: 0 -5px 15px var(--br-primary); }
        .br-content { flex: 1; min-height: 0; padding: clamp(16px, 4vw, 24px); overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; background: transparent; overflow-x: hidden; }
        .br-tab-content { display: none; }
        .br-tab-content.active { display: block; }
        .br-b-content.active { animation: br-unfold var(--br-speed) var(--br-enter) backwards; }
        @media (min-width: 650px) { .br-tab-content.active:not(.br-b-content) { column-count: 2; column-gap: 16px; } }
        #br-tab-1.active > div, #br-tab-2.active > div, #br-tab-3.active > div, #br-tab-4.active > div, #br-tab-5.active > div, #br-tab-6.active > div { animation: brGroupCasc 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) backwards; }
        @keyframes brGroupCasc { 0% { opacity: 0; transform: translateY(10px); } 100% { opacity: 1; transform: translateY(0); } }
        .br-tab-content.active > div:nth-child(1) { animation-delay: 0.05s; } .br-tab-content.active > div:nth-child(2) { animation-delay: 0.10s; } .br-tab-content.active > div:nth-child(3) { animation-delay: 0.15s; } .br-tab-content.active > div:nth-child(4) { animation-delay: 0.20s; } .br-tab-content.active > div:nth-child(5) { animation-delay: 0.25s; } .br-tab-content.active > div:nth-child(6) { animation-delay: 0.30s; } .br-tab-content.active > div:nth-child(7) { animation-delay: 0.35s; } .br-tab-content.active > div:nth-child(8) { animation-delay: 0.40s; } .br-tab-content.active > div:nth-child(9) { animation-delay: 0.45s; } .br-tab-content.active > div:nth-child(10){ animation-delay: 0.50s; }

        .br-group { background: color-mix(in srgb, var(--br-surface-alt) 80%, transparent); backdrop-filter: var(--br-filter); -webkit-backdrop-filter: var(--br-filter); border: var(--br-bw) solid var(--br-border); border-radius: var(--br-rad); padding: 16px; margin-bottom: 16px; box-shadow: 0 8px 24px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05); transition: all var(--br-speed); break-inside: avoid; page-break-inside: avoid; }
        .br-lbl { font-size: 11px; font-weight: 800; color: var(--br-sec-text-col, #666); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px; display: block; }
        .br-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
        .br-row:last-child { margin-bottom: 0; }
        .br-txt { font-size: 13px; font-weight: 600; color: var(--br-text-col, #ddd); }
        .br-range { -webkit-appearance: none; width: 100%; height: 8px; border-radius: 10px; background: rgba(0,0,0,0.4); margin: 0; padding: 0; cursor: pointer; border: 1px solid rgba(255,255,255,0.05); position: relative; outline: none; background-image: linear-gradient(90deg, var(--br-primary), var(--br-accent)); background-size: 0% 100%; background-repeat: no-repeat; transition: box-shadow 0.2s; box-shadow: inset 0 1px 3px rgba(0,0,0,0.8); }
        .br-range:hover { box-shadow: inset 0 1px 3px rgba(0,0,0,0.8), 0 0 8px color-mix(in srgb, var(--br-primary) 30%, transparent); }
        .br-range::-webkit-slider-thumb { -webkit-appearance: none; height: 20px; width: 20px; border-radius: 50%; background: #fff; cursor: ew-resize; box-shadow: 0 2px 8px rgba(0,0,0,0.6), 0 0 0 4px color-mix(in srgb, var(--br-primary) 30%, transparent); transition: 0.2s cubic-bezier(0.2, 0.8, 0.2, 1); border: 2px solid var(--br-primary); position: relative; z-index: 2; }
        .br-range::-webkit-slider-thumb:hover { transform: scale(1.15); box-shadow: 0 2px 10px rgba(0,0,0,0.6), 0 0 0 6px color-mix(in srgb, var(--br-primary) 40%, transparent); }
        .br-range::-webkit-slider-thumb:active { transform: scale(0.95); box-shadow: 0 0 20px var(--br-primary); background: var(--br-primary); border-color: #fff; }

        .br-input-wrap { display: flex; flex-direction: column; gap: 8px; width: 100%; }
        .br-input, .br-select { background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.05); box-shadow: inset 0 2px 5px rgba(0,0,0,0.3); color: var(--br-text-col, #fff); padding: 10px 14px; border-radius: 10px; font-size: 13px; width: 100%; outline: none !important; transition: all var(--br-speed) var(--br-ease); -webkit-tap-highlight-color: transparent; }
        .br-select { cursor: pointer; }
        .br-input:focus, .br-select:focus { background: rgba(0,0,0,0.4); border-color: var(--br-primary) !important; box-shadow: 0 0 0 3px color-mix(in srgb, var(--br-primary) 20%, transparent), inset 0 2px 5px rgba(0,0,0,0.5); transform: translateY(-1px); color: var(--br-text-col, #fff); outline: none !important; }
        .br-footer { padding: 20px 24px; border-top: 1px solid rgba(255,255,255,0.1); background: var(--br-surface-alt); padding-bottom: calc(20px + env(safe-area-inset-bottom)); display: flex; gap: 12px; align-items: center; }
        .br-btn-save { flex: 1; padding: 10px; background: var(--br-primary); border: none; border-radius: 14px; color: #fff; font-weight: 800; font-size: 13px; cursor: pointer; transition: all var(--br-speed) var(--br-ease); text-transform: uppercase; box-shadow: 0 8px 16px rgba(0,0,0,0.4), 0 4px 20px color-mix(in srgb, var(--br-primary) 30%, transparent); display: flex; align-items: center; justify-content: center; height: 38px; }
        @media (hover: hover) { .br-btn-save:hover { transform: translateY(-2px); box-shadow: 0 12px 20px rgba(0,0,0,0.5), 0 6px 25px color-mix(in srgb, var(--br-primary) 50%, transparent); filter: brightness(1.1); } }
        .br-btn-save:active { transform: translateY(1px); box-shadow: 0 2px 8px rgba(0,0,0,0.6), 0 0 10px color-mix(in srgb, var(--br-primary) 40%, transparent); filter: brightness(0.9); }
        .br-btn-reset { width: 40px; height: 40px; flex-shrink: 0; background: rgba(255,50,50,0.15); color: #ff5555; font-size: 18px; padding: 0; border-radius: 12px; border: 1px solid rgba(255,50,50,0.1); cursor: pointer; transition: all 0.4s var(--br-ease); display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(255,50,50,0.1); }
        @media (hover: hover) { .br-btn-reset:hover { background: rgba(255,50,50,0.25); color: #fff; transform: rotate(90deg) scale(1.05); box-shadow: 0 8px 20px rgba(255,50,50,0.3); } }
        .br-btn-reset:active { transform: scale(0.95); background: rgba(255,50,50,0.5); color: #fff; border-color: transparent; }
        .br-toggle { position: relative; width: 44px; height: 24px; flex-shrink: 0; display: inline-block; }
        .br-toggle input { opacity: 0; width: 0; height: 0; position: absolute; }
        .br-slider { position: absolute; cursor: pointer; inset: 0; background-color: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.1); transition: var(--br-speed) cubic-bezier(0.2, 0.8, 0.2, 1); border-radius: 34px; box-shadow: inset 0 2px 4px rgba(0,0,0,0.5); }
        .br-slider:before { position: absolute; content: ""; height: 20px; width: 20px; left: 1px; bottom: 1px; background-color: #888; transition: var(--br-speed) cubic-bezier(0.2, 0.8, 0.2, 1); border-radius: 50%; box-shadow: 0 2px 5px rgba(0,0,0,0.5); z-index: 2; }
        input:checked + .br-slider { background-color: color-mix(in srgb, var(--br-primary) 20%, transparent); border-color: var(--br-primary); box-shadow: inset 0 0 10px color-mix(in srgb, var(--br-primary) 30%, transparent), 0 0 10px color-mix(in srgb, var(--br-primary) 20%, transparent); }
        input:checked + .br-slider:before { transform: translateX(20px); background-color: var(--br-primary); box-shadow: 0 0 12px var(--br-primary), 0 0 4px #fff; }
        input:active + .br-slider:before { width: 26px; }
        input:checked:active + .br-slider:before { transform: translateX(14px); }
        .br-color-circle { width: 34px; height: 34px; border-radius: 50%; border: none !important; padding: 0; cursor: pointer; -webkit-appearance: none; background: none; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.3); transition: transform var(--br-speed); outline: none !important; -webkit-tap-highlight-color: transparent; }
        .br-color-circle:hover, .br-color-circle:focus { transform: scale(1.1); outline: none !important; }
        .br-color-circle::-webkit-color-swatch-wrapper { padding: 0; }
        .br-color-circle::-webkit-color-swatch { border: none; border-radius: 50%; }

        .br-gal-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 8px; margin-top: 15px; width: 100%; }
        .br-gal-item { width: 100%; height: 90px; border-radius: 10px; object-fit: cover; cursor: pointer; border: 2px solid transparent; transition: var(--br-speed); background: #222; }
        .br-gal-item:hover { transform: scale(1.05); border-color: var(--br-primary); z-index: 2; box-shadow: 0 5px 15px rgba(0,0,0,0.5); }
        .br-gal-cats { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 8px; margin-bottom: 10px; scrollbar-width: none; flex-wrap: nowrap; }
        .iconic>input+i { border-color: rgba(255,255,255,0.2) !important; background: rgba(0,0,0,0.2) !important; border-radius: 6px !important; transition: 0.2s !important; }
        .iconic>input:checked+i { border-color: var(--br-primary) !important; background: color-mix(in srgb, var(--br-primary) 30%, transparent) !important; color: var(--br-primary) !important; }
        .iconic>input:checked+i:after { color: var(--br-primary) !important; }
        .br-inp-search { width:100%;height:38px;padding-left:38px;padding-right:12px;border-radius:12px;background:rgba(0,0,0,0.3);border:1px solid rgba(255,255,255,0.08);color:#fff;font-size:12px;outline:none;transition:0.3s; }
        .br-inp-search:focus { border-color:var(--br-primary);background:rgba(0,0,0,0.5); }
        .br-stat-card { border-radius:12px; padding:12px 8px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:4px; box-shadow:0 4px 10px rgba(0,0,0,0.1); transition:0.2s; }
        .br-stat-val { font-size:18px; font-weight:900; line-height:1; }
        .br-inp-wrap { position:relative; flex:1; }
        .br-inp-lbl { position:absolute; top:-6px; left:10px; background:#141414; padding:0 4px; font-size:9px; color:#888; font-weight:800; z-index:2; border-radius:4px; }
        .br-inp-tall { font-size:12px; height:40px; width:100%; border:1px solid rgba(255,255,255,0.1); padding-left:12px; }
        .br-sm-sel { width:120px; height:32px; font-size:11px; padding:0 8px; }
        .br-mt-10 { margin-top:10px; }
        .br-set-group { margin:0; padding:15px; }
        .br-set-title { font-size:11px; font-weight:900; color:#aaa; margin-bottom:10px; text-transform:uppercase; letter-spacing:1px; }
        .br-lbl-sm { font-size:11px; opacity:0.8; display:block; margin-bottom:5px; margin-top:5px; }
        .br-ord-wrap { background:rgba(255,255,255,0.02);border-radius:12px;border:1px solid rgba(255,255,255,0.05);overflow:hidden;margin-bottom:15px;flex-shrink:0; }
        .br-ord-head { padding:12px 15px;font-size:11px;font-weight:900;color:var(--br-primary);cursor:pointer;display:flex;justify-content:space-between;align-items:center;background:rgba(0,0,0,0.3);text-transform:uppercase;letter-spacing:0.5px; }
        .br-ord-body { display:flex;flex-direction:column;gap:10px;max-height:0;opacity:0;overflow:hidden;transition:all var(--br-speed) cubic-bezier(0.2,0.8,0.2,1);padding:0 15px;background:rgba(0,0,0,0.1); }
        .br-ord-item { display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,0.03);padding:6px 12px;border-radius:8px;border:1px solid rgba(255,255,255,0.05);color:#ddd;font-size:12px;transition:var(--br-speed); }
        .br-tab-btn { width:28px;height:28px;padding:0;font-size:10px;border-radius:6px;display:flex;align-items:center;justify-content:center;border:none;cursor:pointer;color:#fff; }
        .br-sig-item { background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);color:#ddd;justify-content:flex-start;padding:0 15px;text-transform:none;box-shadow:none;flex:1;height:36px;font-size:12px;transition:var(--br-speed); border-radius:10px; cursor:pointer; }
        .br-sig-inp { height:36px;font-size:12px; }
        .br-sig-area { height:50px;font-size:12px;resize:none; }
        .br-rand-icon-3d { width: 14px; height: 14px; perspective: 600px; display: flex; align-items: center; justify-content: center; }
        .br-dice-cube { width: 100%; height: 100%; position: relative; transform-style: preserve-3d; animation: br-3d-tumble calc(var(--br-gear-speed) * 3) linear infinite; }
        .br-dice-face { position: absolute; width: 14px; height: 14px; background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.4); box-sizing: border-box; display: flex; align-items: center; justify-content: center; backface-visibility: hidden; border-radius: 3px; }
        .br-dice-face svg { width: 100%; height: 100%; fill: currentColor; }
        .df-1 { transform: rotateY(0deg) translateZ(7px); }
        .df-2 { transform: rotateY(180deg) translateZ(7px); }
        .df-3 { transform: rotateY(90deg) translateZ(7px); }
        .df-4 { transform: rotateY(-90deg) translateZ(7px); }
        .df-5 { transform: rotateX(90deg) translateZ(7px); }
        .df-6 { transform: rotateX(-90deg) translateZ(7px); }

        a:not(.button):not(.tabs-tab):not(.label) { text-decoration: none !important; transition: color var(--br-speed); }
        html[br-custom-text="1"] a:not(.button):not(.tabs-tab):not(.label), html[br-custom-text="1"] .p-title-value, html[br-custom-text="1"] .structItem-title, html[br-custom-text="1"] .structItem-title a, html[br-custom-text="1"] .node-title a, html[br-custom-text="1"] .block-header, html[br-custom-text="1"] .pairs dt { color: var(--br-text-col) !important; }
        html[br-custom-sec="1"] .node-description, html[br-custom-sec="1"] .node-stats, html[br-custom-sec="1"] .node-extra, html[br-custom-sec="1"] .structItem-minor, html[br-custom-sec="1"] .structItem-parts, html[br-custom-sec="1"] .structItem-parts a, html[br-custom-sec="1"] time, html[br-custom-sec="1"] .u-dt { color: var(--br-sec-text-col) !important; }
        html[br-glow="1"] body, html[br-glow="1"] a:not(.button):not(.tabs-tab), html[br-glow="1"] .p-title-value, html[br-glow="1"] .structItem-title, html[br-glow="1"] .message-inner { text-shadow: 0 0 var(--br-glow-rad) var(--br-glow-col) !important; }

        html[br-b="def"] { --b-shadow: inset 0 1px 0 rgba(255,255,255,0.05), inset 0 0 0 var(--br-bw) var(--br-border); --b-brd-t: 1px solid color-mix(in srgb, var(--br-border) 40%, rgba(255,255,255,0.08)); }
        html[br-b="glass"] { --b-blur: var(--br-filter); --b-shadow: inset 0 1px 0 rgba(255,255,255,0.08), inset 0 0 0 var(--br-bw) var(--br-border); --b-brd-t: 1px solid color-mix(in srgb, var(--br-border) 50%, rgba(255,255,255,0.12)); }
        html[br-b="gradient"] { --b-bg: linear-gradient(135deg, color-mix(in srgb, var(--br-primary) 8%, rgba(var(--c-bg), var(--c-alpha))), color-mix(in srgb, var(--br-accent) 15%, rgba(var(--c-bg), var(--c-alpha)))); --b-shadow: inset 0 0 0 var(--br-bw) var(--br-border), inset 0 0 0 calc(var(--br-bw) + 2px) var(--br-primary), 0 10px 30px rgba(0,0,0,0.6); }
        html[br-b="glare"] { --b-bg: linear-gradient(180deg, color-mix(in srgb, var(--br-primary) 10%, rgba(var(--c-bg), var(--c-alpha))) 0%, rgba(var(--c-bg), calc(var(--c-alpha) + 0.05)) 100%); --b-shadow: inset 0 0 0 var(--br-bw) var(--br-border), 0 10px 30px rgba(0,0,0,0.5); }
        html[br-b="anime"] { --b-rad: 24px; --b-shadow: inset 0 0 0 var(--br-bw) var(--br-border), 8px 8px 0 color-mix(in srgb, var(--br-accent) 50%, transparent); }
        html[br-b="sphere"] { --b-bg: radial-gradient(circle at 50% 0%, color-mix(in srgb, var(--br-primary) 15%, rgba(var(--c-bg), var(--c-alpha))), rgba(var(--c-bg), calc(var(--c-alpha) + 0.05)) 80%); --b-rad: 30px; --b-shadow: inset 0 0 0 var(--br-bw) var(--br-border), inset -5px -5px 15px rgba(0,0,0,0.8), inset 5px 5px 15px rgba(255,255,255,0.05), 0 10px 30px rgba(0,0,0,0.5); }
        html[br-b="galaxy"] { --b-img: var(--br-bg-galaxy); --b-size: 250px 250px; --b-rad: 16px; --b-shadow: inset 0 0 0 var(--br-bw) var(--br-border), 0 0 25px color-mix(in srgb, var(--br-primary) 50%, transparent), 0 15px 40px rgba(0,0,0,0.9); }
        html[br-b="holo"] { --b-rad: 0; --b-clip: polygon(15px 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%, 0 15px); --b-shadow: 0 15px 40px rgba(0,0,0,0.7); }
        html[br-b="glow"] { --b-bg: radial-gradient(circle at 100% 100%, color-mix(in srgb, var(--br-accent) 15%, rgba(var(--c-bg), var(--c-alpha))), color-mix(in srgb, var(--br-primary) 5%, rgba(var(--c-bg), calc(var(--c-alpha) + 0.05))) 100%); --b-shadow: inset 0 0 0 var(--br-bw) var(--br-border), 0 0 30px color-mix(in srgb, var(--br-primary) 40%, transparent), 0 10px 30px rgba(0,0,0,0.8); }
        html[br-b="glare"] :is(${SEL.main},${SEL.popups}){position:relative;overflow:hidden}
        html[br-b="glare"] .memberTooltip, html[br-b="glare"] .memberHeader, html[br-b="glare"] .memberTooltip-header { overflow: visible !important; }
        html[br-b="glare"] :is(${SEL.main},${SEL.popups})::after{content:"";position:absolute;top:0;left:-50%;width:20%;height:100%;background:rgba(255,255,255,0.05);animation:br-glare 6s infinite;pointer-events:none}

        html[br-s-btn="glass"] { --btn-bg: linear-gradient(135deg, color-mix(in srgb, var(--br-primary) 30%, rgba(255,255,255,0.15)), color-mix(in srgb, var(--br-accent) 20%, rgba(255,255,255,0.05))); --btn-blur: var(--br-filter); --btn-sh: inset 0 1px 0 rgba(255,255,255,0.4), 0 8px 32px rgba(0,0,0,0.3); }
        html[br-s-btn="gradient"] { --btn-bg: linear-gradient(90deg, var(--br-primary), var(--br-accent), var(--br-primary)); --btn-sz: 200% 100%; --btn-anim: br-bg-shift 3s infinite linear; --btn-sh: 0 6px 20px color-mix(in srgb, var(--br-primary) 40%, transparent); }
        html[br-s-btn="glare"] { --btn-bg: linear-gradient(180deg, var(--br-primary), color-mix(in srgb, var(--br-primary) 70%, #000)); --btn-sh: 0 4px 15px rgba(0,0,0,0.4); }
        html[br-s-btn="anime"] { --btn-img: linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.1) 75%, transparent 75%, transparent); --btn-sz: 16px 16px; --btn-bg-c: color-mix(in srgb, var(--br-primary) 20%, rgba(var(--br-tint), 0.3)); --btn-sh: 4px 4px 0 var(--br-accent); --btn-fw: 900; --btn-tt: uppercase; }
        html[br-s-btn="anime"] :is(.button:active,.button--primary:active,.button--cta:active,.pageNav-page:active){ transform:translate(2px,2px)!important; box-shadow: 2px 2px 0 var(--br-accent)!important; }
        html[br-s-btn="sphere"] { --btn-bg: radial-gradient(circle at 50% 10%, color-mix(in srgb, var(--br-primary) 70%, #fff) 0%, var(--br-primary) 40%, color-mix(in srgb, var(--br-primary) 60%, #000) 100%); --btn-sh: inset 0 4px 6px rgba(255,255,255,0.4), inset 0 -4px 6px rgba(0,0,0,0.3), 0 6px 12px rgba(0,0,0,0.4); --btn-tsh: 0 1px 2px rgba(0,0,0,0.5); }
        html[br-s-btn="galaxy"] { --btn-bg-c: color-mix(in srgb, var(--br-primary) 15%, #030305); --btn-img: var(--br-bg-galaxy), radial-gradient(circle at 50% 0%, color-mix(in srgb, var(--br-primary) 60%, transparent), transparent 80%); --btn-sz: 150px 150px, 100% 100%; --btn-sh: 0 0 15px color-mix(in srgb, var(--br-primary) 60%, transparent), inset 0 1px 1px rgba(255,255,255,0.3); }
        html[br-s-btn="holo"] { --btn-bg: color-mix(in srgb, var(--br-primary) 15%, rgba(0,0,0,0.5)); --btn-sh: 0 5px 15px rgba(0,0,0,0.5); --btn-clip: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px); --btn-tt: uppercase; --btn-ls: 1px; --btn-rad: 0; }
        html[br-s-btn="holo"] .badgeContainer { --btn-clip: none; }
        html[br-s-btn="glow"] { --btn-bg: color-mix(in srgb, var(--br-primary) 20%, transparent); --btn-sh: 0 0 20px color-mix(in srgb, var(--br-primary) 80%, transparent), inset 0 0 10px color-mix(in srgb, var(--br-primary) 50%, transparent); --btn-tsh: 0 0 8px var(--br-primary); --btn-fw: 900; }
        html[br-s-btn="glare"] :is(.button:not(.badgeContainer),.button--primary:not(.badgeContainer),.button--cta:not(.badgeContainer),.pageNav-page,.pageNav-jump){position:relative;overflow:hidden;}
        html[br-s-btn="glare"] :is(.button,.button--primary,.button--cta,.pageNav-page,.pageNav-jump)::after{content:"";position:absolute;top:0;left:-50%;width:30px;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.6),transparent);animation:br-glare 2.5s infinite;pointer-events:none;z-index:2}
        html[br-s-btn="holo"] :is(.button,.button--primary,.button--cta,.pageNav-page,.pageNav-jump){padding-left:14px!important;padding-right:14px!important;}

        html[br-s-scroll="glass"] { --sc-bg: rgba(255,255,255,0.2); --sc-blur: var(--br-filter); --sc-brd: 1px solid rgba(255,255,255,0.4); }
        html[br-s-scroll="gradient"] { --sc-bg: linear-gradient(var(--br-primary), var(--br-accent)); }
        html[br-s-scroll="glare"] { --sc-rad: 4px; }
        html[br-s-scroll="anime"] { --sc-sh: 2px 0 0 var(--br-accent); }
        html[br-s-scroll="sphere"] { --sc-rad: 20px; --sc-sh: inset 2px 2px 5px rgba(255,255,255,0.5), inset -2px -2px 5px rgba(0,0,0,0.5); }
        html[br-s-scroll="galaxy"] { --sc-bg: #000; --sc-brd: 1px solid var(--br-primary); --sc-sh: 0 0 12px var(--br-primary); }
        html[br-s-scroll="holo"] { --sc-bg: transparent; --sc-rad: 0; --sc-bl: 2px solid var(--br-primary); --sc-br: 2px solid var(--br-accent); }
        html[br-s-scroll="glow"] { --sc-sh: 0 0 15px var(--br-primary); }

        html[br-s-ava="glass"] { --av-bg: color-mix(in srgb, var(--br-primary) 15%, rgba(255,255,255,0.1)); --av-blur: var(--br-filter); --av-sh: inset 0 0 0 var(--br-bw) var(--br-border), inset 0 0 10px rgba(255,255,255,0.2); }
        html[br-s-ava="gradient"] { --av-bg: linear-gradient(45deg, var(--br-primary), var(--br-accent)); --av-sh: inset 0 0 0 var(--br-bw) var(--br-border); }
        html[br-s-ava="anime"] { --av-bg: color-mix(in srgb, var(--br-primary) 25%, rgba(var(--br-tint),0.2)); --av-rad: 16px; --av-img-rad: 12px; --av-sh: inset 0 0 0 var(--br-bw) var(--br-border), 4px 4px 0 var(--br-accent); }
        html[br-s-ava="sphere"] { --av-bg: radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--br-primary) 60%, #fff), var(--br-primary), color-mix(in srgb, var(--br-primary) 50%, #000)); --av-sh: inset -3px -3px 6px rgba(0,0,0,0.6), inset 3px 3px 6px rgba(255,255,255,0.4); --av-img-pad: 2px; }
        html[br-s-ava="galaxy"] { --av-bg-c: color-mix(in srgb, var(--br-primary) 15%, #000); --av-img: var(--br-bg-galaxy); --av-sz: 60px 60px; --av-sh: 0 0 20px var(--br-primary), inset 0 0 0 var(--br-bw) var(--br-border); }
        html[br-s-ava="holo"] { --av-bg: color-mix(in srgb, var(--br-primary) 15%, rgba(0,0,0,0.8)); --av-rad: 0; --av-img-rad: 0; --av-clip: polygon(20% 0, 100% 0, 100% 80%, 80% 100%, 0 100%, 0 20%); --av-sh: 0 5px 15px rgba(0,0,0,0.5); }
        html[br-s-ava="glow"] { --av-bg: color-mix(in srgb, var(--br-primary) 15%, transparent); --av-sh: 0 0 20px var(--br-primary), inset 0 0 0 var(--br-bw) var(--br-border); }
        html[br-s-ava="glare"] .avatar::after { content:""; position:absolute; top:0; left:-50%; width:50%; height:100%; background:linear-gradient(90deg,transparent,rgba(255,255,255,0.8),transparent); animation:br-glare 3s infinite; pointer-events:none; }
        html[br-s-ava="glare"] .avatar img { position:relative; z-index:2; padding:2px!important; }

        html[br-s-inp="glass"] { --in-bg: rgba(255,255,255,calc(var(--br-l3) * 0.2)); --in-blur: var(--br-filter); --in-sh: none; }
        html[br-s-inp="gradient"] { --in-bg: linear-gradient(rgba(0,0,0,var(--br-l3)),rgba(0,0,0,var(--br-l3))) padding-box, linear-gradient(45deg,var(--br-primary),var(--br-accent)) border-box; --in-brd: var(--br-bw) solid transparent; }
        html[br-s-inp="glare"] { --in-bg: rgba(0,0,0,var(--br-l3)); --in-sh: inset 0 0 15px rgba(255,255,255,0.1); }
        html[br-s-inp="anime"] { --in-rad: 12px; --in-sh: 4px 4px 0 var(--br-accent); }
        html[br-s-inp="sphere"] { --in-bg: rgba(0,0,0,var(--br-l3)); --in-rad: 40px; --in-sh: inset 3px 3px 8px rgba(0,0,0,0.8), inset -2px -2px 5px rgba(255,255,255,0.1); --in-pad: 8px 14px; }
        html[br-s-inp="galaxy"] { --in-bg-c: rgba(3,3,5,var(--br-l3)); --in-img: var(--br-bg-galaxy); --in-sz: 150px 150px; --in-rad: 12px; --in-sh: 0 0 10px color-mix(in srgb,var(--br-primary) 50%,transparent); }
        html[br-s-inp="holo"] { --in-bg: rgba(0,0,0,var(--br-l3)); --in-rad: 0; --in-clip: polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px); --in-sh: 0 5px 15px rgba(0,0,0,0.5); --in-pad: 8px 14px; }
        html[br-s-inp="glow"] { --in-bg: color-mix(in srgb, var(--br-primary) 30%, transparent); --in-sh: 0 0 15px color-mix(in srgb,var(--br-primary) 40%,transparent), inset 0 0 5px color-mix(in srgb,var(--br-primary) 40%,transparent); }

        html[br-s-prf="glass"] { --lbl-img: linear-gradient(rgba(255,255,255,0.2),rgba(255,255,255,0)); --lbl-blur: var(--br-filter); --lbl-rad: 8px; --lbl-sh: inset 0 0 10px rgba(255,255,255,0.3); }
        html[br-s-prf="gradient"] { --lbl-img: linear-gradient(45deg,rgba(0,0,0,0.2),rgba(255,255,255,0.2)); --lbl-rad: 6px; --lbl-sh: 0 3px 8px rgba(0,0,0,0.4); }
        html[br-s-prf="glare"] { --lbl-rad: 4px; --lbl-sh: none; }
        html[br-s-prf="anime"] { --lbl-rad: 10px; --lbl-sh: 3px 3px 0 rgba(0,0,0,0.4); }
        html[br-s-prf="sphere"] { --lbl-rad: 20px; --lbl-sh: inset -3px -3px 6px rgba(0,0,0,0.4), inset 3px 3px 6px rgba(255,255,255,0.5); }
        html[br-s-prf="galaxy"] { --lbl-img: url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='2' fill='%23fff' opacity='0.8'/%3E%3Ccircle cx='80' cy='40' r='1.5' fill='%23fff' opacity='0.9'/%3E%3Ccircle cx='40' cy='80' r='2' fill='%23fff' opacity='0.7'/%3E%3C/svg%3E"); --lbl-sz: 50px 50px; --lbl-rad: 8px; --lbl-sh: 0 0 10px currentColor; }
        html[br-s-prf="holo"] { --lbl-rad: 0; --lbl-clip: polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px); --lbl-sh: none; }
        html[br-s-prf="glow"] { --lbl-rad: 6px; --lbl-sh: 0 0 12px currentColor, inset 0 0 5px rgba(255,255,255,0.4); }
        html[br-s-prf="glare"] .label{position:relative;overflow:hidden;}
        html[br-s-prf="glare"] .label::after{content:"";position:absolute;top:0;left:-50%;width:15px;height:100%;background:rgba(255,255,255,0.6);animation:br-glare 3s infinite;pointer-events:none;}

        html[br-d="def"] { --dk-blur: blur(20px); --dk-brd: 1px solid var(--br-border); --dk-sh: 0 10px 30px rgba(0,0,0,0.5); --dki-bg: rgba(255,255,255,0.03); --dki-brd: 1px solid rgba(255,255,255,0.05); --dka-sh: 0 5px 15px rgba(var(--br-tint),0.4); }
        html[br-d="glass"] { --dk-bg: rgba(20,20,25,calc(var(--br-l3) * 0.8)); --dk-blur: var(--br-filter); --dk-brd: 1px solid var(--br-border); --dk-sh: 0 10px 30px rgba(0,0,0,0.5); --dki-bg: rgba(255,255,255,0.05); --dki-brd: 1px solid rgba(255,255,255,0.1); --dka-bg: rgba(255,255,255,0.15); --dka-bc: var(--br-border); --dka-sh: 0 8px 20px rgba(0,0,0,0.3); }
        html[br-d="gradient"] { --dk-bg: rgba(0,0,0,var(--br-l3)); --dk-brd: none; --dk-sh: 0 0 0 2px var(--br-border), 0 10px 30px rgba(0,0,0,0.6); --dka-bg: linear-gradient(90deg,var(--br-primary),var(--br-accent),var(--br-primary)); --dka-sz: 200% 100%; --dka-anim: br-bg-shift 3s infinite linear; --dka-sh: 0 5px 15px color-mix(in srgb,var(--br-primary) 40%,transparent); }
        html[br-d="glare"] { --dk-bg: rgba(20,20,20,var(--br-l3)); --dk-brd: 1px solid var(--br-border); --dk-sh: 0 10px 30px rgba(0,0,0,0.5); --dki-brd: 1px solid transparent; --dkt-pos: relative; --dkt-z: 2; }
        html[br-d="glare"] :is(.br-dock-item:hover,.br-dock-gear:hover,.br-active-dock)::after{content:"";position:absolute;top:0;left:-50%;width:20px;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.6),transparent);transform:skewX(-25deg);animation:br-glare 2.5s infinite;pointer-events:none;}
        html[br-d="anime"] { --dk-bg: rgba(var(--br-tint),var(--br-l3)); --dk-brd: 3px solid var(--br-border); --dk-rad: 24px; --dk-sh: 6px 6px 0 var(--br-accent); --dki-brd: 2px solid transparent; --dki-c: #fff; --dka-bg: #fff; --dka-bc: var(--br-border); --dka-c: #111; --dka-tr: translate(-2px,-2px); --dka-sh: 3px 3px 0 var(--br-accent); --dkt-c: #111; --dkt-fw: 900; }
        html[br-d="sphere"] { --dk-bg: rgba(10,10,15,var(--br-l3)); --dk-sh: inset 0 -5px 15px rgba(0,0,0,0.8),inset 0 5px 15px rgba(255,255,255,0.05),0 10px 30px rgba(0,0,0,0.5); --dk-brd: 1px solid rgba(255,255,255,0.05); --dk-pad: 4px; --dka-sh: inset 0 4px 6px rgba(255,255,255,0.4),inset 0 -4px 6px rgba(0,0,0,0.3),0 5px 10px rgba(0,0,0,0.4); --dka-tr: scale(1.05); --dkt-tsh: 0 1px 2px rgba(0,0,0,0.5); }
        html[br-d="galaxy"] { --dk-bg: rgba(3,3,5,var(--br-l3)); --dk-img: var(--br-bg-galaxy); --dk-sz: 150px 150px; --dk-brd: 1px solid var(--br-border); --dk-sh: 0 0 20px color-mix(in srgb,var(--br-primary) 50%,transparent),0 15px 40px rgba(0,0,0,0.9); --dki-brd: 1px solid transparent; --dka-bg: radial-gradient(circle at 50% 0%,color-mix(in srgb,var(--br-primary) 40%,transparent),transparent 70%); --dka-sh: 0 0 15px color-mix(in srgb,var(--br-primary) 80%,transparent),inset 0 1px 1px rgba(255,255,255,0.2); --dka-bc: color-mix(in srgb,var(--br-accent) 80%,transparent); }
        html[br-d="holo"] { --dk-bg: rgba(0,0,0,var(--br-l3)); --dk-brd: none; --dk-bl: 4px solid var(--br-accent); --dk-br: 4px solid var(--br-accent); --dk-clip: polygon(15px 0,100% 0,100% calc(100% - 15px),calc(100% - 15px) 100%,0 100%,0 15px); --dk-rad: 0; --dki-rad: 0; --dka-bg: color-mix(in srgb,var(--br-primary) 20%,transparent); --dka-bc: var(--br-border); --dka-bl: 3px solid var(--br-accent); --dka-clip: polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px); --dkt-tt: uppercase; --dkt-ls: 1px; }
        html[br-d="glow"] { --dk-bg: rgba(10,10,10,var(--br-l3)); --dk-brd: 2px solid var(--br-border); --dk-sh: 0 0 25px color-mix(in srgb,var(--br-primary) 50%,transparent),0 10px 30px rgba(0,0,0,0.8); --dk-rad: var(--br-rad); --dki-brd: 1px solid transparent; --dka-bg: rgba(var(--br-tint),0.2); --dka-bc: var(--br-border); --dka-sh: 0 0 15px var(--br-primary),inset 0 0 8px var(--br-primary); --dka-c: var(--br-primary); --dkt-tsh: 0 0 8px var(--br-primary); }

        html[br-h="glass"] :is(.p-header,.p-nav){background:color-mix(in srgb,var(--br-primary) 15%,rgba(20,20,25,0.4))!important;backdrop-filter:var(--br-filter)!important}
        html[br-h="gradient"] :is(.p-header,.p-nav){background:linear-gradient(45deg,var(--br-primary),var(--br-accent),var(--br-primary))!important;background-size:200% 200%!important;animation:br-bg-shift 6s infinite linear!important;position:relative;z-index:100;} html[br-h="gradient"] .p-nav{border-bottom:none!important;box-shadow:0 10px 25px color-mix(in srgb,var(--br-primary) 40%,transparent)!important}
        html[br-h="glare"] :is(.p-header,.p-nav){background:linear-gradient(180deg,var(--br-primary),color-mix(in srgb,var(--br-primary) 60%,rgba(0,0,0,0.8)))!important;position:relative;overflow:hidden} html[br-h="glare"] :is(.p-header,.p-nav)::after{content:"";position:absolute;top:0;left:-50%;width:40px;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.6),transparent);animation:br-glare 4s infinite cubic-bezier(0.4,0,0.2,1);pointer-events:none} html[br-h="glare"] .p-nav{border-bottom:none!important;box-shadow:0 8px 20px rgba(0,0,0,0.4)!important}
        html[br-h="anime"] :is(.p-header,.p-nav){background:color-mix(in srgb,var(--br-primary) 25%,rgba(var(--br-tint),0.9))!important} html[br-h="anime"] .p-nav{border-bottom:none!important;box-shadow:inset 0 calc(var(--br-bw) * -1) 0 var(--br-primary), 0 6px 0 var(--br-accent)!important;border-radius:0 0 24px 24px!important}
        html[br-h="sphere"] :is(.p-header,.p-nav){background:radial-gradient(ellipse at 50% 0%,color-mix(in srgb,var(--br-primary) 25%,rgba(20,20,25,0.95)),rgba(15,15,20,0.95))!important} html[br-h="sphere"] .p-nav{border-radius:0 0 35px 35px!important;box-shadow:inset 0 -6px 12px rgba(0,0,0,0.8),inset 0 2px 4px rgba(255,255,255,0.1),0 10px 25px rgba(0,0,0,0.5)!important;border:none!important}
        html[br-h="galaxy"] :is(.p-header,.p-nav){background-color:color-mix(in srgb,var(--br-primary) 12%,#030305)!important;background-image:var(--br-bg-galaxy),linear-gradient(180deg, color-mix(in srgb, var(--br-accent) 30%, transparent) 0%, color-mix(in srgb,var(--br-primary) 12%,#030305) 100%)!important;background-size:200px 200px, 100% 100%!important} html[br-h="galaxy"] .p-nav{border-bottom:none!important;box-shadow:inset 0 calc(var(--br-bw) * -1) 0 color-mix(in srgb,var(--br-primary) 50%,transparent),0 10px 30px color-mix(in srgb,var(--br-primary) 30%,transparent)!important}
        html[br-h="holo"] :is(.p-header,.p-nav){background-color:color-mix(in srgb,var(--br-primary) 15%,#08080a)!important;background-image:linear-gradient(color-mix(in srgb,var(--br-primary) 20%,transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb,var(--br-primary) 20%,transparent) 1px, transparent 1px)!important;background-size:30px 30px!important} html[br-h="holo"] .p-nav{border-bottom:none!important;box-shadow:inset 3px 0 0 var(--br-accent), inset -3px 0 0 var(--br-accent), inset 0 calc(var(--br-bw) * -1) 0 var(--br-primary)!important;}
        html[br-h="glow"] :is(.p-header,.p-nav){background:radial-gradient(circle at 50% -50%,color-mix(in srgb,var(--br-primary) 35%,rgba(var(--br-tint),0.9)),rgba(var(--br-tint),0.95))!important} html[br-h="glow"] .p-nav{border-bottom:none!important;box-shadow:inset 0 calc(var(--br-bw) * -1) 0 var(--br-primary), 0 10px 30px color-mix(in srgb,var(--br-primary) 50%,transparent)!important}
        @keyframes br-dyn-pop{0%{max-width:0;opacity:0;margin-left:0;margin-right:0;padding-left:0;padding-right:0;transform:scale(0.5)}100%{max-width:250px;opacity:1;transform:scale(1)}}
        @keyframes br-sla-pop{0%{opacity:0;transform:translateY(5px) scale(0.9)}100%{opacity:1;transform:translateY(0) scale(1)}}
        .br-sla-item{display:inline-flex;align-items:center;padding:1px 5px;font-size:10px;font-weight:800;border-radius:5px;margin-left:6px;position:relative;overflow:hidden;white-space:nowrap;flex-shrink:0;animation:br-sla-pop var(--br-speed) var(--br-ease) backwards}
        html[br-sla-s="glass"] .br-sla-item{background:color-mix(in srgb,currentColor 15%,transparent);border:1px solid color-mix(in srgb,currentColor 30%,transparent);backdrop-filter:blur(5px)}html[br-sla-s="glass"] .br-sla-item::before{content:"";position:absolute;left:0;bottom:0;height:100%;width:var(--sla-perc);background:color-mix(in srgb,currentColor 20%,transparent);z-index:-1;transition:width 0.5s ease}
        html[br-sla-s="line"] .br-sla-item{background:transparent;border-bottom:2px solid currentColor;border-radius:0;padding:2px 4px}html[br-sla-s="line"] .br-sla-item::after{content:"";position:absolute;left:0;bottom:-2px;height:2px;width:var(--sla-perc);background:#fff;opacity:0.5;transition:width 0.5s ease}
        html[br-sla-s="text"] .br-sla-item{background:transparent;padding:0;text-shadow:0 0 5px color-mix(in srgb,currentColor 50%,transparent)}
        html[br-sla-s="ribbon"] .br-sla-item{background:currentColor;color:#000!important;border-radius:0;clip-path:polygon(10px 0,100% 0,100% 100%,0 100%,10px 50%);padding-left:15px}
        @keyframes br-badge-pop{0%{max-width:0;opacity:0;margin-left:0;transform:scale(0.5)}100%{max-width:24px;opacity:1;margin-left:4px;transform:scale(1)}}.br-user-badge{display:inline-flex;align-items:center;overflow:hidden;animation:br-badge-pop var(--br-speed) var(--br-ease) backwards}
        @keyframes s-own1{100%{transform:rotate(360deg)}}@keyframes s-own2{100%{transform:rotate(-360deg)}}@keyframes p-own{0%,100%{transform:scale(1)}50%{transform:scale(1.15)}}@keyframes m-spin1{100%{transform:rotate(360deg)}}@keyframes m-spin2{100%{transform:rotate(-360deg)}}@keyframes m-pulse{0%,100%{transform:scale(0.9);opacity:0.8}50%{transform:scale(1.15);opacity:1}}@keyframes l5-s1{100%{transform:rotate(360deg)}}@keyframes l5-s2{100%{transform:rotate(-360deg)}}@keyframes l5-p{0%,100%{transform:scale(0.85)}50%{transform:scale(1.15)}}@keyframes s4a{100%{transform:rotate(360deg)}}@keyframes s4b{100%{transform:rotate(-360deg)}}@keyframes p4{0%,100%{transform:scale(1);filter:brightness(1)}50%{transform:scale(1.15);filter:brightness(1.5)}}@keyframes l3-spin1{100%{transform:rotate(360deg)}}@keyframes l3-pulse{0%,100%{transform:scale(0.8)}50%{transform:scale(1.2)}}@keyframes l2-s1{100%{transform:rotate(360deg)}}@keyframes l2-s2{100%{transform:rotate(-360deg)}}@keyframes l2-p{50%{fill:#b533ff}}@keyframes l1-s{100%{transform:rotate(360deg)}}@keyframes l1-p{0%,100%{opacity:0.3;transform:scale(0.8)}50%{opacity:1;transform:scale(1.1)}}
        @keyframes br-skeleton { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
        @keyframes br-ripple-effect { to { transform: scale(4); opacity: 0; } }
        @keyframes br-stagger-fade { 0% { opacity: 0; transform: translateY(15px); } 100% { opacity: 1; transform: translateY(0); } }
        .br-skeleton-box { background: linear-gradient(90deg, rgba(255,255,255,0.03) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.03) 75%); background-size: 400% 100%; animation: br-skeleton 1.5s infinite linear; border-radius: 8px; }
        .br-ripple { position: absolute; border-radius: 50%; transform: scale(0); animation: br-ripple-effect 0.6s linear; background-color: rgba(255, 255, 255, 0.3); pointer-events: none; }
        .br-stagger-list > div { opacity: 0; animation: br-stagger-fade 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .br-stagger-list > div:nth-child(1) { animation-delay: 0.05s; } .br-stagger-list > div:nth-child(2) { animation-delay: 0.10s; } .br-stagger-list > div:nth-child(3) { animation-delay: 0.15s; } .br-stagger-list > div:nth-child(4) { animation-delay: 0.20s; } .br-stagger-list > div:nth-child(5) { animation-delay: 0.25s; } .br-stagger-list > div:nth-child(6) { animation-delay: 0.30s; } .br-stagger-list > div:nth-child(7) { animation-delay: 0.35s; } .br-stagger-list > div:nth-child(8) { animation-delay: 0.40s; } .br-stagger-list > div:nth-child(9) { animation-delay: 0.45s; } .br-stagger-list > div:nth-child(10) { animation-delay: 0.50s; } .br-stagger-list > div:nth-child(11) { animation-delay: 0.55s; } .br-stagger-list > div:nth-child(12) { animation-delay: 0.60s; } .br-stagger-list > div:nth-child(n+13) { animation-delay: 0.65s; }
        `;
        return css + ptCSS;
    }
}
     class UIHelpers {
        static fx = 'display:flex;';
        static fxC = 'display:flex;align-items:center;';
        static fxB = 'display:flex;justify-content:space-between;align-items:center;';
        static fxCol = 'display:flex;flex-direction:column;';
        static tGrad = 'background:linear-gradient(90deg,#fff,var(--br-primary));-webkit-background-clip:text;-webkit-text-fill-color:transparent;';

        static ICONS = {
            search: '<i class="bx bx-search" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:16px;color:#888;"></i>',
            eye: '<i class="bx bx-show" style="flex-shrink:0;font-size:16px;"></i>',
            doc: '<i class="bx bx-file" style="font-size:18px;color:#fff;"></i>',
            copy_sm: '<i class="bx bx-copy" style="font-size:14px;margin-right:6px;"></i>'
        };
        static hModalHead(title) {
            return `<div class="br-header"><div class="br-title"><span style="${this.tGrad}">${title}</span></div><button class="br-btn-close">✕</button></div>`;
        }

        static loader(size = 16, color = 'currentColor') {
            return `<i class="bx bx-loader-alt bx-spin" style="font-size:${size}px;color:${color};flex-shrink:0;"></i>`;
        }

        static skeleton(width = '100%', height = '20px', borderRadius = '8px', style = '') {
            return `<div class="br-skeleton-box" style="width:${width};height:${height};border-radius:${borderRadius};${style}"></div>`;
        }

        static skeletonCard() {
            return `<div style="background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);border-radius:14px;padding:15px;display:flex;flex-direction:column;gap:10px;"><div style="display:flex;align-items:center;gap:10px;">${this.skeleton('40px', '40px', '50%')}<div style="display:flex;flex-direction:column;gap:6px;flex:1;">${this.skeleton('60%', '12px')} ${this.skeleton('40%', '10px')}</div></div>${this.skeleton('100%', '8px')} ${this.skeleton('80%', '8px')}<div style="display:flex;justify-content:space-between;margin-top:5px;">${this.skeleton('30%', '25px', '8px')} ${this.skeleton('30%', '25px', '8px')}</div></div>`;
        }

        static getXFData() {
            const fd = new FormData();
            const token = document.querySelector('input[name="_xfToken"]');
            if (token) fd.append('_xfToken', token.value);
            fd.append('_xfRequestUri', window.location.pathname + window.location.search);
            fd.append('_xfWithData', 1);
            fd.append('_xfResponseType', 'json');
            return fd;
        }

        static hTitle(text, extra = '', cText = '#fff', cBar = 'var(--br-primary)') {
            return `<div class="br-s-head"><div class="br-s-head-l"><div class="br-s-bar" style="background:${cBar};box-shadow:0 0 8px ${cBar}"></div><span class="br-s-title" style="color:${cText}">${text}</span></div>${extra}</div>`;
        }
        static hToggle(txt, id, checked) {
            return `<div class="br-row"><span class="br-txt">${txt}</span><label class="br-toggle"><input type="checkbox" id="${id}" ${checked ? 'checked' : ''}><span class="br-slider"></span></label></div>`;
        }
        static hSel(txt, id, optsHtml, w = '120px') {
            return `<div class="br-row"><span class="br-txt">${txt}</span><select id="${id}" class="br-select" style="width:${w}">${optsHtml}</select></div>`;
        }
        static hRange(txt, id, val, min, max, step = 1, ext = '') {
            return `<div class="br-row" style="margin-top:10px"><span class="br-txt">${txt}</span></div><input type="range" id="${id}" value="${val}" min="${min}" max="${max}" step="${step}" class="br-range" ${ext}>`;
        }
        static genOpts(arr, sel) {
            return arr.map(x => `<option value="${x[0]}" ${sel === x[0] ? 'selected' : ''}>${x[1]}</option>`).join('');
        }
        static hFaq(q, a) {
            return `<div class="br-faq-item"><div class="br-faq-head">${q} <span class="br-arrow">▼</span></div><div class="br-faq-body">${a}</div></div>`;
        }
        static addPageAction(id, html, onClick) {
            let act = document.querySelector('.p-title-pageAction');
            if (!act) {
                const titleWrap = document.querySelector('.p-title');
                if (!titleWrap) return;
                act = Utils.createEl('div', { className: 'p-title-pageAction' });
                titleWrap.appendChild(act);
            }
            if (document.getElementById(id)) return;

            const b = Utils.createEl('button', {
                id: id,
                className: 'button button--primary',
                html: html,
                style: { marginRight: '10px', height: '36px', lineHeight: '34px', padding: '0 16px', fontSize: '13px', borderRadius: 'var(--br-rad)', display: 'inline-flex', alignItems: 'center', transition: 'var(--br-speed)', cursor: 'pointer', fontWeight: '600', border: 'none', color: '#fff', animation: 'br-dyn-pop var(--br-speed) var(--br-ease) backwards', overflow: 'hidden', whiteSpace: 'nowrap' },
                onclick: (e) => { e.preventDefault(); onClick(); }
            });

            if (act.firstChild) act.insertBefore(b, act.firstChild);
            else act.appendChild(b);
        }
    }

    class BaseDB {
        static _pendingGETs = {};

        static request(baseUrl, path = '', method = 'GET', body = null, retries = 2) {
            const url = `${baseUrl}${path}.json`;
            if (method === 'GET' && this._pendingGETs[url]) return this._pendingGETs[url];

            const reqPromise = (async () => {
                for (let i = 0; i <= retries; i++) {
                    try {
                        const res = await new Promise((resolve, reject) => {
                            const req = {
                                method, url, timeout: 8000,
                                data: body !== null ? JSON.stringify(body) : null,
                                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                                onload: r => (r.status >= 200 && r.status < 300) ? resolve(r) : reject(),
                                onerror: reject, ontimeout: reject
                            };
                            if (typeof GM_xmlhttpRequest !== 'undefined') GM_xmlhttpRequest(req);
                            else if (typeof GM !== 'undefined' && GM.xmlHttpRequest) GM.xmlHttpRequest(req);
                            else fetch(url, { method, headers: req.headers, body: req.data })
                                .then(r => r.ok ? r.text().then(t => resolve({ responseText: t })) : reject()).catch(reject);
                        });
                        if (method === 'DELETE') return true;
                        try { return JSON.parse(res.responseText); } catch { return null; }
                    } catch (e) {
                        if (i === retries) {
                            if (method === 'GET') throw new Error('DB/Net Error');
                            return null;
                        }
                        await new Promise(r => setTimeout(r, 1000));
                    }
                }
            })();

            if (method === 'GET') {
                this._pendingGETs[url] = reqPromise;
                reqPromise.finally(() => delete this._pendingGETs[url]);
            }
            return reqPromise;
        }
    }

    class ModDB {
        static get(p = '') { return BaseDB.request(API_ENDPOINTS.modDB, p); }
        static put(p, d) { return BaseDB.request(API_ENDPOINTS.modDB, p, 'PUT', d); }
        static patch(p, d) { return BaseDB.request(API_ENDPOINTS.modDB, p, 'PATCH', d); }
        static post(p, d) { return BaseDB.request(API_ENDPOINTS.modDB, p, 'POST', d); }
        static delete(p) { return BaseDB.request(API_ENDPOINTS.modDB, p, 'DELETE'); }
    }

    class DB {
        static _syncTimeouts = {};
        static _syncQueue = {};

        static get(p = '') { return BaseDB.request(API_ENDPOINTS.mainDB, p); }
        static post(p, d) { return BaseDB.request(API_ENDPOINTS.mainDB, p, 'POST', d); }
        static delete(p) { return BaseDB.request(API_ENDPOINTS.mainDB, p, 'DELETE'); }

        static put(p, d) {
            if (p.includes('/cloud_sync/') && GM_getValue('autoSync', true) === false) return Promise.resolve();
            return BaseDB.request(API_ENDPOINTS.mainDB, p, 'PUT', d);
        }

        static patch(p, d) {
            if (p.includes('/cloud_sync/') && GM_getValue('autoSync', true) === false) return Promise.resolve();

            if (p.includes('/cloud_sync/')) {
                return new Promise(resolve => {
                    this._syncQueue[p] = Object.assign({}, this._syncQueue[p] || {}, d);
                    clearTimeout(this._syncTimeouts[p]);

                    this._syncTimeouts[p] = setTimeout(() => {
                        const mergedData = this._syncQueue[p];
                        delete this._syncQueue[p];
                        BaseDB.request(API_ENDPOINTS.mainDB, p, 'PATCH', mergedData).then(resolve);
                    }, 1500);
                });
            }
            return BaseDB.request(API_ENDPOINTS.mainDB, p, 'PATCH', d);
        }
    }

    class SecurityGate {
        static _isValid = false;
        static _lockKey = 'br_sec_v3';

        static async verify(user) {
            // Ban check disabled
            this._isValid = true;
            return true;
        }
        static async verify_disabled(user) {
            if (!user || user === 'Guest') {
                this._isValid = true;
                return true;
            }
            const su = user.replace(/[.#$\[\]]/g, '');

            try {
                if (typeof Interface !== 'undefined' && Interface.prototype.initGallery && !Interface.prototype.initGallery.toString().includes('API_ENDPOINTS.techDB')) {
                    this._isValid = false;
                    this.renderLockScreen('Нарушена целостность скрипта (Удален источник данных галереи).<br>Модификация кода запрещена.');
                    return false;
                }
                if (typeof TemplateManager !== 'undefined' && !TemplateManager.load.toString().includes('API_ENDPOINTS.shablonDB')) {
                    this._isValid = false;
                    this.renderLockScreen('Нарушена целостность скрипта (Удален источник данных шаблонов).<br>Модификация кода запрещена.');
                    return false;
                }
            } catch(e) {}

            try {
                const banCheck = await ModDB.get(`/bans/${su}`);
                if (banCheck) {
                    this._isValid = false;
                    this.renderLockScreen('Ваш доступ к скрипту заблокирован администратором.');
                    return false;
                }

                const killswitch = await DB.get('/chat/min_version');
                const curVer = typeof GM_info !== 'undefined' ? GM_info.script.version : 'unknown';

                if (killswitch && this.compareVer(killswitch, curVer) > 0) {
                    let warnTime = Number(GM_getValue('br_update_warn_time', 0));
                    if (warnTime === 0) {
                        warnTime = Date.now();
                        GM_setValue('br_update_warn_time', warnTime);
                    }

                    const timePassed = Date.now() - warnTime;
                    const timeLimit = 3 * 24 * 3600 * 1000;
                    const updateLink = 'https://update.greasyfork.org/scripts/565549/%E2%9C%A8%20Black%20Russia%20Style%20Forum.user.js';

                    if (timePassed > timeLimit) {
                        this._isValid = false;
                        this.renderLockScreen(`Срок поддержки версии ${curVer} истек.<br>Обязательно обновитесь до ${killswitch}.`, updateLink);
                        return false;
                    } else {
                        const daysLeft = Math.ceil((timeLimit - timePassed) / (24 * 3600 * 1000));
                        setTimeout(() => {
                            if (typeof Utils !== 'undefined' && Utils.notify) {
                                Utils.notify(`Доступно обновление! До просрочки версии: ${daysLeft} дн.`, 'error');
                            }
                        }, 4000);
                    }
                } else {
                    GM_setValue('br_update_warn_time', 0);
                }

                this._isValid = true;
                return true;
            } catch (err) {
                const offlineGrace = Number(GM_getValue(this._lockKey, 0));
                if (offlineGrace > 0 && (Date.now() - offlineGrace < 86400000 * 3)) {
                    this._isValid = true;
                    return true;
                }
                this._isValid = false;
                this.renderLockScreen('Связь с сервером нарушена.<br>Автономный режим истек.');
                return false;
            }
        }

        static compareVer(a, b) {
            let pa = a.split('.').map(Number), pb = b.split('.').map(Number);
            for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
                let na = pa[i] || 0, nb = pb[i] || 0;
                if (na > nb) return 1;
                if (nb > na) return -1;
            }
            return 0;
        }

        static renderLockScreen(reason, updateUrl = null) {
            document.querySelectorAll('.br-ui, .br-dock, .br-floating-dock').forEach(el => el.remove());
            const m = document.createElement('div');
            m.id = 'br-sec-block';
            m.style.cssText = 'position:fixed;inset:0;background:radial-gradient(circle at center, #1a1a24, #000);z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-family:var(--br-font, sans-serif);text-align:center;padding:20px;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);';
            const aLink = APP_CONFIG.vk_link;

            let mainAction = updateUrl
                ? `<a href="${updateUrl}" style="background:linear-gradient(135deg, #10b981, #059669);color:#fff;border:none;border-radius:14px;padding:16px;font-size:13px;font-weight:900;cursor:pointer;text-transform:uppercase;letter-spacing:1px;box-shadow:0 8px 20px rgba(16,185,129,0.3);transition:0.2s;text-decoration:none;" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">Скачать обновление</a>`
                : `<button onclick="location.reload()" style="background:linear-gradient(135deg, #ff3333, #aa0000);color:#fff;border:none;border-radius:14px;padding:16px;font-size:13px;font-weight:900;cursor:pointer;text-transform:uppercase;letter-spacing:1px;box-shadow:0 8px 20px rgba(255,50,50,0.3);transition:0.2s;" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">Повторить попытку</button>`;

            m.innerHTML = `<div style="width:100%;max-width:420px;background:rgba(20,20,25,0.9);border:1px solid rgba(255,50,50,0.3);border-radius:24px;padding:40px 30px;box-shadow:0 30px 60px rgba(0,0,0,0.9), 0 0 40px rgba(255,50,50,0.1);position:relative;overflow:hidden;animation:br-unfold 0.5s cubic-bezier(0.2,0.8,0.2,1);"><div style="position:absolute;top:0;left:0;width:100%;height:4px;background:linear-gradient(90deg, transparent, #ff3333, transparent);"></div><div style="width:80px;height:80px;background:rgba(255,50,50,0.1);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;border:2px solid rgba(255,50,50,0.3);box-shadow:0 0 20px rgba(255,50,50,0.2);"><svg style="width:40px;height:40px;stroke:#ff5555;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg></div><h2 style="font-size:22px;font-weight:900;margin:0 0 15px;text-transform:uppercase;letter-spacing:1px;background:linear-gradient(90deg, #fff, #ffaaaa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">Доступ ограничен</h2><p style="font-size:14px;color:#aaa;line-height:1.6;margin:0 0 25px;padding:0 10px;">${reason}</p><div style="display:flex;flex-direction:column;gap:12px;">${mainAction}<a href="${aLink}" target="_blank" style="background:rgba(255,255,255,0.05);color:#ddd;border:1px solid rgba(255,255,255,0.1);border-radius:14px;padding:16px;font-size:12px;font-weight:800;cursor:pointer;text-transform:uppercase;letter-spacing:0.5px;text-decoration:none;transition:0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.1)';this.style.color='#fff';" onmouseout="this.style.background='rgba(255,255,255,0.05)';this.style.color='#ddd';">Связаться с автором</a></div></div>`;
            (document.body || document.documentElement).appendChild(m);
        }
    }

    class Interface {
        constructor(state, theme) { this.state = state; this.theme = theme; this.ready = false; }
        init() {
            if (this.ready) return;
            this.createDock();
            this.initChat();
            this.createPanel();
            this.initScroll();
            this.initAdaptiveDock();
            this.initSLA();
            this.initFastMove();
            this.initBinder();
            this.initImgbbUploader();
            this.initSignatures();
            this.initTooltipSignature();
            this.initCuratorMenu();
            this.checkFirstLaunch();
            this.checkAdminMessages();
            let updateTimer = null;
            const triggerSafeUpdate = () => {
                if (updateTimer) return;
                updateTimer = setTimeout(() => {
                    updateTimer = null;
                    requestAnimationFrame(() => {
                        this.initBinder();
                        this.initImgbbUploader();
                        this.initBioChecker();
                        this.initCuratorMenu();
                        this.initTooltipSignature();
                        this.initSignatures();
                        this.initSLA();
                        if (this.renderBadges) this.renderBadges();

                        if (this.lazyObserver) {
                            document.querySelectorAll('.structItem:not(.br-lazy-loaded)').forEach(el => {
                                if (!el.dataset.brLazy) { el.dataset.brLazy = '1'; this.lazyObserver.observe(el); }
                            });
                        }
                    });
                }, 150);
            };

            const jq = window.jQuery || (typeof $ !== 'undefined' && $.fn ? $ : null);
            if (jq) {
                jq(document).on('xf:reinit xf:action-overlay xf:page-load-complete xf:layout', () => {
                    clearTimeout(updateTimer);
                    updateTimer = null;
                    triggerSafeUpdate();
                });
            }

            const observer = new MutationObserver((mutations) => {
                const trigger = mutations.some(m => Array.from(m.addedNodes).some(n =>
                    n.nodeType === 1 && (n.matches('form, .message, .structItem, .overlay-container, .fr-box, .memberTooltip') || n.querySelector('.message, .structItem, .fr-box, .memberTooltip'))
                ));
                if (trigger) triggerSafeUpdate();
            });

            const st = this.state.get();
            if (st.binderEnabled || st.imgbbEnabled || st.curatorMenu || st.sigsEnabled || st.bioCheckEnabled || st.slaTimer) {
                const watchTarget = document.body;
                observer.observe(watchTarget, { childList: true, subtree: true });
            }

            document.addEventListener('visibilitychange', () => {
                (document.body || document.documentElement).setAttribute('data-hidden', document.hidden);
            });

            let skipLazy = false;
            if (window.performance && performance.getEntriesByType) {
                const nav = performance.getEntriesByType('navigation')[0];
                if (nav && (nav.type === 'reload' || nav.type === 'back_forward')) {
                    skipLazy = true;
                }
            }

            document.addEventListener('mousedown', (e) => {
                const btn = e.target.closest('.br-btn-save, .br-btn-reset, .br-btn-outline, .br-action-btn-new, .br-cat-btn, .button');
                if (btn) {
                    if (btn.style.pointerEvents === 'none' || btn.disabled) return;
                    this.haptic();
                    const ripple = document.createElement('span');
                    ripple.classList.add('br-ripple');
                    btn.style.position = btn.style.position === 'static' ? 'relative' : btn.style.position;
                    btn.style.overflow = 'hidden';
                    const rect = btn.getBoundingClientRect();
                    const diameter = Math.max(rect.width, rect.height);
                    const radius = diameter / 2;
                    ripple.style.width = ripple.style.height = `${diameter}px`;
                    ripple.style.left = `${e.clientX - rect.left - radius}px`;
                    ripple.style.top = `${e.clientY - rect.top - radius}px`;
                    if(btn.classList.contains('br-btn-reset') || btn.style.color === 'rgb(255, 85, 85)') {
                        ripple.style.backgroundColor = 'rgba(255, 50, 50, 0.3)';
                    } else if(btn.classList.contains('br-btn-outline')) {
                        ripple.style.backgroundColor = 'color-mix(in srgb, var(--br-primary) 30%, transparent)';
                    }
                    btn.appendChild(ripple);
                    setTimeout(() => ripple.remove(), 600);
                }
            });

            if ('IntersectionObserver' in window && !skipLazy && this.state.get().animEnabled) {
                document.documentElement.setAttribute('data-lazy', '1');
                this.lazyObserver = new IntersectionObserver((entries, obs) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('br-lazy-loaded');
                            obs.unobserve(entry.target);
                        }
                    });
                }, { rootMargin: '800px 0px' });
                const wh = window.innerHeight || document.documentElement.clientHeight;
                document.querySelectorAll('.structItem').forEach(item => {
                    item.dataset.brLazy = '1';
                    const rect = item.getBoundingClientRect();
                    if (rect.top < wh + 500) {
                        item.classList.add('br-lazy-loaded');
                    } else {
                        this.lazyObserver.observe(item);
                    }
                });
            }

            this.ready = true;
        }
        checkFirstLaunch(retry = 0) {
            const installed = GM_getValue('br_installed', false);
            const savedVer = GM_getValue('br_version', '0.0.0');
            const currentVer = typeof GM_info !== 'undefined' ? GM_info.script.version : 'unknown';

            if (installed && savedVer === currentVer) return;

            const user = Utils.getUser();
        if (user === 'Guest') {
            if (retry < 10) setTimeout(() => this.checkFirstLaunch(retry + 1), 2000);
            return;
        }

        if (!localStorage.getItem('br_chat_id')) {
            if (retry < 15) setTimeout(() => this.checkFirstLaunch(retry + 1), 2000);
            return;
        }

        const platform = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ? 'Mobile' : 'PC';
            const os = navigator.platform || 'Unknown';
            const res = `${window.screen.width}x${window.screen.height}`;
            const time = new Date().toLocaleString('ru-RU');

            const uid = Utils.getUid();
            let msg = '';
            if (!installed) {
                msg = `#NEW_USER\n<b>✨ НОВАЯ УСТАНОВКА</b>\n\n👤 <b>Ник:</b> <code>${user}</code>\n🔑 <b>UID:</b> <code>${uid}</code>\n🕒 <b>Дата:</b> <code>${time}</code>\n📱 <b>Тип:</b> <code>${platform}</code>\n💻 <b>Система:</b> <code>${os}</code>\n🖥 <b>Экран:</b> <code>${res}</code>\n⚙️ <b>Версия:</b> <code>${currentVer}</code>`;
                GM_setValue('br_installed', true);
            } else if (savedVer !== currentVer) {
                msg = `#UPDATE\n<b>🆙 ОБНОВЛЕНИЕ</b>\n\n👤 <b>Ник:</b> <code>${user}</code>\n🔑 <b>UID:</b> <code>${uid}</code>\n⚙️ <b>Версия:</b> <code>${savedVer} ➝ ${currentVer}</code>\n🕒 <b>Дата:</b> <code>${time}</code>\n📱 <b>Устройство:</b> <code>${platform} (${os})</code>`;
            }

            if (msg) {
                Utils.tgLog(msg);
                GM_setValue('br_version', currentVer);
            }
        }
        initBioChecker() {
            if (!this.state.get().bioCheckEnabled) return;
            if (!window.location.pathname.includes('/forums/')) return;
            const isBio = /биографии/i.test(document.title) || window.location.href.includes('roleplay-biografii') || !!(document.querySelector('.p-breadcrumbs') && document.querySelector('.p-breadcrumbs').textContent.toLowerCase().includes('биографии'));
            if (!isBio) return;
            let act = document.querySelector('.p-title-pageAction');
            if (!act) {
                const titleWrap = document.querySelector('.p-title');
                if (!titleWrap) return;
                act = document.createElement('div');
                act.className = 'p-title-pageAction';
                titleWrap.appendChild(act);
            }
            UIHelpers.addPageAction('br-bio-btn', '<span style="font-size:16px;margin-right:6px">📖</span> Анализ БИО', () => this.runBioAnalysis());
        }

        runBioAnalysis() {
            const p = document.querySelector('.message-body .bbWrapper');
            if (!p) return Utils.notify('Текст не найден', 'error');
            const t = p.innerText.trim(),
                  w = t.split(/\s+/).filter(x => x.length > 1).length,
                  sNodes = p.querySelectorAll('span[style*="font-family"]'),
                  s = sNodes.length ? sNodes[0] : null,
                  ff = s ? s.style.fontFamily : 'Стандарт',
                  fs = s ? parseInt(s.style.fontSize) || 15 : 15;

            const title = document.querySelector('.p-title-value')?.textContent || '',
                  titleOk = /Биография\s*[-|]\s*[А-Яа-яЁёA-Za-z0-9_ ]+/i.test(title),
                  imgOk = p.querySelectorAll('img').length > 0;

            const reqs = [
                { n: 'Имя', r: /имя/i },
                { n: 'Пол', r: /пол\s*:/i },
                { n: 'Возраст', r: /возраст/i },
                { n: 'Национальность', r: /национальность/i },
                { n: 'Образование', r: /образование/i },
                { n: 'Внешность', r: /внешност/i },
                { n: 'Характер', r: /характер/i },
                { n: 'Детство', r: /детство/i },
                { n: 'Настоящее время', r: /настоящее\s*время/i }
            ];
            const miss = reqs.filter(x => !x.r.test(t)).map(x => x.n);

            const h = UIHelpers.hModalHead('АНАЛИЗ БИОГРАФИИ'),
                  c = `<div class="br-content" style="padding:20px;font-size:13px;color:#ddd;line-height:1.6;" id="br-bio-res"><div style="text-align:center;padding:20px;">${UIHelpers.loader(30, 'var(--br-primary)')}<div style="margin-top:10px;color:#888;">Анализ текста...</div></div></div>`,
                  { close: cl, modal: m } = this.buildModal('br-bio-modal', '450px', '', h, c),
                  r = m.querySelector('#br-bio-res');

            const chunks = t.match(/.{1,9000}/g) || [];
            Promise.all(chunks.map(chunk => {
                const fdChunk = new URLSearchParams();
                fdChunk.append('text', chunk);
                return fetch('https://speller.yandex.net/services/spellservice.json/checkText', { method: 'POST', body: fdChunk })
                    .then(res => res.ok ? res.json() : []);
            }))
            .then(results => {
                const d = results.flat();
                let eH = '';
                if (d.length > 0) {
                    eH = `<div style="margin-top:10px;color:#ff5555;font-weight:bold;">Ошибок (показано до 15): ${d.length}</div><div style="max-height:150px;overflow-y:auto;background:rgba(0,0,0,0.2);padding:10px;border-radius:10px;margin-top:5px;scrollbar-width:thin;">`;
                    d.slice(0, 15).forEach(e => {
                        eH += `<div style="margin-bottom:5px;border-bottom:1px solid rgba(255,255,255,0.05);padding-bottom:5px;"><s>${Utils.escapeHTML(e.word)}</s> ➝ <b style="color:#4ade80">${Utils.escapeHTML(e.s[0] || '?')}</b></div>`;
                    });
                    if (d.length > 15) eH += `<div style="color:#aaa;">И еще ${d.length - 15}...</div>`;
                    eH += `</div>`;
                } else eH = `<div style="margin-top:10px;color:#4ade80;font-weight:bold;">Ошибок не найдено!</div>`;

                const wc = (w >= 200 && w <= 600) ? '#4ade80' : '#ff5555',
                      fc = (ff.includes('Times') || ff.includes('Verdana')) ? '#4ade80' : '#ff5555',
                      sc = (fs >= 15) ? '#4ade80' : '#ff5555',
                      tc = titleOk ? '#4ade80' : '#ff5555',
                      ic = imgOk ? '#4ade80' : '#ff5555',
                      mc = miss.length === 0 ? '#4ade80' : '#ff5555';

                r.innerHTML = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:15px;background:rgba(255,255,255,0.05);padding:10px;border-radius:10px;"><div style="color:${tc}">Заголовок: ${titleOk ? '✅' : '❌'}</div><div style="color:${ic}">Фото: ${imgOk ? '✅' : '❌'}</div><div style="color:${wc}">Слов: ${w} (200-600)</div><div style="color:${mc}">Форма: ${miss.length === 0 ? '✅' : '❌ (нет пунктов)'}</div><div style="color:${fc}">Шрифт: ${Utils.escapeHTML(ff.replace(/['"]/g, '').substring(0, 12))}</div><div style="color:${sc}">Размер: ${fs}px (мин 15)</div></div>${miss.length > 0 ? `<div style="color:#ff5555;font-size:11px;margin-bottom:10px;">Нет пунктов: ${miss.join(', ')}</div>` : ''}${eH}`;
            }).catch(() => {
                if (r) r.innerHTML = '<div style="color:#ff5555;text-align:center;">Ошибка соединения с Yandex Speller</div>';
            });
        }

                highlightThreadData() {
            if (!window.location.pathname.includes('/threads/') || window.location.pathname.includes('/page-')) return;

            if (!document.getElementById('br-hl-style')) {
                const st = document.createElement('style');
                st.id = 'br-hl-style';
                st.innerHTML = '.br-hl-nick,.br-hl-date{background:color-mix(in srgb,var(--br-primary) 10%,transparent)!important;color:var(--br-primary)!important;border-radius:4px;padding:2px 4px;font:inherit!important;filter:brightness(1.5);transition:0.2s}.br-hl-nick{cursor:pointer}.br-hl-nick:hover{background:color-mix(in srgb,var(--br-primary) 25%,transparent)!important;color:#fff!important;filter:brightness(1.5) drop-shadow(0 0 8px var(--br-primary))}.br-hl-date{background:color-mix(in srgb,var(--br-accent) 10%,transparent)!important;color:var(--br-accent)!important;filter:brightness(1.5)}';
                (document.head || document.documentElement).appendChild(st);
            }
            const wrappers = document.querySelectorAll('.message-body .bbWrapper:not(.br-hl-processed)');
            if (wrappers.length === 0) return;

            const nickRegex = /(^|[^A-Za-z])(([A-Z][a-z]+)(_|\s)([A-Z][a-z]+))(?=[^A-Za-z]|$)/g;
            const dateRegexNum = /\b(\d{1,2}[\.\/\-]\d{1,2}[\.\/\-]\d{2,4})\b/g;
            const dateRegexText = /(^|[^\p{L}\d])(\d{1,2}\s*(?:янв|фев|мар|апр|ма[йя]|июн|июл|авг|сен|окт|ноя|дек)[а-я]*\s*\d{2,4})(?=[^\p{L}\d]|$)/gui;

            wrappers.forEach(wrapper => {
                wrapper.classList.add('br-hl-processed');
                const walker = document.createTreeWalker(wrapper, NodeFilter.SHOW_TEXT, null, false);
                const textNodes = [];
                let node;
                while (node = walker.nextNode()) {
                    if (node.parentNode.tagName === 'A' || node.parentNode.closest('.br-hl-nick') || node.parentNode.closest('.br-hl-date')) continue;
                    textNodes.push(node);
                }

                textNodes.forEach(n => {
                    const originalContent = n.nodeValue;
                    if (!originalContent.trim()) return;

                    let content = originalContent.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                    let newContent = content.replace(nickRegex, (match, p1, p2, p3, p4, p5) => {
                        if (p2.toLowerCase() === 'nick_name' || p2.toLowerCase() === 'nick name') return match;
                        return `${p1}<span class="br-hl-nick" title="Скопировать ник" data-copy="${p3}_${p5}">${p2}</span>`;
                    }).replace(dateRegexNum, '<span class="br-hl-date" title="Дата">$1</span>').replace(dateRegexText, '$1<span class="br-hl-date" title="Дата">$2</span>');

                    if (newContent !== content) {
                        const span = document.createElement('span');
                        span.innerHTML = newContent;
                        while(span.firstChild) n.parentNode.insertBefore(span.firstChild, n);
                        n.parentNode.removeChild(n);
                    }
                });
            });

            document.querySelectorAll('.br-hl-nick:not(.br-hl-bound)').forEach(el => el.classList.add('br-hl-bound'));
            if (!window._brHlBound) {
                window._brHlBound = true;
                document.addEventListener('click', e => {
                    const el = e.target.closest('.br-hl-nick');
                    if (!el) return;
                    e.preventDefault(); e.stopPropagation();
                    const text = el.getAttribute('data-copy');
                    if (navigator.clipboard) navigator.clipboard.writeText(text);
                    else { const inp = document.createElement('input'); inp.value = text; document.body.appendChild(inp); inp.select(); document.execCommand('copy'); document.body.removeChild(inp); }
                    if (typeof Utils !== 'undefined' && Utils.notify) Utils.notify('Ник скопирован: ' + text, 'copy');
                });
            }
        }

       initBinder() {
            if(!window.location.href.includes('/threads/')) return;

            const binderOn = this.state.get().binderEnabled;
            const bioOn = this.state.get().bioCheckEnabled;

            if (binderOn) this.highlightThreadData();

            if (!binderOn && !bioOn) {
                const existWrap = document.getElementById('br-quick-btns');
                if (existWrap) existWrap.remove();
                if (this.binderObs) {
                    this.binderObs.disconnect();
                    this.binderObs = null;
                }
                return;
            }

            const injectBtn = () => {
                const replyBtn = document.querySelector('.button--icon--reply') || document.querySelector('.js-quickReply .button--primary') || document.querySelector('.formSubmitRow-controls .button--primary');
                if(!replyBtn || document.getElementById('br-quick-btns')) return;
                const parent = replyBtn.parentNode;
                parent.style.display = 'flex';
                parent.style.alignItems = 'center';
                parent.style.gap = '8px';
                parent.style.flexWrap = 'wrap';
                const wrap = document.createElement('div');
                wrap.id = 'br-quick-btns';
                wrap.style.cssText = 'display:inline-flex; gap:5px; align-items:center; flex-wrap:wrap;';

                if (binderOn) {
                    const st = document.createElement('style');
                    st.innerHTML = `
                        .br-action-btn-new { display: inline-flex; align-items: center; justify-content: center; padding: 0 12px; height: 32px; font-family: var(--br-font, sans-serif); font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; border-radius: 8px; border: none; color: #fff; cursor: pointer; transition: all 0.2s cubic-bezier(0.25, 0.8, 0.25, 1); white-space: nowrap; outline: none; text-shadow: 0 1px 2px rgba(0,0,0,0.3); margin: 0; animation: br-dyn-pop var(--br-speed) var(--br-ease) backwards; overflow: hidden; }
                        .br-action-btn-new:hover { transform: translateY(-2px); filter: brightness(1.1); box-shadow: 0 5px 12px rgba(0,0,0,0.25); color: #fff; }
                        .br-action-btn-new:active { transform: translateY(1px); box-shadow: 0 2px 5px rgba(0,0,0,0.2); }
                        ${[['orange','#f97316','#ea580c','249, 115, 22'],['yellow','#eab308','#ca8a04','234, 179, 8'],['emerald','#10b981','#059669','16, 185, 129'],['rose','#f43f5e','#e11d48','244, 63, 94'],['cyan','#06b6d4','#0891b2','6, 182, 212'],['sky','#0ea5e9','#0284c7','14, 165, 233'],['purple','#a855f7','#7e22ce','168, 85, 247']].map(c=>`.br-btn-${c[0]}{background:linear-gradient(135deg,${c[1]},${c[2]});box-shadow:0 3px 8px rgba(${c[3]},0.3)}`).join('')}
                    `;
                    wrap.appendChild(st);

                    const quickActions = [
                        { name: 'На рассмотрении', css: 'br-btn-orange', prefix: 2, sticky: true },
                        { name: 'Одобрено', css: 'br-btn-emerald', prefix: 8, sticky: false },
                        { name: 'Отказано', css: 'br-btn-rose', prefix: 4, sticky: false },
                        { name: 'Закрыто', css: 'br-btn-rose', prefix: 7, sticky: false },
                        { name: 'Тех спецу', css: 'br-btn-sky', prefix: 13, sticky: true },
                        { name: 'ГА', css: 'br-btn-rose', prefix: 12, sticky: true },
                        { name: 'КП', css: 'br-btn-yellow', prefix: 10, sticky: true }
                    ];

                    quickActions.forEach(a => {
                        const b = document.createElement('button');
                        b.className = `br-action-btn-new ${a.css}`;
                        b.innerHTML = a.name;
                        b.onclick = (e) => {
                            e.preventDefault();
                            if (this._isActionLocked) return;
                            b.style.opacity = '0.6';
                            b.style.pointerEvents = 'none';
                            this.setThreadStatus(a.prefix, a.sticky);
                        };
                        wrap.appendChild(b);
                    });

                    const mainBtn = document.createElement('button');
                    mainBtn.className = 'br-action-btn-new br-btn-purple';
                    mainBtn.style.gap = '5px';
                    mainBtn.innerHTML = '<i class="bx bx-message-rounded-dots" style="font-size:16px;"></i>ОТВЕТЫ';
                    mainBtn.onclick = (e) => { e.preventDefault(); this.openBinderModal(); };
                    wrap.appendChild(mainBtn);
                }

                if (bioOn) {
                    const isBio = window.location.href.includes('biograf') || window.location.href.includes('roleplay') || /биографи/i.test(document.title) || !!(document.querySelector('.p-breadcrumbs') && document.querySelector('.p-breadcrumbs').textContent.toLowerCase().includes('биографи'));
                    if (isBio) {
                        const bioBtn = document.createElement('button');
                        bioBtn.className = 'br-action-btn-new br-btn-cyan';
                        bioBtn.style.gap = '5px';
                        bioBtn.innerHTML = '<i class="bx bx-book-reader" style="font-size:16px;"></i>Анализ БИО';
                        bioBtn.onclick = (e) => { e.preventDefault(); this.runBioAnalysis(); };
                        wrap.appendChild(bioBtn);
                    }
                }

                parent.insertBefore(wrap, replyBtn);
            };
            injectBtn();
        }
        setThreadStatus(prefix, sticky) {
            if (this._isActionLocked) return;
            this._isActionLocked = true;

            const titleEl = document.querySelector('.p-title-value');
            if(!titleEl) { this._isActionLocked = false; return; }

            const prefixEl = titleEl.querySelector('.label, .labelLink');
            const hasPrefixBefore = prefixEl !== null;
            const isWait = prefixEl && (prefixEl.textContent.includes('Ожидани') || prefixEl.textContent.includes('На рассмотрении'));

            let title = titleEl.lastChild.textContent.trim();
            const urlPath = window.location.pathname.endsWith('/') ? window.location.pathname : window.location.pathname + '/';
            const fd = UIHelpers.getXFData();
            fd.append('prefix_id', prefix);
            fd.append('title', title);
            fd.append('discussion_open', 0);
            fd.append('sticky', sticky ? 1 : 0);

            fetch(`${urlPath}edit`, { method: 'POST', body: fd })
            .then(async () => {
                const tId = window.location.pathname.match(/threads\/(?:.*?\.)?(\d+)\/?/)?.[1];
                await this.updateCuratorLog(tId, prefix);
                location.reload();
            }).catch(() => {
                this._isActionLocked = false;
                document.querySelectorAll('.br-action-btn-new').forEach(b => { b.style.opacity = '1'; b.style.pointerEvents = 'auto'; });
                if (typeof Utils !== 'undefined' && Utils.notify) Utils.notify('Ошибка сети при обновлении статуса. Повторите.', 'error');
            });
        }

        async updateCuratorLog(threadId, prefixId) {
            if (!this.state.get().curatorMenu || !threadId || !prefixId) return;

            let q = JSON.parse(localStorage.getItem('br_curator_log') || '[]');
            let hA = q.find(x => x.id === threadId);

            const titleEl = document.querySelector('.p-title-value');
            const prefixEl = titleEl ? titleEl.querySelector('.label, .labelLink') : null;

            const dOpts = {timeZone: "Europe/Moscow", year: 'numeric', month: '2-digit', day: '2-digit'};
            const tOpts = {timeZone: "Europe/Moscow", hour: '2-digit', minute:'2-digit', second:'2-digit'};
            const curDate = new Date().toLocaleDateString('ru-RU', dOpts);
            const curTime = new Date().toLocaleTimeString('ru-RU', tOpts);

            const finalPrefixes = [4, 7, 8, 10, 12, 13];
            const isOwnFinal = hA && finalPrefixes.includes(parseInt(hA.prefix));
            const isAlreadyClosed = prefixEl && ['одобрено', 'отказано', 'закрыто', 'решено', 'команде', 'гл. админ'].some(p => prefixEl.textContent.toLowerCase().includes(p));

            if (!hA && isAlreadyClosed) {
                console.log('Anti-cheat blocked log addition');
            } else if (!hA) {
                q.push({ id: threadId, prefix: prefixId, time: curTime, date: curDate, url: `https://forum.blackrussia.online/threads/${threadId}/` });
            } else if (!isOwnFinal) {
                hA.prefix = prefixId; hA.time = curTime; hA.date = curDate;
            } else {
                hA.prefix = prefixId;
            }

            localStorage.setItem('br_curator_log', JSON.stringify(q));

            let su = Utils.getSafeUser();
            if(su !== 'Guest') {
                await DB.put(`/cloud_sync/${su}/curator_log`, q).catch(() => {});
            }
        }

      async openBinderModal() {
        let isPrev = false;
        const s=this.state.get(), rC=s.stats?s.stats.replies:0;

        if (!BINDER_TEMPLATES || !BINDER_TEMPLATES.length) {
            Utils.progress('Синхронизация...', 'wait');
            await TemplateManager.load();
            const p = document.getElementById('br-toast-prog-sys'); if(p) p.remove();
        }

        const hH = `<div class="br-header" style="flex-direction:column;padding:20px;gap:16px;background:rgba(0,0,0,.15);border-bottom:1px solid #fff1"><div style="display:flex;justify-content:space-between;align-items:center;width:100%;gap:10px"><div style="display:flex;align-items:center;gap:10px"><div style="width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,var(--br-primary),var(--br-accent));display:flex;align-items:center;justify-content:center;box-shadow:0 4px 10px #0004">${UIHelpers.ICONS.doc}</div><div style="display:flex;flex-direction:column"><span style="font-size:15px;font-weight:900;color:#fff;text-transform:uppercase;letter-spacing:1px;line-height:1">ШАБЛОНЫ</span><span style="font-size:9px;color:#aaa;font-weight:800;letter-spacing:.5px;margin-top:4px">Ответы: <span style="color:var(--br-primary)">${rC}</span></span></div></div><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:flex-end"><button id="br-bind-sync-btn" class="br-btn-outline" style="width:auto;padding:0 12px;border:none;gap:6px" title="Обновить базу шаблонов"><i class="bx bx-refresh" style="font-size:16px;"></i></button><button id="br-bind-prev-mode" class="br-btn-outline" style="width:auto;padding:0 12px;border:none;gap:6px" title="Предпросмотр">${UIHelpers.ICONS.eye} <span style="font-size:10px;padding-top:1px">ПРЕВЬЮ</span></button><button id="br-bind-settings-btn" class="br-btn-outline">НАСТРОЙКИ</button><button type="button" class="br-btn-icon-red br-btn-close">✕</button></div></div><div style="display:flex;gap:10px;width:100%;align-items:center"><div class="br-search-wrap" style="margin:0;flex:1;position:relative">${UIHelpers.ICONS.search}<input type="text" id="br-bind-search" class="br-inp-search" placeholder="Поиск ответа..."></div><button id="br-bind-add-btn" class="br-btn-outline" style="height:38px;padding:0 15px;border-color:var(--br-primary);color:var(--br-primary);white-space:nowrap;flex-shrink:0">+ ДОБАВИТЬ</button></div></div>`;
        const { modal, close } = this.buildModal('br-binder-modal', '650px', 'display:flex;flex-direction:column;border:1px solid #fff2;border-top:1px solid #fff3;max-height:85vh', hH, `<div id="br-bind-wrapper" style="display:flex;flex-direction:column;flex:1;min-height:0;position:relative"></div>`);
        const wrap = modal.querySelector('#br-bind-wrapper');

        const eH = Utils.escapeHTML, isO = this.chatData&&this.chatData.roles&&this.chatData.roles[Utils.getSafeUser()]==='owner';
        let cTpl = JSON.parse(localStorage.getItem('br_custom_tpl')||'[]'), c=[], cc=null, rIds=JSON.parse(localStorage.getItem('br_recent_binds')||'[]');
        let rItm = rIds.map(id => {
            let isC = String(id).startsWith('c'), i = parseInt(String(id).replace('c', '')), b = isC ? Object.assign({}, cTpl[i]) : Object.assign({}, BINDER_TEMPLATES[i]);
            if(b && b.title && !b.title.includes('━━')){ b.originalIndex=i; b.isCustom=isC; return b; } return null;
        }).filter(Boolean);

        rItm.unshift({title: 'Приветствие и свой текст', content: '{{ greeting }}, {{ user.mention }}!<br><br>... ВАШ ТЕКСТ ...<br>', originalIndex: -1});
        c.push({name: 'Недавние', items: rItm});
        BINDER_TEMPLATES.forEach((b,i)=>{
            if(!b.prefix&&b.title.includes('━━')){ cc={name:b.title.replace(/━|\|/g,'').trim(),items:[]}; c.push(cc); }
            else if(cc){b.originalIndex=i;cc.items.push(b);}
        });
        c = c.filter(cat => cat.name === 'Недавние' || cat.items.length > 0);
        if(c.length === 1 && c[0].name === 'Недавние') c.push({name:'Все шаблоны',items:BINDER_TEMPLATES.map((b,i)=>{b.originalIndex=i;return b;}).filter(b=>b.prefix)});
        if(cTpl.length>0) c.push({name:'Мои шаблоны',items:cTpl.map((b,i)=>{b.isCustom=true;b.originalIndex=i;return b;})});

        let sTO = JSON.parse(localStorage.getItem('br_tab_order')||'[]'), hT = JSON.parse(localStorage.getItem('br_hidden_tabs')||'[]');
        c = c.filter(cat => !hT.includes(cat.name));
        if(sTO.length) c.sort((a,b)=> (sTO.includes(a.name)?sTO.indexOf(a.name):999) - (sTO.includes(b.name)?sTO.indexOf(b.name):999));
        let sIdx = c.findIndex(x => x.name === 'Недавние'); if (sIdx === -1) sIdx = 0;

        let nH=`<style>
        .br-b-nav-wrap{position:relative;flex-shrink:0;z-index:10;background:var(--p-bg, rgba(0,0,0,.15));border-radius:16px;margin:0 20px;padding:6px 0;border:1px solid var(--p-bd-1, rgba(255,255,255,0.05));box-shadow:0 4px 15px rgba(0,0,0,0.2)}
        .br-b-nav-container{display:flex;flex-direction:column;gap:6px}
        .br-b-nav-row{display:flex;gap:6px;overflow-x:auto;padding:0 12px;scrollbar-width:none}
        .br-b-nav-row::-webkit-scrollbar{display:none}
        .br-nav-item.br-b-tab{height:34px;padding:0 14px;display:flex;align-items:center;justify-content:center;border-radius:10px;margin:0;font-size:11px;font-weight:800;letter-spacing:.5px;flex:1 0 auto;white-space:nowrap;background:transparent;border:1px solid transparent;color:var(--br-sec-text-col,#888);transition:all .3s ease;cursor:pointer}
        .br-nav-item.br-b-tab:hover{background:var(--p-bd-1, rgba(255,255,255,0.05));color:#fff}
        .br-nav-item.br-b-tab.active{background:var(--p-btn-bg, var(--br-primary));border-color:var(--p-bd-2, transparent);color:var(--p-btn-c, #fff);box-shadow:0 2px 8px rgba(0,0,0,0.3)}
        .br-nav-item.br-b-tab[data-tabidx="add"]{color:var(--p-bd-f, #00e5ff);border:1px dashed var(--p-bd-1, rgba(0,229,255,.3))}
        .br-bt-item{width:100%;font-size:12px;font-weight:700;border-radius:14px;background:var(--p-bg, rgba(20,20,25,0.6));border:1px solid var(--p-bd-1, rgba(255,255,255,0.05));box-shadow:var(--p-sh, 0 4px 12px rgba(0,0,0,0.3));color:var(--br-text-col,#ddd);transition:all var(--br-speed) cubic-bezier(0.2,0.8,0.2,1);cursor:pointer;font-family:var(--br-font);text-align:center;position:relative;overflow:hidden;backdrop-filter:blur(10px)}
        .br-bt-item:hover{background:var(--p-btn-bg, var(--br-primary));border-color:var(--p-bd-h, transparent);color:var(--p-btn-c, #fff);box-shadow:0 8px 25px var(--p-bd-1, rgba(0,0,0,0.5)), inset 0 1px 0 var(--p-bd-2, rgba(255,255,255,0.1));transform:translateY(-2px);z-index:2}
        .br-prev-mode-active .br-bt-item{background:transparent;border:1px dashed var(--p-bd-f, var(--br-primary));color:var(--p-bd-f, var(--br-primary));box-shadow:none}
        .br-prev-mode-active .br-bt-item:hover{background:var(--p-bd-1, rgba(0,0,0,0.4));color:#fff;transform:translateY(-1px);border-style:solid}
        </style><div class="br-b-nav-wrap"><div class="br-b-nav-container">`;

        let cHtm = '<div class="br-content" style="padding:20px;background:transparent;flex:1;min-height:0;overflow-y:auto;overflow-x:hidden">', r1='', r2='';

        c.forEach((cat, idx) => {
            let a = idx===sIdx?'active':'', ts = `<div class="br-nav-item br-b-tab ${a}" data-tabidx="${idx}">${eH(cat.name)}</div>`;
            if(idx%2===0) r1+=ts; else r2+=ts;
            cHtm += `<div class="br-tab-content br-b-content ${a}" id="br-btab-${idx}" style="display:${a?'flex':'none'};flex-wrap:wrap;gap:10px;align-content:flex-start">`;
            cat.items.forEach((btn, bIndex) => {
                let aB = '', pR='10px';
                if(cat.name==='Мои шаблоны') {
                    aB = `<div style="position:absolute;top:50%;right:8px;transform:translateY(-50%);display:flex;gap:6px;z-index:2"><span class="br-edit-ctpl" data-idx="${btn.originalIndex}" style="background:rgba(255,204,0,.1);color:#fc0;width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:12px;transition:.2s" onmouseover="this.style.background='#fc0';this.style.color='#000'" onmouseout="this.style.background='rgba(255,204,0,.1)';this.style.color='#fc0'">✎</span><span class="br-del-ctpl" data-idx="${btn.originalIndex}" style="background:rgba(255,50,50,.1);color:#f55;width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:12px;transition:.2s" onmouseover="this.style.background='#f55';this.style.color='#fff'" onmouseout="this.style.background='rgba(255,50,50,.1)';this.style.color='#f55'">✕</span></div>`;
                    pR='75px';
                }
                let animDelay = (bIndex % 15) * 0.03;
                cHtm += `<div style="flex:1 1 ${btn.originalIndex===-1?'100%':'calc(50% - 10px)'};position:relative;animation:br-unfold var(--br-speed) var(--br-ease) backwards;animation-delay:${animDelay}s;"><button type="button" class="br-bt-item" data-bidx="${btn.originalIndex}" data-iscustom="${btn.isCustom?1:0}" style="padding:14px ${pR} 14px 10px;">${eH(btn.title.replace(/\|/g,'').trim())}</button>${aB}</div>`;
            });
            cHtm += '</div>';
        });
        const at = `<div class="br-nav-item br-b-tab" data-tabidx="add">+ ДОБАВИТЬ</div>`;
        if (c.length % 2 === 0) r1 += at; else r2 += at;

        nH += `<div class="br-b-nav-row" id="br-b-nav-row-1">${r1}</div><div class="br-b-nav-row" id="br-b-nav-row-2">${r2}</div></div></div>`;
        cHtm += `<div class="br-tab-content br-b-content" id="br-btab-add" style="display:none;flex-direction:column;gap:10px"><input id="br-ctpl-n" class="br-input" placeholder="Название шаблона" style="font-size:12px"><div style="display:flex;gap:8px;"><select id="br-ctpl-font" class="br-select" style="font-size:11px;flex:1"><option value="Times New Roman">Шрифт: Times</option><option value="Arial">Arial</option><option value="Verdana">Verdana</option><option value="Georgia">Georgia</option></select><select id="br-ctpl-size" class="br-select" style="font-size:11px;width:110px"><option value="3">Размер: 3</option><option value="4" selected>Стандарт (4)</option><option value="5">Крупный (5)</option></select><select id="br-ctpl-pos" class="br-select" style="font-size:11px;width:110px"><option value="CENTER">Центр</option><option value="LEFT">Слева</option></select></div><textarea id="br-ctpl-t" class="br-input" placeholder="Текст шаблона... (Enter сохраняется корректно)" style="height:90px;resize:none;font-size:12px"></textarea><div style="font-size:10px;color:#888;font-weight:bold;margin-top:-4px">Превью текста:</div><div id="br-ctpl-prev-box" style="background:rgba(0,0,0,0.3);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:10px;font-size:12px;color:#ddd;min-height:50px;max-height:100px;overflow-y:auto;word-break:break-word"></div><div style="display:flex;gap:10px;background:#fff1;padding:8px 10px;border-radius:10px;border:1px solid #fff1;align-items:center"><label style="display:flex;align-items:center;gap:6px;font-size:11px;color:#ddd;cursor:pointer"><input type="checkbox" id="br-ctpl-greet" checked> Приветствие</label><label style="display:flex;align-items:center;gap:6px;font-size:11px;color:#ddd;cursor:pointer;margin-left:10px"><input type="checkbox" id="br-ctpl-close" checked> Закрыть тему</label></div><select id="br-ctpl-prefix" class="br-select" style="font-size:11px"><option value="">Без префикса (оставить как есть)</option><option value="2">На рассмотрении</option><option value="8">Одобрено</option><option value="4">Отказано</option><option value="7">Закрыто</option><option value="13">Тех. специалисту</option><option value="12">Главному Администратору</option><option value="10">Команде Проекта</option></select><div style="display:flex;gap:10px"><button id="br-ctpl-s-local" class="br-btn-save" style="flex:1;font-size:11px">СОХРАНИТЬ СЕБЕ</button><button id="br-ctpl-s-prop" class="br-btn-save br-btn-cyan" style="flex:1;font-size:11px">ПРЕДЛОЖИТЬ АВТОРУ</button></div>${isO?`<div style="display:flex;align-items:center;gap:10px;margin-top:10px;border-top:1px solid #fff2;padding-top:10px"><button id="br-ctpl-s-glob" class="br-btn-save br-btn-yel" style="flex:1;font-size:11px">В ГЛОБАЛЬНЫЕ</button><button id="br-ctpl-v-prop" class="br-btn-save br-btn-red" style="flex:1;font-size:11px">ПРЕДЛОЖКИ</button></div>`:''}</div></div>`;
        wrap.innerHTML = nH + cHtm;

        const stBtn=modal.querySelector('#br-bind-settings-btn'), addBtnQ=modal.querySelector('#br-bind-add-btn'), prevBtn=modal.querySelector('#br-bind-prev-mode'), syncBtn=modal.querySelector('#br-bind-sync-btn'), bS=modal.querySelector('#br-bind-search'), ts=modal.querySelectorAll('.br-b-tab'), cs=modal.querySelectorAll('.br-b-content'), cW=modal.querySelector('.br-content'), nW1=modal.querySelector('#br-b-nav-row-1'), nW2=modal.querySelector('#br-b-nav-row-2');

        if(stBtn) stBtn.onclick=()=>{this.haptic();this.openBinderSettingsModal();};
        if(addBtnQ) addBtnQ.onclick=()=>{this.haptic(); Array.from(ts).find(t=>t.dataset.tabidx==='add')?.click();};
        if(prevBtn) prevBtn.onclick=()=>{this.haptic(); isPrev=!isPrev; prevBtn.classList.toggle('active',isPrev); modal.classList.toggle('br-prev-mode-active',isPrev);};
        if(syncBtn) syncBtn.onclick=async()=>{this.haptic();syncBtn.querySelector('i').classList.add('bx-spin');await TemplateManager.load(true);close();this.openBinderModal();Utils.notify('Шаблоны успешно обновлены','check');};

        if(bS) bS.oninput = Utils.debounce(() => {
            const q=bS.value.toLowerCase().trim();
            if(q) {
                ts.forEach(t=>t.style.display='none'); cs.forEach(c=>{if(c.id!=='br-btab-add')c.style.display='flex'});
                let f=false; modal.querySelectorAll('.br-bt-item').forEach(b=>{const w=b.parentElement;if(b.innerText.toLowerCase().includes(q)){w.style.display='';f=true;}else w.style.display='none';});
                let err=modal.querySelector('#br-search-err'); if(!f){if(!err){cW.insertAdjacentHTML('beforeend',`<div id="br-search-err" style="width:100%;text-align:center;padding:20px;color:#888;font-size:12px;grid-column:1/-1">Ничего не найдено</div>`)}}else if(err)err.remove();
            } else {
                let err=modal.querySelector('#br-search-err'); if(err)err.remove();
                ts.forEach(t=>t.style.display=''); cs.forEach(c=>{if(c.id!=='br-btab-add')c.style.display=c.classList.contains('active')?'flex':'none'});
                modal.querySelectorAll('.br-bt-item').forEach(b=>b.parentElement.style.display='');
            }
        }, 200);

        let sCont=parseInt(localStorage.getItem('br_bind_cont_s'))||0, t2, wTick=false;
        requestAnimationFrame(()=>{const a=modal.querySelector('.br-b-tab.active'); if(a)a.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'})});
        if(sCont>0) requestAnimationFrame(()=>cW.scrollTop=sCont);
        const hScroll=(el,e)=>{if(e.deltaY!==0){e.preventDefault();if(!wTick){requestAnimationFrame(()=>{el.scrollLeft+=e.deltaY;wTick=false});wTick=true}}};
        if(nW1) nW1.addEventListener('wheel',e=>hScroll(nW1,e),{passive:false}); if(nW2) nW2.addEventListener('wheel',e=>hScroll(nW2,e),{passive:false});
        if(cW) cW.addEventListener('scroll', Utils.debounce(() => localStorage.setItem('br_bind_cont_s', cW.scrollTop), 150), {passive: true});

        let eIdx=-1;
        ts.forEach(t=>{ t.onclick=e=>{
            e.preventDefault();e.stopPropagation();this.haptic(); let ti=t.dataset.tabidx;
            if(bS){bS.value='';bS.dispatchEvent(new Event('input'))}
            if(ti==='add'){ eIdx=-1; modal.querySelector('#br-ctpl-n').value=''; modal.querySelector('#br-ctpl-t').value=''; modal.querySelector('#br-ctpl-greet').checked=true; modal.querySelector('#br-ctpl-close').checked=true; modal.querySelector('#br-ctpl-prefix').value=''; const sL=modal.querySelector('#br-ctpl-s-local'); if(sL)sL.innerHTML='СОХРАНИТЬ СЕБЕ';}
            ts.forEach(x=>x.classList.remove('active')); cs.forEach(x=>{x.classList.remove('active');x.style.display='none'});
            t.classList.add('active'); let tr=modal.querySelector('#br-btab-'+ti); if(tr){tr.classList.add('active');tr.style.display='flex';}
            t.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});
        }});

        cW.onclick=e=>{
            const b=e.target.closest('.br-bt-item');
            if(b){ e.preventDefault();e.stopPropagation();this.haptic();
                let iC=b.getAttribute('data-iscustom')==='1', idx=parseInt(b.getAttribute('data-bidx'));
                let tpl = idx===-1 ? {title:'Приветствие и свой текст',content:'{{ greeting }}, {{ user.mention }}!<br><br>... ВАШ ТЕКСТ ...<br>',originalIndex:-1} : (iC?cTpl[idx]:BINDER_TEMPLATES[idx]);
                if(tpl) { if(isPrev) this.showTemplatePreview(tpl); else { this.applyTemplate(tpl); close(); } }
            }
            const delBtn=e.target.closest('.br-del-ctpl');
            if(delBtn){ if(!confirm('Удалить?'))return; let arr=JSON.parse(localStorage.getItem('br_custom_tpl')||'[]'); arr.splice(parseInt(delBtn.getAttribute('data-idx')),1); localStorage.setItem('br_custom_tpl',JSON.stringify(arr)); let su=Utils.getSafeUser(); if(su!=='Guest')DB.put(`/cloud_sync/${su}/custom_tpl`,arr); close(); this.openBinderModal(); return; }
            const editBtn=e.target.closest('.br-edit-ctpl');
            if(editBtn){ eIdx=parseInt(editBtn.getAttribute('data-idx')); let tpl=JSON.parse(localStorage.getItem('br_custom_tpl')||'[]')[eIdx];
                if(tpl){ modal.querySelector('#br-ctpl-n').value=tpl.title||''; let txt=tpl.content||'', m=txt.match(/^\[I\]\{\{ greeting \}\}, \{\{ user\.mention \}\}!\[\/I\]<br><br>/i); modal.querySelector('#br-ctpl-greet').checked=!!m; if(m)txt=txt.replace(m[0],''); modal.querySelector('#br-ctpl-t').value=txt; modal.querySelector('#br-ctpl-close').checked=tpl.closeThread!==false; modal.querySelector('#br-ctpl-prefix').value=tpl.prefix||''; const sL=modal.querySelector('#br-ctpl-s-local'); if(sL)sL.innerHTML='СОХРАНИТЬ ИЗМЕНЕНИЯ'; Array.from(ts).find(t=>t.dataset.tabidx==='add')?.click(); }
            }
        };

        const sL=modal.querySelector('#br-ctpl-s-local'), sP=modal.querySelector('#br-ctpl-s-prop'), inN=modal.querySelector('#br-ctpl-n'), inT=modal.querySelector('#br-ctpl-t');
        const prevBox = modal.querySelector('#br-ctpl-prev-box'), selFont = modal.querySelector('#br-ctpl-font'), selSize = modal.querySelector('#br-ctpl-size'), selPos = modal.querySelector('#br-ctpl-pos');

        const updatePrev = () => {
            let raw = inT.value;
            prevBox.style.fontFamily = selFont.value;
            prevBox.style.fontSize = (parseInt(selSize.value) * 3 + 4) + 'px';
            prevBox.style.textAlign = selPos.value.toLowerCase();
            prevBox.innerHTML = raw.replace(/\n/g, '<br>');
        };
        inT.oninput = updatePrev; selFont.onchange = updatePrev; selSize.onchange = updatePrev; selPos.onchange = updatePrev;

        if(sL) sL.onclick=()=>{
            const nv=inN.value.trim(),tv=inT.value.trim(); if(!nv||!tv) return Utils.notify('Заполните поля','error');
            let formattedTv = tv.replace(/\r\n/g, '\n').replace(/\n/g, '<br>');
            let fTv = modal.querySelector('#br-ctpl-greet').checked ? `[I]{{ greeting }}, {{ user.mention }}![/I]<br><br>${formattedTv}` : formattedTv;

            const fFont = selFont.value, fSize = selSize.value, fPos = selPos.value;
            if (fFont || fSize || fPos) {
                fTv = `[${fPos}][FONT='${fFont}'][SIZE=${fSize}]${fTv}[/SIZE][/FONT][/${fPos}]`;
            }

            const pV=modal.querySelector('#br-ctpl-prefix').value, nT={title:nv,content:fTv,closeThread:modal.querySelector('#br-ctpl-close').checked, font:fFont, size:fSize, pos:fPos}; if(pV)nT.prefix=parseInt(pV);
            let arr=JSON.parse(localStorage.getItem('br_custom_tpl')||'[]'); if(eIdx>-1)arr[eIdx]=nT; else arr.push(nT);
            localStorage.setItem('br_custom_tpl',JSON.stringify(arr)); let su=Utils.getSafeUser(); if(su!=='Guest')DB.put(`/cloud_sync/${su}/custom_tpl`,arr).catch(()=>{}); Utils.notify('Сохранено','check'); close(); this.openBinderModal();
        };
        if(sP) sP.onclick=()=>{ const nv=inN.value.trim(),tv=inT.value.trim(); if(!nv||!tv)return Utils.notify('Заполните поля','error'); DB.post('/proposed_templates',{title:nv,content:tv,author:Utils.getUser()}).then(()=>{Utils.notify('Отправлено автору','check');inN.value='';inT.value=''}); };

        if(isO){
            const sG=modal.querySelector('#br-ctpl-s-glob'), vP=modal.querySelector('#br-ctpl-v-prop');
            if(sG) sG.onclick=()=>{ const nv=inN.value.trim(),tv=inT.value.trim(); if(!nv||!tv)return Utils.notify('Заполните поля','error'); DB.post('/global_templates',{title:'━━ '+nv+' ━━',content:tv}).then(()=>{Utils.notify('Опубликовано всем!','check');inN.value='';inT.value=''}); };
            if(vP) vP.onclick=()=>{ Utils.notify('Смотрите БД proposed_templates', 'check'); };
        }
    }

        buildTemplateBBCode(tpl, isPreview = false) {
            const themeName = localStorage.getItem('brAnswerTheme') || 'default';
            const curT = THEMES[themeName] || THEMES['default'];
            const curF = tpl.font || localStorage.getItem('brAnswerFont') || 'Times New Roman';
            const curPos = tpl.pos || localStorage.getItem('brAnswerPos') || 'CENTER';
            const curSize = tpl.size || localStorage.getItem('brAnswerSize') || '4';
            const curWrap = localStorage.getItem('brAnswerWrap') || 'QUOTE';
            const curI = localStorage.getItem('brAnswerImage') || '';
            const curBanTop = localStorage.getItem('brAnswerBanTop') || '';
            const curBanBot = localStorage.getItem('brAnswerBanBot') || '';

            let contentText = tpl.content || '';
            contentText = contentText.replace(/\[\/?(CENTER|LEFT|RIGHT|COLOR[^\]]*|FONT[^\]]*|SIZE[^\]]*)\]/gi, '');
            contentText = contentText.replace(/\[IMG width=695px\].*?\[\/IMG\](<br>)?/gi, '');

            let authorID = '0';
            let authorName = 'Пользователь';
            let greet = 'Добрый день';

            if (!isPreview) {
                const h = new Date().getHours();
                if (h >= 5 && h <= 11) greet = 'Доброе утро';
                else if (h >= 17 && h <= 21) greet = 'Добрый вечер';
                else if (h >= 22 || h <= 4) greet = 'Доброй ночи';

                let authorNode = document.querySelector('.message-inner .username');
                if (authorNode) {
                    authorID = authorNode.getAttribute('data-user-id') || '0';
                    authorName = authorNode.textContent.trim();
                    localStorage.setItem('br_author_id', authorID);
                    localStorage.setItem('br_author_name', authorName);
                } else {
                    authorID = localStorage.getItem('br_author_id') || '0';
                    authorName = localStorage.getItem('br_author_name') || 'Пользователь';
                }
            }

            const mention = isPreview
                ? `[B][COLOR=${curT.nick}]Пользователь[/COLOR][/B]`
                : `[URL='https://forum.blackrussia.online/members/${authorID}/'][B][COLOR=${curT.nick}]${authorName}[/COLOR][/B][/URL]`;

            contentText = contentText.replace(/{{ greeting }}/g, greet).replace(/{{ user\.mention }}/g, mention);

            let greeting = '';
            let verdict = '';
            let bodyText = contentText;

            const greetMatch = bodyText.match(/^(\[I\].*?\[\/I\])(?:<br>|\s)*/i);
            if (greetMatch) {
                greeting = greetMatch[1];
                bodyText = bodyText.replace(greetMatch[0], '');
            }

            const verdictMatch = bodyText.match(/(?:<br>|\s)*(\[I\](?:Одобрено|Отказано|На рассмотрении|Закрыто).*?\[\/I\])$/i);
            if (verdictMatch) {
                verdict = verdictMatch[1];
                bodyText = bodyText.replace(verdictMatch[0], '');
            }

            if (curWrap === 'none') {
                bodyText = bodyText.replace(/\[QUOTE\]([\s\S]*?)\[\/QUOTE\]/gi, '$1');
            } else if (curWrap === 'SPOILER') {
                bodyText = bodyText.replace(/\[QUOTE\]([\s\S]*?)\[\/QUOTE\]/gi, '[SPOILER="Пункт правил"]$1[/SPOILER]');
            }

            if (verdict) {
                let color = curT.text;
                let vL = verdict.toLowerCase();
                if (vL.includes('одобрено')) color = curT.success;
                else if (vL.includes('отказано') || vL.includes('закрыто')) color = curT.error;
                else if (vL.includes('рассмотрении')) color = curT.warn;
                verdict = `[COLOR=${color}][B]${verdict.replace(/\[\/?I\]/gi, '')}[/B][/COLOR]`;
            }

            let finalStr = curBanTop ? `[CENTER][IMG width=695px]${curBanTop}[/IMG][/CENTER]<br><br>` : '';

            if (greeting) {
                finalStr += `[CENTER][I]${greeting.replace(/\[\/?I\]/gi, '')}[/I][/CENTER]`;
                finalStr += curI ? `<br><br>[CENTER][IMG width=695px]${curI}[/IMG][/CENTER]<br><br>` : '<br><br>';
            }

            if (curPos !== 'LEFT' && bodyText) finalStr += `[${curPos}]${bodyText}[/${curPos}]`;
            else if (bodyText) finalStr += bodyText;

            if (verdict) {
                finalStr += curI ? `<br><br>[CENTER][IMG width=695px]${curI}[/IMG][/CENTER]<br><br>` : '<br><br>';
                finalStr += `[CENTER]${verdict}[/CENTER]`;
            }

            finalStr += curBanBot ? `<br><br>[CENTER][IMG width=695px]${curBanBot}[/IMG][/CENTER]` : '';

            let safeFont = curF.replace(/['"]/g, '');
            return `[COLOR=${curT.text}][FONT=${safeFont}][SIZE=${curSize}]${finalStr}[/SIZE][/FONT][/COLOR]`;
        }

        showTemplatePreview(tpl) {
            let pContent = this.buildTemplateBBCode(tpl, true);

            pContent = pContent.replace(/\[b\](.*?)\[\/b\]/gi, '<b>$1</b>')
                               .replace(/\[i\](.*?)\[\/i\]/gi, '<i>$1</i>')
                               .replace(/\[u\](.*?)\[\/u\]/gi, '<u>$1</u>')
                               .replace(/\[s\](.*?)\[\/s\]/gi, '<s>$1</s>')
                               .replace(/\[color=(.*?)\](.*?)\[\/color\]/gi, '<span style="color:$1">$2</span>')
                               .replace(/\[size=(.*?)\](.*?)\[\/size\]/gi, '<span style="font-size:calc($1 * 4px + 3px)">$2</span>')
                               .replace(/\[font=(.*?)\](.*?)\[\/font\]/gi, '<span style="font-family:$1">$2</span>')
                               .replace(/\[center\](.*?)\[\/center\]/gi, '<div style="text-align:center">$1</div>')
                               .replace(/\[left\](.*?)\[\/left\]/gi, '<div style="text-align:left">$1</div>')
                               .replace(/\[right\](.*?)\[\/right\]/gi, '<div style="text-align:right">$1</div>')
                               .replace(/\[url=(.*?)\](.*?)\[\/url\]/gi, '<a href="$1" target="_blank" style="color:var(--br-primary)">$2</a>')
                               .replace(/\[img[^\]]*\](.*?)\[\/img\]/gi, '<img src="$1" style="max-width:100%;border-radius:8px;margin:5px 0;">')
                               .replace(/\[quote\]([\s\S]*?)\[\/quote\]/gi, '<div style="border-left:3px solid var(--br-primary);background:rgba(255,255,255,0.05);padding:10px;margin:10px 0;">$1</div>')
                               .replace(/\[spoiler=(.*?)\]([\s\S]*?)\[\/spoiler\]/gi, '<div style="border:1px solid rgba(255,255,255,0.1);background:rgba(0,0,0,0.2);padding:10px;margin:10px 0;"><div style="font-weight:bold;margin-bottom:5px;">СПОЙЛЕР: $1</div>$2</div>');

            let title = tpl.title || 'Предпросмотр';
            const su = Utils.getSafeUser();
            const isOwner = this.chatData && this.chatData.roles && this.chatData.roles[su] === 'owner';

            let adminBtn = '';
            if (isOwner && !tpl.isCustom) {
                adminBtn = `<button id="br-tpl-edit-admin" style="width:100%;height:40px;margin-top:15px;background:rgba(255,204,0,0.15);color:#ffcc00;border:1px dashed #ffcc00;border-radius:12px;font-size:11px;font-weight:900;cursor:pointer;transition:0.2s;text-transform:uppercase;letter-spacing:1px;" onmouseover="this.style.background='#ffcc00';this.style.color='#000';" onmouseout="this.style.background='rgba(255,204,0,0.15)';this.style.color='#ffcc00';">✏️ РЕДАКТИРОВАТЬ ШАБЛОН</button>`;
            }

            const h = UIHelpers.hModalHead('Предпросмотр: ' + title.replace(/\||━/g, '').trim());
            const c = `<div class="br-content" id="br-tpl-prev-body" style="padding:20px;line-height:1.5;background:#1a1a1e;border-radius:0 0 24px 24px;">${pContent}${adminBtn}</div>`;
            const { close, modal } = this.buildModal('br-tpl-preview-modal', '700px', 'z-index:100020;', h, c);

            if (isOwner && !tpl.isCustom) {
                const editBtn = modal.querySelector('#br-tpl-edit-admin');
                const bodyWrap = modal.querySelector('#br-tpl-prev-body');

                if (editBtn) {
                    editBtn.onclick = () => {
                        this.haptic();
                        const isCategoryHeader = tpl.title && tpl.title.includes('━━') && !tpl.prefix;
                        let rawTitle = title.replace(/\||━/g, '').trim();
                        let rawText = tpl.content || '';
                        let pVal = tpl.prefix || '';
                        let isClose = tpl.closeThread !== false;

                        bodyWrap.innerHTML = `
                            <div style="display:flex;flex-direction:column;gap:12px;animation:br-unfold 0.3s ease;">
                                <div style="font-size:12px;color:#ffcc00;font-weight:bold;margin-bottom:5px;display:flex;align-items:center;gap:8px;"><i class="bx bx-edit"></i> РЕДАКТОР ГЛОБАЛЬНОГО ШАБЛОНА</div>
                                <input type="text" id="br-tpl-ed-title" class="br-input" value="${Utils.escapeHTML(rawTitle)}" placeholder="Название шаблона">
                                <textarea id="br-tpl-ed-text" class="br-input" style="height:250px;resize:vertical;font-size:12px;font-family:monospace;white-space:pre-wrap;" placeholder="BB-Code шаблона">${Utils.escapeHTML(rawText)}</textarea>

                                <div style="display:flex;gap:10px;background:rgba(255,255,255,0.02);padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,0.05);align-items:center;">
                                    <select id="br-tpl-ed-pref" class="br-select" style="flex:1;font-size:11px;">
                                        <option value="">Без префикса (Оставить как есть)</option>
                                        <option value="2" ${pVal==2?'selected':''}>На рассмотрении</option>
                                        <option value="8" ${pVal==8?'selected':''}>Одобрено</option>
                                        <option value="4" ${pVal==4?'selected':''}>Отказано</option>
                                        <option value="7" ${pVal==7?'selected':''}>Закрыто</option>
                                        <option value="13" ${pVal==13?'selected':''}>Тех. специалисту</option>
                                        <option value="12" ${pVal==12?'selected':''}>Главному Администратору</option>
                                        <option value="10" ${pVal==10?'selected':''}>Команде Проекта</option>
                                    </select>
                                    <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:#ddd;cursor:pointer;">
                                        <input type="checkbox" id="br-tpl-ed-close" ${isClose?'checked':''}> Закрыть тему
                                    </label>
                                </div>

                                <div style="display:flex;gap:10px;margin-top:10px;">
                                    <button id="br-tpl-ed-save" class="br-btn-save" style="flex:2;background:rgba(74,222,128,0.2);color:#4ade80;border:1px solid #4ade80;"><i class="bx bx-cloud-upload" style="font-size:16px;margin-right:6px;"></i> СОХРАНИТЬ ДЛЯ ВСЕХ</button>
                                    <button id="br-tpl-ed-cancel" class="br-btn-reset" style="flex:1;height:45px;border-radius:14px;background:rgba(255,50,50,0.1);color:#ff5555;font-weight:bold;font-size:11px;">ОТМЕНА</button>
                                </div>
                            </div>
                        `;

                        modal.querySelector('#br-tpl-ed-cancel').onclick = () => {
                            this.haptic();
                            close();
                            this.showTemplatePreview(tpl);
                        };

                        const saveBtn = modal.querySelector('#br-tpl-ed-save');
                        saveBtn.onclick = () => {
                            this.haptic();
                            const newTitle = modal.querySelector('#br-tpl-ed-title').value.trim();
                            const newText = modal.querySelector('#br-tpl-ed-text').value.trim();
                            const newPref = modal.querySelector('#br-tpl-ed-pref').value;
                            const newClose = modal.querySelector('#br-tpl-ed-close').checked;

                            if(!newTitle || !newText) return Utils.notify('Название и текст обязательны', 'error');

                            if(!confirm('Внимание!\nЭто мгновенно изменит шаблон у ВСЕХ пользователей скрипта.\n\nВы уверены, что хотите обновить базу?')) return;

                            saveBtn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i> ОБНОВЛЕНИЕ...';
                            saveBtn.style.pointerEvents = 'none';

                            const updatedTpl = {
                                title: isCategoryHeader ? '━━ ' + newTitle + ' ━━' : newTitle,
                                content: newText,
                                closeThread: newClose
                            };
                            if (newPref) updatedTpl.prefix = parseInt(newPref);

                            DB.get('/global_templates')
                                .then(data => {
                                    let targetKey = null;
                                    for(let key in data) {
                                        if (data[key] && data[key].title === tpl.title) {
                                            targetKey = key;
                                            break;
                                        }
                                    }
                                    if (targetKey) {
                                        return DB.patch(`/global_templates/${targetKey}`, updatedTpl);
                                    } else {
                                        return DB.post('/global_templates', updatedTpl);
                                    }
                                })
                                .then(() => {
                                    Utils.notify('Шаблон успешно обновлен!', 'check');
                                    TemplateManager.load().then(() => {
                                        close();
                                        const binderModal = document.getElementById('br-binder-modal');
                                        if(binderModal) {
                                            binderModal.querySelector('.br-btn-close').click();
                                            setTimeout(() => this.openBinderModal(), 100);
                                        }
                                    });
                                })
                                .catch(() => {
                                    Utils.notify('Ошибка при сохранении', 'error');
                                    saveBtn.innerHTML = 'ОШИБКА';
                                    setTimeout(() => { saveBtn.innerHTML = '<i class="bx bx-cloud-upload"></i> СОХРАНИТЬ ДЛЯ ВСЕХ'; saveBtn.style.pointerEvents = 'auto'; }, 2000);
                                });
                        };
                    };
                }
            }
        }

       openBinderSettingsModal() {
            const curTheme = localStorage.getItem('brAnswerTheme') || 'default';
            const curFont = localStorage.getItem('brAnswerFont') || 'Times New Roman';
            const curPos = localStorage.getItem('brAnswerPos') || 'CENTER';
            const curSize = localStorage.getItem('brAnswerSize') || '4';
            const curWrap = localStorage.getItem('brAnswerWrap') || 'none';
            const curImg = localStorage.getItem('brAnswerImage') || 'https://i.postimg.cc/cLs9kPTk/l-Z9-U32-Y-1.png';
            const curBanTop = localStorage.getItem('brAnswerBanTop') || '';
            const curBanBot = localStorage.getItem('brAnswerBanBot') || '';

            let catsForOrder = ['Недавние'];
            BINDER_TEMPLATES.forEach(b => {
                if(!b.prefix && b.title.includes('━━')){
                    catsForOrder.push(b.title.replace(/━/g,'').replace(/\|/g,'').trim());
                }
            });
            if(JSON.parse(localStorage.getItem('br_custom_tpl')||'[]').length > 0) catsForOrder.push('Мои шаблоны');

            let savedTabOrder = [];
            let hiddenTabs = [];
            try {
                savedTabOrder = JSON.parse(localStorage.getItem('br_tab_order') || '[]');
                hiddenTabs = JSON.parse(localStorage.getItem('br_hidden_tabs') || '[]');
            } catch(e){}
            let finalOrder = savedTabOrder.length > 0 ? [...new Set([...savedTabOrder, ...catsForOrder])].filter(x => catsForOrder.includes(x)) : catsForOrder;

            let orderHtml = `
            <div class="br-ord-wrap">
                <div id="br-tab-order-toggle" class="br-ord-head">
                    <span>Порядок и видимость вкладок</span><span id="br-tab-order-icon" style="transition:0.3s;font-size:10px;">▼</span>
                </div>
                <div id="br-tab-order-wrap" class="br-ord-body">
                    <div style="font-size:10px;color:#888;margin-top:10px;">Стрелочки - перемещение, иконка глаза - скрыть.</div>
                    <div id="br-tab-order-list" style="display:flex;flex-direction:column;gap:6px;padding-bottom:15px;">`;

            finalOrder.forEach(catName => {
                const isHidden = hiddenTabs.includes(catName);
                orderHtml += `<div class="br-tab-order-item br-ord-item" data-name="${Utils.escapeHTML(catName)}" style="opacity:${isHidden ? '0.5' : '1'};transition:opacity 0.2s;">
                    <div style="display:flex;align-items:center;gap:8px;">
                        <button class="br-tab-vis-btn" data-hidden="${isHidden}" style="background:rgba(255,255,255,0.05);border:none;border-radius:6px;width:24px;height:24px;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:12px;transition:0.2s;" title="Скрыть/Показать">${isHidden ? '🚫' : '👁️'}</button>
                        <span style="font-weight:bold;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:120px;">${Utils.escapeHTML(catName)}</span>
                    </div>
                    <div style="display:flex;gap:4px;">
                        <button class="br-tab-btn br-tab-up" style="background:var(--br-primary);">▲</button>
                        <button class="br-tab-btn br-tab-down" style="background:rgba(255,255,255,0.1);">▼</button>
                    </div>
                </div>`;
            });
            orderHtml += `</div></div></div>`;

            const h = UIHelpers.hModalHead('Настройки ответов');

            const c = `<div class="br-content" style="padding:20px;display:flex;flex-direction:column;gap:15px;max-height:75vh;overflow-y:auto;scrollbar-width:thin;">
                ${orderHtml}
                <div class="br-group br-set-group">
                    <div class="br-set-title">Стиль и Текст</div>
                    <div class="br-row"><span class="br-txt">Цветовая тема</span><select id="br-ans-theme" class="br-select br-sm-sel">${UIHelpers.genOpts([['default','Лёд'],['coffee','Кофе'],['led','Лед-Неон'],['toxic','Токсик'],['cherry','Вишня'],['ocean','Океан'],['midnight','Полночь'],['gold','Золото'],['forest','Лес'],['lavender','Лаванда'],['blood','Кровь'],['cyberpunk','Киберпанк'],['sunset','Закат'],['matrix','Матрица'],['synthwave','Синтвейв'],['gothic','Готика'],['space','Космос'],['hacker','Хакер'],['anime','Аниме']], curTheme)}</select></div>
                    <div class="br-row br-mt-10"><span class="br-txt">Шрифт</span><select id="br-ans-font" class="br-select br-sm-sel">${UIHelpers.genOpts([['Times New Roman','Times'],['Courier New','Courier'],['Arial','Arial'],['Verdana','Verdana'],['Georgia','Georgia'],['Trebuchet MS','Trebuchet']], curFont)}</select></div>
                    <div class="br-row br-mt-10"><span class="br-txt">Выравнивание</span><select id="br-ans-pos" class="br-select br-sm-sel">${UIHelpers.genOpts([['CENTER','По центру'],['LEFT','Слева'],['RIGHT','Справа']], curPos)}</select></div>
                    <div class="br-row br-mt-10"><span class="br-txt">Размер</span><select id="br-ans-size" class="br-select br-sm-sel">${UIHelpers.genOpts([['3','Маленький (3)'],['4','Стандарт (4)'],['5','Большой (5)'],['6','Огромный (6)']], curSize)}</select></div>
                    <div class="br-row br-mt-10"><span class="br-txt">Обертка правил</span><select id="br-ans-wrap" class="br-select br-sm-sel">${UIHelpers.genOpts([['QUOTE','Цитата [QUOTE]'],['SPOILER','Спойлер [SPOILER]'],['none','Без обертки']], curWrap)}</select></div>
                </div>

                <div class="br-group br-set-group">
                    <div class="br-set-title">Баннеры и Картинки</div>
                    <span class="br-txt br-lbl-sm">Верхний баннер (до приветствия)</span>
                    <input type="text" id="br-ans-bantop" class="br-input" value="${curBanTop}" placeholder="URL картинки..." style="height:34px;font-size:11px;">
                    <span class="br-txt br-lbl-sm">Картинка-разделитель (между текстом)</span>
                    <input type="text" id="br-ans-img" class="br-input" value="${curImg}" placeholder="URL картинки..." style="height:34px;font-size:11px;">
                    <span class="br-txt br-lbl-sm">Нижний баннер (в самом конце)</span>
                    <input type="text" id="br-ans-banbot" class="br-input" value="${curBanBot}" placeholder="URL картинки..." style="height:34px;font-size:11px;">
                </div>

                <button id="br-ans-save" class="br-btn-save br-mt-10" style="height:40px;font-size:12px;flex-shrink:0;">СОХРАНИТЬ НАСТРОЙКИ</button>
            </div>`;


            const { close, modal } = this.buildModal('br-ans-settings-modal', '420px', 'border:1px solid rgba(0,229,255,0.3);box-shadow:0 10px 40px rgba(0,0,0,0.8);z-index:100030;', h, c);

            const tToggle = modal.querySelector('#br-tab-order-toggle');
            const tWrap = modal.querySelector('#br-tab-order-wrap');
            const tIcon = modal.querySelector('#br-tab-order-icon');

            tToggle.onclick = () => {
                this.haptic();
                const isHid = tWrap.style.maxHeight === '0px' || !tWrap.style.maxHeight;
                if(isHid) {
                    tWrap.style.maxHeight = '500px';
                    tWrap.style.opacity = '1';
                    tWrap.style.paddingBottom = '15px';
                    tIcon.style.transform = 'rotate(180deg)';
                } else {
                    tWrap.style.maxHeight = '0px';
                    tWrap.style.opacity = '0';
                    tWrap.style.paddingBottom = '0px';
                    tIcon.style.transform = 'rotate(0deg)';
                }
            };

            modal.querySelector('#br-tab-order-list').onclick = (e) => {
                const btnUp = e.target.closest('.br-tab-up');
                const btnDown = e.target.closest('.br-tab-down');
                const btnVis = e.target.closest('.br-tab-vis-btn');

                if (btnUp || btnDown || btnVis) this.haptic();

                if (btnUp) {
                    const item = btnUp.closest('.br-tab-order-item');
                    if(item.previousElementSibling) item.parentNode.insertBefore(item, item.previousElementSibling);
                } else if (btnDown) {
                    const item = btnDown.closest('.br-tab-order-item');
                    if(item.nextElementSibling) item.parentNode.insertBefore(item.nextElementSibling, item);
                } else if (btnVis) {
                    const item = btnVis.closest('.br-tab-order-item');
                    let isHidden = btnVis.getAttribute('data-hidden') === 'true';
                    isHidden = !isHidden;
                    btnVis.setAttribute('data-hidden', isHidden);
                    btnVis.innerHTML = isHidden ? '🚫' : '👁️';
                    item.style.opacity = isHidden ? '0.5' : '1';
                }
            };

            modal.querySelector('#br-ans-save').onclick = () => {
                this.haptic();

                const newOrder = [];
                const newHidden = [];
                modal.querySelectorAll('.br-tab-order-item').forEach(el => {
                    const name = el.getAttribute('data-name');
                    newOrder.push(name);
                    const visBtn = el.querySelector('.br-tab-vis-btn');
                    if (visBtn && visBtn.getAttribute('data-hidden') === 'true') {
                        newHidden.push(name);
                    }
                });
                localStorage.setItem('br_tab_order', JSON.stringify(newOrder));
                localStorage.setItem('br_hidden_tabs', JSON.stringify(newHidden));

                localStorage.setItem('brAnswerTheme', modal.querySelector('#br-ans-theme').value);
                localStorage.setItem('brAnswerFont', modal.querySelector('#br-ans-font').value);
                localStorage.setItem('brAnswerPos', modal.querySelector('#br-ans-pos').value);
                localStorage.setItem('brAnswerSize', modal.querySelector('#br-ans-size').value);
                localStorage.setItem('brAnswerWrap', modal.querySelector('#br-ans-wrap').value);
                localStorage.setItem('brAnswerImage', modal.querySelector('#br-ans-img').value.trim());
                localStorage.setItem('brAnswerBanTop', modal.querySelector('#br-ans-bantop').value.trim());
                localStorage.setItem('brAnswerBanBot', modal.querySelector('#br-ans-banbot').value.trim());

                Utils.notify('Настройки ответов сохранены', 'check');
                close();
                setTimeout(() => this.openBinderModal(), 100);
            };
        }

        applyTemplate(btn) {
            if (!SecurityGate._isValid) {
                SecurityGate.renderLockScreen('Сессия заблокирована.');
                return;
            }
            if (this._isActionLocked) return;
            this._isActionLocked = true;

            if (btn.originalIndex !== undefined && btn.originalIndex !== -1) {
                let recentIds = JSON.parse(localStorage.getItem('br_recent_binds') || '[]');
                let idStr = (btn.isCustom ? 'c' : '') + btn.originalIndex;
                recentIds = recentIds.filter(id => String(id) !== idStr && id !== btn.originalIndex);
                recentIds.unshift(idStr);
                if (recentIds.length > 40) recentIds = recentIds.slice(0, 40);
                localStorage.setItem('br_recent_binds', JSON.stringify(recentIds));
                let su = Utils.getSafeUser();
                if(su !== 'Guest') DB.put(`/cloud_sync/${su}/recent_binds`, recentIds).catch(()=>{});
            }

            const contentText = this.buildTemplateBBCode(btn, false);
            const needsEdit = btn.originalIndex === -1 || contentText.includes('... ВАШ ТЕКСТ ...');

            if (needsEdit) {
                this._isActionLocked = false;
                let isApiInsert = false;
                try {
                    if (window.XF && window.XF.cache && Object.keys(window.XF.cache.editors).length > 0) {
                        const ek = Object.keys(window.XF.cache.editors)[0];
                        const froala = window.XF.cache.editors[ek].ed;
                        if (froala && froala.html) { froala.html.insert(contentText); isApiInsert = true; }
                    }
                } catch(e) {}

                if (!isApiInsert) {
                    const edA = Array.from(document.querySelectorAll('.fr-element.fr-view')).filter(e => e.offsetParent !== null);
                    const editorDiv = edA.length > 1 ? edA[edA.length - 1] : edA[0];
                    if (editorDiv) {
                        editorDiv.focus();
                        let p = editorDiv.querySelector('p');
                        if (!p) { editorDiv.innerHTML = '<p></p>'; p = editorDiv.querySelector('p'); }
                        if (p.textContent.trim() === '') p.innerHTML = '';
                        p.insertAdjacentHTML('beforeend', contentText);
                        editorDiv.dispatchEvent(new Event('focus', {bubbles: true}));
                        editorDiv.dispatchEvent(new Event('input', {bubbles: true}));
                        editorDiv.dispatchEvent(new KeyboardEvent('keyup', {bubbles: true}));
                    }
                }

                if (typeof Utils !== 'undefined' && Utils.notify) Utils.notify('Отредактируйте и отправьте.', 'check');
                return;
            }

            Utils.progress('Публикация...', 'wait');

            (async () => {
                try {
                    const urlPath = window.location.pathname.endsWith('/') ? window.location.pathname : window.location.pathname + '/';
                    const fdReply = UIHelpers.getXFData();
                    fdReply.append('message', contentText.replace(/<br\s*\/?>/gi, '\n'));

                    const tasks = [fetch(`${urlPath}add-reply`, { method: 'POST', body: fdReply })];

                    if (btn.prefix !== undefined || btn.closeThread !== undefined) {
                        const titleEl = document.querySelector('.p-title-value');
                        if (titleEl) {
                            let title = titleEl.lastChild.textContent.trim();
                            const fdEdit = UIHelpers.getXFData();

                            if (btn.prefix !== undefined) fdEdit.append('prefix_id', btn.prefix);
                            else {
                                const pNode = titleEl.querySelector('a[href*="prefix_id="]');
                                if (pNode) {
                                    const m = pNode.href.match(/prefix_id=(\d+)/);
                                    if (m) fdEdit.append('prefix_id', m[1]);
                                }
                            }

                            let isOpen = 0;
                            if (btn.closeThread !== undefined) isOpen = btn.closeThread ? 0 : 1;

                            fdEdit.append('title', title);
                            fdEdit.append('discussion_open', isOpen);
                            fdEdit.append('sticky', 0);
                            tasks.push(fetch(`${urlPath}edit`, { method: 'POST', body: fdEdit }));

                            if (btn.prefix !== undefined) {
                                const tId = window.location.pathname.match(/threads\/(?:.*?\.)?(\d+)\/?/)?.[1];
                                tasks.push(this.updateCuratorLog(tId, btn.prefix));
                            }
                        }
                    }

                    await Promise.all(tasks);

                    const s = this.state.get();
                    if(!s.stats) s.stats = JSON.parse(JSON.stringify(CONST.DEFAULTS.stats));
                    s.stats.replies++;
                    this.state.save('stats', s.stats);
                    let su = Utils.getSafeUser();
                    if(su !== 'Guest') DB.patch(`/cloud_sync/${su}`, {stats: s.stats}).catch(()=>{});

                    window.location.reload();
                } catch (err) {
                    this._isActionLocked = false;
                    Utils.progress('Ошибка публикации', 'error');
                }
            })();
        }

        initCuratorMenu() {
            if(!this.state.get().curatorMenu) return;
            if(!window.location.pathname.includes('/forums/') || window.location.pathname.includes('/threads/')) return;
            const bc = document.querySelector('.p-breadcrumbs');
            if(!bc || !bc.textContent.toLowerCase().includes('жалобы')) return;
            let act = document.querySelector('.p-title-pageAction');
            if(!act) return;

            UIHelpers.addPageAction('br-cur-btn', '<i class="bx bx-spreadsheet" style="font-size:16px;margin-right:6px;transform:translateY(1px);"></i>Отчет КФ', () => this.openCuratorMenu());
        }

        openCuratorMenu() {
        let q=JSON.parse(localStorage.getItem('br_curator_log')||'[]');
        const td=new Date().toLocaleDateString('ru-RU',{timeZone:"Europe/Moscow",year:'numeric',month:'2-digit',day:'2-digit'}), qt=parseInt(this.state.get().curatorQuota)||50, nT=Date.now();
        q=q.filter(x=>!x.date||(nT-new Date(x.date.split('.').reverse().join('-')).getTime()<=604800000));
        localStorage.setItem('br_curator_log',JSON.stringify(q));

        let dts=[...new Set(q.map(x=>x.date||td))]; if(!dts.includes(td)) dts.push(td);
        dts.sort((a,b)=>b.split('.').reverse().join('').localeCompare(a.split('.').reverse().join('')));
        let wDts=Array.from({length:7},(_,i)=>new Date(nT-i*86400000).toLocaleDateString('ru-RU',{timeZone:"Europe/Moscow",year:'numeric',month:'2-digit',day:'2-digit'}));

        const sCs=[['all','#00e5ff','Всего','📊'],['ok','#4ade80','Одобрено','✅'],['no','#ff5555','Отказано','❌'],['tech','#c084fc','Тех. спец','⚙️']].map(([id,c,t,ic])=>`<div class="br-stat-card" style="background:color-mix(in srgb,${c} 8%,transparent);border:1px solid color-mix(in srgb,${c} 20%,transparent)"><div style="font-size:14px;margin-bottom:2px;filter:drop-shadow(0 2px 4px #0008)">${ic}</div><div id="br-cur-t-${id}" class="br-stat-val" style="color:${c};text-shadow:0 0 10px color-mix(in srgb,${c} 50%,transparent)">0</div><div style="font-size:8px;color:#aaa;text-transform:uppercase;font-weight:800;letter-spacing:.5px;text-align:center">${t}</div></div>`).join('');

        const c=`<div class="br-content" style="padding:0"><div id="br-cur-my-view" style="padding:20px;display:flex;flex-direction:column;gap:16px"><div style="display:flex;gap:10px"><div class="br-inp-wrap"><span class="br-inp-lbl">НИКНЕЙМ</span><input type="text" id="br-cur-nick" class="br-input br-inp-tall" value="${Utils.getUser()}"></div><div class="br-inp-wrap"><span class="br-inp-lbl">ДАТА</span><select id="br-cur-date-sel" class="br-select br-inp-tall">${dts.map(d=>`<option value="${d}">${d===td?'Сегодня ('+d+')':d}</option>`).join('')}</select></div></div><div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.05);border-radius:16px;padding:16px;box-shadow:inset 0 0 10px #0003"><div id="br-cur-progress-wrap" style="margin-bottom:12px"></div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${sCs}</div></div><div style="display:flex;flex-direction:column;gap:8px"><span style="font-size:10px;color:#666;font-weight:800;text-transform:uppercase;letter-spacing:1px;margin-left:4px">📜 Лог за день</span><div id="br-cur-list" style="max-height:160px;overflow-y:auto;scrollbar-width:thin;display:flex;flex-direction:column;gap:6px;padding-right:4px"></div></div><div style="display:flex;gap:10px"><button id="br-cur-copy" class="br-btn-save br-btn-cur" style="flex:2;background:linear-gradient(135deg,var(--br-primary),var(--br-accent))">📋СКОПИРОВАТЬ ОТЧЕТ</button><button id="br-cur-week" class="br-btn-save br-btn-cur br-btn-cyan" style="box-shadow:none">НЕДЕЛЯ</button></div><button id="br-cur-open-ctrl" class="br-btn-save br-btn-cur" style="display:none;background:rgba(192,132,252,.1);color:#c084fc;border:1px solid #c084fc;box-shadow:none;margin-top:-5px">👑 ПАНЕЛЬ РУКОВОДСТВА</button></div><div id="br-cur-ctrl-view" style="display:none;padding:20px;flex-direction:column;gap:15px"><div style="display:flex;gap:10px"><button id="br-ctrl-back" class="br-btn-reset" style="width:42px;height:42px;border-radius:12px;color:#fff;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.1)">◀</button><button id="br-ctrl-show-list-btn" class="br-btn-save br-btn-cur br-btn-cyan">+ ДОБАВИТЬ КУРАТОРА</button></div><div id="br-ctrl-staff-dropdown" style="display:none;flex-direction:column;gap:6px;background:rgba(0,0,0,.6);border:1px solid rgba(0,229,255,.3);border-radius:12px;padding:12px;max-height:220px;overflow-y:auto;scrollbar-width:thin;backdrop-filter:blur(10px)"></div><div class="br-inp-wrap"><span class="br-inp-lbl">ДАТА ПРОВЕРКИ</span><select id="br-ctrl-date-sel" class="br-select br-inp-tall">${wDts.map(d=>`<option value="${d}">${d===td?'Сегодня ('+d+')':d}</option>`).join('')}</select></div><div id="br-ctrl-grid" style="display:flex;flex-direction:column;gap:12px;max-height:400px;overflow-y:auto;scrollbar-width:thin;padding-right:4px"></div></div></div>`;

        const {close,modal}=this.buildModal('br-curator-modal','440px','',UIHelpers.hModalHead('Отчет КФ'),c);
        let cD=[],cTot=0,cT=0,cO=0,cDn=0;

        const rD=(sD)=>{
            cD=q.filter(x=>(x.date||td)===sD);cTot=cD.length;cT=cD.filter(x=>x.prefix==13).length;cO=cD.filter(x=>x.prefix==8).length;cDn=cD.filter(x=>x.prefix==4||x.prefix==7).length;
            ['all','ok','no','tech'].forEach((id,i)=>modal.querySelector('#br-cur-t-'+id).innerText=[cTot,cO,cDn,cT][i]);
            const pC=cTot>=qt?'#4ade80':(cTot>qt/2?'#facc15':'#ff5555');
            modal.querySelector('#br-cur-progress-wrap').innerHTML=`<div style="display:flex;justify-content:space-between;align-items:flex-end;font-size:11px;color:#888;margin-bottom:8px;font-weight:800;text-transform:uppercase;letter-spacing:.5px"><span>Норма за день</span><span style="color:${pC};font-weight:900;font-size:14px;text-shadow:0 0 10px ${pC}80">${cTot} <span style="font-size:10px;color:#666">/ ${qt}</span></span></div><div style="height:6px;background:#0008;border-radius:6px;overflow:hidden;box-shadow:inset 0 1px 3px #0008;position:relative"><div style="position:absolute;left:0;top:0;height:100%;width:${Math.min(100,cTot/qt*100)}%;background:${pC};transition:.6s ease;box-shadow:0 0 10px ${pC};border-radius:6px"></div></div>`;
            const pN={13:'Тех. спецу',2:'На рассмотрении',8:'Одобрено',10:'Команде Проекта',12:'Гл. Администратору',14:'Ожидание',9:'Ожидание',1:'Важно'};
            modal.querySelector('#br-cur-list').innerHTML=cD.length?cD.map(x=>{
                let pc=x.prefix==8?'#4ade80':(x.prefix==4||x.prefix==7?'#ff5555':(x.prefix==13?'#c084fc':'#00e5ff'));
                return `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.05);border-radius:10px;font-size:11px;color:#ccc"><div style="display:flex;align-items:center;gap:10px"><span style="color:#666;font-size:10px;font-weight:700">${x.time.substring(0,5)}</span><a href="https://forum.blackrussia.online/threads/${x.id}/" target="_blank" style="color:#fff;text-decoration:none;font-weight:800">#${x.id}</a></div><span style="background:color-mix(in srgb,${pc} 15%,transparent);color:${pc};padding:3px 8px;border-radius:6px;font-size:9px;font-weight:800;letter-spacing:.5px;text-transform:uppercase">${pN[x.prefix]||'Префикс '+x.prefix}</span></div>`;
            }).join(''):'<div style="color:#666;text-align:center;padding:20px;font-size:11px;background:#0003;border-radius:12px;border:1px dashed #fff1">Нет проверок</div>';
        };
        const sel=modal.querySelector('#br-cur-date-sel'); sel.onchange=()=>rD(sel.value); rD(sel.value);

        modal.querySelector('#br-cur-copy').onclick=()=>{
            const n=modal.querySelector('#br-cur-nick').value.trim(), tL=cD.filter(x=>x.prefix==13).map(x=>x.url||`https://forum.blackrussia.online/threads/${x.id}/`).join('\n');
            if(navigator.clipboard)navigator.clipboard.writeText(`1. Ваш NickName: ${n}\n2. Количество рассмотренных тем ${sel.value===td?'за сегодня':`за ${sel.value}`}: ${cTot}\n3. Количество тем, переданных Техническому специалисту: ${cT}${tL?'\n\nСсылки на переданные темы:\n'+tL:''}`);
            Utils.notify('Отчет скопирован','check');
        };
        modal.querySelector('#br-cur-week').onclick=()=>{
            const n=modal.querySelector('#br-cur-nick').value.trim(), tL=q.filter(x=>x.prefix==13).map(x=>x.url||`https://forum.blackrussia.online/threads/${x.id}/`).join('\n');
            if(navigator.clipboard)navigator.clipboard.writeText(`1. Ваш NickName: ${n}\n2. Количество рассмотренных тем за неделю: ${q.length}\n3. Количество тем, переданных Техническому специалисту: ${q.filter(x=>x.prefix==13).length}${tL?'\n\nСсылки на переданные темы:\n'+tL:''}`);
            Utils.notify('Отчет скопирован','check');
        };

        const su=Utils.getSafeUser();
        DB.get(`/chat/roles/${su}`).then(r=>{if(r==='owner'||r==='mod')modal.querySelector('#br-cur-open-ctrl').style.display='block'});

        const mV=modal.querySelector('#br-cur-my-view'),cV=modal.querySelector('#br-cur-ctrl-view'),cG=modal.querySelector('#br-ctrl-grid'),cS=modal.querySelector('#br-ctrl-date-sel');
        const rCG=()=>{
            let tr=JSON.parse(localStorage.getItem('br_tracked_staff')||'[]');
            if(!tr.length)return cG.innerHTML='<div style="text-align:center;color:#666;font-size:11px;padding:30px;background:#0003;border-radius:16px;border:1px dashed #fff1">Добавьте кураторов для отслеживания.</div>';
            cG.innerHTML=`<div style="text-align:center;color:#00e5ff;font-size:12px;padding:20px">${UIHelpers.loader(16)} Загрузка...</div>`;
            Promise.all(tr.map(n=>DB.get(`/cloud_sync/${n}/curator_log`).then(d=>({n,d})).catch(()=>({n,d:null})))).then(R=>{
                let hBuf = '';
                R.forEach(({n,d})=>{
                    let t=0,o=0,no=0,tc=0,wt=0,lA="Нет актива";
                    let lA_arr=d?(Array.isArray(d)?d:Object.values(d)).filter(Boolean):[];
                    if(lA_arr.length){
                        lA_arr.forEach(x => {
                            if((x.date||td)===cS.value){
                                t++;
                                if(x.prefix==8) o++;
                                else if(x.prefix==4||x.prefix==7) no++;
                                else if(x.prefix==13) tc++;
                                else if(x.prefix==14||x.prefix==2) wt++;
                                if(lA === 'Нет актива' || x.time > lA) lA = x.time;
                            }
                        });
                        if(lA !== 'Нет актива') lA = lA.substring(0,5);
                    }
                    const pC=t>=qt?'#4ade80':(t>0?'#00e5ff':'#666');
                    hBuf += `<div style="background:rgba(20,20,25,.6);border:1px solid #fff1;border-top:1px solid #fff2;border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:12px;box-shadow:0 8px 20px #0005;animation:br-unfold .3s ease"><div style="display:flex;justify-content:space-between;align-items:flex-start"><div style="display:flex;align-items:center;gap:10px"><div style="width:38px;height:38px;border-radius:12px;background:linear-gradient(135deg,#fff1,#0008);border:1px solid #fff2;display:flex;align-items:center;justify-content:center;font-size:16px;color:#fff;font-weight:900;box-shadow:0 4px 10px #0005">${n[0].toUpperCase()}</div><div style="display:flex;flex-direction:column"><span style="color:#fff;font-size:14px;font-weight:800;letter-spacing:.5px">${n}</span><span style="color:#aaa;font-size:10px;font-weight:600;margin-top:2px">Актив: <b style="color:${lA==='Нет актива'?'#ff5555':'#ddd'}">${lA}</b></span></div></div><div style="display:flex;flex-direction:column;align-items:flex-end"><span style="color:#888;font-size:9px;font-weight:800;text-transform:uppercase;letter-spacing:.5px">Норма</span><span style="color:${pC};font-size:22px;font-weight:900;line-height:1;text-shadow:0 0 10px ${pC}66">${t}</span></div></div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px"><div style="display:flex;gap:6px">${[['Одоб',o,'#4ade80'],['Отк',no,'#ff5555'],['Тех',tc,'#c084fc'],['Ожид',wt,'#facc15']].map(([tx,v,c])=>`<div style="background:color-mix(in srgb,${c} 10\%,transparent);padding:6px;border-radius:8px;display:flex;flex-direction:column;align-items:center;min-width:40px;border:1px solid color-mix(in srgb,${c} 15%,transparent)"><span style="color:${c};font-size:14px;font-weight:900;line-height:1.2">${v}</span><span style="color:${c};font-size:8px;opacity:.8;text-transform:uppercase;font-weight:800;letter-spacing:.5px">${tx}</span></div>`).join('')}</div><button class="br-ctrl-del" data-nick="${n}" style="background:rgba(255,50,50,.1);border:1px solid rgba(255,50,50,.1);color:#ff5555;width:34px;height:34px;border-radius:10px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:.2s" onmouseover="this.style.background='#ff5555';this.style.color='#fff'" onmouseout="this.style.background='rgba(255,50,50,.1)';this.style.color='#ff5555'">✕</button></div><div style="width:100%;height:4px;background:#0006;border-radius:4px;overflow:hidden;margin-top:4px;box-shadow:inset 0 1px 2px #0008"><div style="width:${Math.min(100,t/qt*100)}%;height:100%;background:${pC};box-shadow:0 0 8px ${pC};transition:.4s ease"></div></div></div>`;
                });
                cG.innerHTML = hBuf;
            });
            cG.onclick = (e) => {
                const btn = e.target.closest('.br-ctrl-del');
                if(!btn) return;
                this.haptic();
                const n = btn.getAttribute('data-nick');
                if(confirm(`Удалить ${n}?`)) { let tr = JSON.parse(localStorage.getItem('br_tracked_staff')||'[]'); tr=tr.filter(x=>x!==n); localStorage.setItem('br_tracked_staff',JSON.stringify(tr)); rCG(); }
            };
        };
        cS.onchange=rCG;
        modal.querySelector('#br-cur-open-ctrl').onclick=()=>{mV.style.display='none';cV.style.display='flex';rCG()};
        modal.querySelector('#br-ctrl-back').onclick=()=>{cV.style.display='none';mV.style.display='flex'};

        const sL=modal.querySelector('#br-ctrl-show-list-btn'), sD=modal.querySelector('#br-ctrl-staff-dropdown');
        sL.onclick=()=>{
            this.haptic(); if(sD.style.display==='flex') return sD.style.display='none';
            sD.style.display='flex';sD.innerHTML='<div style="color:#aaa;font-size:11px;text-align:center;padding:10px">Загрузка...</div>';
            DB.get('/active_curators').then(d=>{
                if(!d)return sD.innerHTML='<div style="color:#888;font-size:11px;text-align:center;padding:10px">Нет кураторов</div>';
                let tr=JSON.parse(localStorage.getItem('br_tracked_staff')||'[]'), av=Object.keys(d).filter(n=>!tr.includes(n)).sort();
                if(!av.length) return sD.innerHTML='<div style="color:#4ade80;font-size:11px;text-align:center;font-weight:bold;padding:10px">Все отслеживаются</div>';
                sD.innerHTML='';
                av.forEach(n=>{
                    const b=document.createElement('div');b.style.cssText='background:#fff1;border:1px solid #fff1;color:#fff;padding:10px 14px;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer;transition:.2s;display:flex;justify-content:space-between;align-items:center';
                    b.innerHTML=`<span>${n}</span><span style="background:rgba(0,229,255,.15);color:#00e5ff;padding:4px 10px;border-radius:8px;font-size:9px;text-transform:uppercase">Добавить</span>`;
                    b.onmouseover=()=>{b.style.background='rgba(0,229,255,.1)';b.style.borderColor='rgba(0,229,255,.3)'};b.onmouseout=()=>{b.style.background='#fff1';b.style.borderColor='#fff1'};
                    b.onclick=()=>{this.haptic();let ct=JSON.parse(localStorage.getItem('br_tracked_staff')||'[]');if(!ct.includes(n)){ct.unshift(n);localStorage.setItem('br_tracked_staff',JSON.stringify(ct));rCG();Utils.notify(`${n} добавлен`,'check')}b.remove();if(!sD.children.length)sD.style.display='none'}; sD.appendChild(b);
                });
            }).catch(()=>sD.innerHTML='<div style="color:#ff5555;font-size:11px;text-align:center;padding:10px">Ошибка</div>');
        };
    }

        initFastMove() {
            if(!this.state.get().fastMove) return;
            const match = window.location.href.match(/threads\/(?:.*?\.)?(\d+)\/?/);
            if(!match) return;
            const threadId = match[1];

            let actions = document.querySelector('.p-title-pageAction');
            if(!actions) {
                const title = document.querySelector('.p-title');
                if(title) {
                    actions = document.createElement('div');
                    actions.className = 'p-title-pageAction';
                    title.appendChild(actions);
                } else return;
            }

            UIHelpers.addPageAction('br-fast-move-btn', '<i class="bx bx-transfer" style="font-size:16px;margin-right:6px;transform:translateY(1px);"></i><span>Move</span>', () => this.openMoveModal(threadId));
        }

        openMoveModal(threadId) {
            let moves = [];
            try { moves = JSON.parse(this.state.get().moveButtons); } catch(e){}

            let listHtml = '<style>.br-move-item-btn{background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);padding:12px 16px;border-radius:calc(var(--br-rad) - 4px);cursor:pointer;transition:var(--br-speed);display:flex;align-items:center;justify-content:space-between;width:100%}.br-move-item-btn:hover{background:var(--br-primary);border-color:transparent;transform:translateY(-2px);box-shadow:0 5px 15px rgba(0,0,0,0.3)}.br-move-item-btn .br-mv-txt{font-size:13px;font-weight:800;background:linear-gradient(90deg,#fff,#999);-webkit-background-clip:text;-webkit-text-fill-color:transparent;transition:var(--br-speed)}.br-move-item-btn:hover .br-mv-txt{background:none;-webkit-text-fill-color:#fff}.br-move-item-btn svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2;color:#888;transition:var(--br-speed)}.br-move-item-btn:hover svg{color:#fff;transform:translateX(4px)}</style>';

            const escapeHTML = Utils.escapeHTML;

            if(moves.length === 0) {
                listHtml += '<div style="padding:20px; text-align:center; color:#888; font-size:13px; font-weight:600;">Пусто. Настройте кнопки в меню.</div>';
            } else {
                listHtml += '<div style="display:flex; flex-direction:column; gap:8px;">';
                moves.forEach((m, i) => {
                    listHtml += `<button class="br-move-item-btn" data-idx="${i}"><span class="br-mv-txt">${escapeHTML(m.name)}</span><svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></button>`;
                });
                listHtml += '</div>';
            }

            const h = UIHelpers.hModalHead('Перенести тему');
            const c = `<div class="br-content" style="padding:16px 20px;">${listHtml}</div>`;

            const { close, modal } = this.buildModal('br-move-modal', '320px', '', h, c);

            modal.querySelector('.br-content').onclick = (e) => {
                const b = e.target.closest('.br-move-item-btn');
                if (!b) return;

                const idx = b.getAttribute('data-idx');
                const m = moves[idx];
                let nodeId = null;
                const idMatch = m.url.match(/\.(\d+)(?:\/|$)/);
                if(idMatch) nodeId = idMatch[1];
                else if(/^\d+$/.test(m.url.trim())) nodeId = m.url.trim();

                if(!nodeId) return alert('Неверная ссылка раздела');

                this.moveThread(threadId, nodeId, b, close);
            };
        }

        moveThread(tId, nodeId, btnElement, onSuccessClose) {
            const originalContent = btnElement.innerHTML;
            btnElement.innerHTML = UIHelpers.loader(18);
            btnElement.style.pointerEvents = 'none';
            btnElement.style.justifyContent = 'center';

            const fd = UIHelpers.getXFData();
            fd.append('target_node_id', nodeId);
            fd.append('redirect_type', 'none');
            fd.append('notify_watchers', '1');
            fd.append('starter_alert', '1');
            fd.append('starter_alert_reason', '');

            fetch(`/threads/${tId}/move`, {
                method: 'POST',
                body: fd,
                headers: { 'X-Requested-With': 'XMLHttpRequest' }
            })
            .then(async response => {
                const text = await response.text();
                try { return JSON.parse(text); }
                catch (e) { throw new Error('server_error'); }
            })
            .then(data => {
                if(data.status === 'ok' || data.redirect) {
                    const s = this.state.get();
                    if(!s.stats) s.stats = JSON.parse(JSON.stringify(CONST.DEFAULTS.stats));
                    s.stats.moves++;
                    this.state.save('stats', s.stats);
                    let su = Utils.getSafeUser();
                    if(su !== 'Guest') DB.patch(`/cloud_sync/${su}`, {stats: s.stats});
                    Utils.notify('Тема успешно перенесена', 'check');
                    if(onSuccessClose) onSuccessClose();
                    setTimeout(() => location.reload(), 800);
                } else {
                    let errTxt = 'Ошибка переноса';
                    if (data.errors && Array.isArray(data.errors)) errTxt = data.errors[0];
                    else if (data.errors && typeof data.errors === 'object') errTxt = Object.values(data.errors)[0] || 'Ошибка данных';
                    else if (data.error) errTxt = data.error;
                    Utils.notify(errTxt, 'error');
                    throw new Error('handled');
                }
            })
            .catch(e => {
                if (e.message !== 'handled') {
                    Utils.notify('Ошибка сети (или нет прав на перенос)', 'error');
                }
                btnElement.innerHTML = originalContent;
                btnElement.style.pointerEvents = 'auto';
                btnElement.style.justifyContent = 'space-between';
            });
        }
renderImgbbHistory() {
            const c = document.getElementById('br-imgbb-history');
            if (!c) return;
            let h = [];
            try { h = JSON.parse(this.state.get().imgbbHistory); } catch (e) {}

            c.innerHTML = '';
            if (!h.length) {
                c.appendChild(Utils.createEl('div', { text: 'История пуста', style: { textAlign: 'center', padding: '10px' } }));
                return;
            }

            h.forEach(x => {
                const link = Utils.createEl('a', {
                    href: x.url, target: '_blank', text: x.name,
                    style: { color: 'var(--br-primary)', textDecoration: 'none', fontWeight: '700', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '60%' }
                });

                const btn = Utils.createEl('span', {
                    text: '📋 Копировать',
                    style: { color: '#666', cursor: 'pointer', transition: 'var(--br-speed)', background: 'rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: '6px' },
                    onmouseover: () => { btn.style.color = '#fff'; btn.style.background = 'var(--br-primary)'; },
                    onmouseout: () => { btn.style.color = '#666'; btn.style.background = 'rgba(255,255,255,0.05)'; },
                    onclick: () => { if (navigator.clipboard) navigator.clipboard.writeText(`[IMG]${x.url}[/IMG]`); Utils.notify('Скопировано', 'check'); }
                });

                const row = Utils.createEl('div', {
                    style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '6px' }
                }, [link, btn]);

                c.appendChild(row);
            });
        }

        initImgbbUploader() {
            if (!this.state.get().imgbbEnabled || (!window.location.pathname.includes('/threads/') && !window.location.pathname.includes('/conversations/'))) {
                document.querySelectorAll('.br-imgbb-add').forEach(e => e.remove());
                if (this.imgbbObserver) { this.imgbbObserver.disconnect(); this.imgbbObserver = null; }
                return;
            }
            const k = this.state.get().imgbbKey;
            if (!k) return;

            Array.from(document.forms).forEach(f => {
                const g = f.querySelector('.formButtonGroup-primary, .formButtonGroup, .formSubmitRow-controls');
                if (!g || g.querySelector('.br-imgbb-add')) return;

                const inp = Utils.createEl('input', { type: 'file', accept: 'image/*', style: { display: 'none' } });

                const btn = Utils.createEl('button', {
                    className: 'button br-imgbb-add',
                    html: '<span style="font-size:16px;">🖼️</span> <span style="font-weight:700;font-size:12px;">Загрузить</span>',
                    style: { marginLeft: '8px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px', flexShrink: '0', verticalAlign: 'middle', animation: 'br-dyn-pop var(--br-speed) var(--br-ease) backwards', overflow: 'hidden', whiteSpace: 'nowrap' },
                    onclick: (e) => { e.preventDefault(); inp.click(); }
                });

                inp.onchange = async e => {
                    const file = e.target.files[0];
                    if (!file) return;
                    const origHtml = btn.innerHTML;
                    btn.innerHTML = UIHelpers.loader(16);
                    btn.style.pointerEvents = 'none';

                    const fd = new FormData();
                    fd.append('image', file);

                    try {
                        const r = await fetch(`https://api.imgbb.com/1/upload?key=${k}`, { method: 'POST', body: fd });
                        const res = await r.json();

                        if (res.success) {
                            let h = [];
                            try { h = JSON.parse(this.state.get().imgbbHistory); } catch (err) {}
                            h.unshift({ name: file.name, url: res.data.url });
                            if (h.length > 20) h = h.slice(0, 20);

                            this.state.save('imgbbHistory', JSON.stringify(h));

                            const su = Utils.getSafeUser();
                            if (su !== 'Guest' && this.state.get().autoSync !== false) {
                                DB.put(`/cloud_sync/${su}/imgbbHistory`, h).catch(() => {});
                            }

                            this.renderImgbbHistory();
                            this.showImgbbResultModal(res.data.url);
                        } else Utils.notify('Ошибка сервера ImgBB', 'error');
                    } catch (err) { Utils.notify('Ошибка загрузки', 'error'); }
                    finally { btn.innerHTML = origHtml; btn.style.pointerEvents = 'auto'; inp.value = ''; }
                };

                g.append(inp, btn);
            });
        }

   checkAdminMessages() {
        const su = Utils.getSafeUser();
        const isO = (this.chatData.roles || {})[su] === 'owner';

        const g = document.getElementById('ui-dev-messages-group');
        const t = document.getElementById('ui-dev-message-text');
        const msg = this.chatData.global_msg;

        if (g && t) {
            if (msg) {
                if (isO) {
                    t.innerHTML = `<textarea id="br-global-edit" class="br-input" style="width:100%;height:80px;resize:none;margin-bottom:8px;font-size:12px">${msg}</textarea><button id="br-global-save" class="br-btn-save" style="width:100%;height:32px;font-size:10px">СОХРАНИТЬ</button>`;
                    document.getElementById('br-global-save').onclick = () => {
                        const nT = document.getElementById('br-global-edit').value.trim();
                        if(nT) DB.put('/chat/global_msg', nT);
                        else DB.delete('/chat/global_msg');
                        Utils.notify('Обновлено', 'check');
                    }
                } else {
                    t.innerHTML = `<div>${msg}</div>`;
                }
                g.style.display = 'block';
                if (msg !== GM_getValue('br_last_read_global', '')) {
                    document.getElementById('br-gear')?.classList.add('br-has-notify');
                    document.getElementById('br-gear-btn')?.classList.add('br-has-notify');
                    document.querySelector('.br-nav-item[data-tab="6"]')?.classList.add('br-has-notify');
                }
            } else {
                if (isO) {
                    g.style.display = 'block';
                    t.innerHTML = `<textarea id="br-global-edit" class="br-input" style="width:100%;height:80px;resize:none;margin-bottom:8px;font-size:12px" placeholder="Глобальное сообщение всем юзерам..."></textarea><button id="br-global-save" class="br-btn-save" style="width:100%;height:32px;font-size:10px">СОХРАНИТЬ</button>`;
                    document.getElementById('br-global-save').onclick = () => {
                        const nT = document.getElementById('br-global-edit').value.trim();
                        if(nT) DB.put('/chat/global_msg', nT);
                        else DB.delete('/chat/global_msg');
                        Utils.notify('Обновлено', 'check');
                    }
                } else {
                    g.style.display = 'none';
                }
            }
        }

        const tab6 = document.getElementById('br-tab-6');
        if (tab6 && isO && !document.getElementById('br-owner-panic-btn')) {
            const pb = document.createElement('button');
            pb.id = 'br-owner-panic-btn';
            pb.className = 'br-btn-reset';
            pb.style.cssText = 'width:100%;height:40px;border-radius:12px;font-size:11px;font-weight:900;background:rgba(255,50,50,0.1);color:#ff5555;border:1px dashed rgba(255,50,50,0.4);margin-bottom:15px;text-transform:uppercase;letter-spacing:1px;cursor:pointer;transition:0.2s;';
            pb.innerHTML = 'АВАРИЙНЫЙ СБРОС КЭШЕЙ СКРИПТА';
            pb.onmouseover = () => { pb.style.background = '#ff5555'; pb.style.color = '#fff'; };
            pb.onmouseout = () => { pb.style.background = 'rgba(255,50,50,0.1)'; pb.style.color = '#ff5555'; };
            pb.onclick = () => {
                if(this.haptic) this.haptic();
                if(confirm('Сбросить ВСЕ локальные кэши баз данных, чата, галереи и шаблонов?\n\nЭто принудительно стянет свежие данные с Firebase.')) {
                    localStorage.removeItem('br_chat_meta_cache');
                    sessionStorage.removeItem('br_gallery_cache');
                    sessionStorage.removeItem('br_tpl_cache_CF');
                    localStorage.removeItem('br_b_c');
                    if(Utils.notify) Utils.notify('Кэши сброшены. Перезагрузка...', 'check');
                    setTimeout(() => window.location.reload(), 800);
                }
            };
            tab6.insertBefore(pb, tab6.lastElementChild);
        }
    }

       buildModal(id, w, s, h, c, onCloseCb = null) {
            const existing = document.getElementById(id);
            if (existing) {
                if (typeof existing._brCleanup === 'function') existing._brCleanup();
                existing.remove();
            }

            const m = document.createElement('div');
            m.id = id;
            m.className = 'br-ui';
            m.style.zIndex = '100010';
            m.innerHTML = `<div class="br-box" style="width:90vw;max-width:${w};${s}">${h}${c}</div>`;
            (document.body || document.documentElement).appendChild(m);

            requestAnimationFrame(() => { m.classList.add('active'); if(id !== 'br-chat-modal') document.body.style.overflow = 'hidden'; });

            const controller = new AbortController();
            m._abortSignal = controller.signal;

            const cleanupTasks = [];
            m._addCleanup = (task) => {
                if (typeof task === 'function') cleanupTasks.push(task);
            };

            const x = () => {
                if (m._isClosing) return;
                m._isClosing = true;
                const box = m.querySelector('.br-box');
                if (box) {
                    box.style.transform = 'scale(0.9) translateY(20px)';
                    box.style.opacity = '0';
                }
                m.style.opacity = '0';
                m.style.backdropFilter = 'blur(0px)';
                m.style.webkitBackdropFilter = 'blur(0px)';

                controller.abort();

                cleanupTasks.forEach(task => {
                    try { task(); } catch (e) {}
                });

                if (typeof onCloseCb === 'function') onCloseCb();
                if (id !== 'br-chat-modal') document.body.style.overflow = '';
                 setTimeout(() => m.remove(), (parseFloat(this.state.get().smooth) || 0.3) * 1000);
               };

            m._brCleanup = x;

            const b = m.querySelector('.br-btn-close');
            if (b) b.onclick = x;

            m.onclick = e => { if (e.target === m) { const isTop = Array.from(document.querySelectorAll('.br-ui')).pop() === m; if(isTop) x(); } };

            return { modal: m, close: x, addCleanup: m._addCleanup };
        }

        showUpdateModal(oldVer, newVer) {
            const h = `<div class="br-header" style="padding:20px; text-align:center; flex-direction:column; gap:10px;"><div style="font-size:45px; line-height:1; animation:brTFloat 2s ease-in-out infinite;">🚀</div><div class="br-title" style="font-size:16px; justify-content:center;"><span style="background:linear-gradient(90deg, #fff, var(--br-primary));-webkit-background-clip:text;-webkit-text-fill-color:transparent;">ДОСТУПНО ОБНОВЛЕНИЕ!</span></div></div>`;
            const c = `<div class="br-content" style="padding:0 20px 20px; text-align:center;"><div style="font-size:13px; color:#aaa; line-height:1.5; margin-bottom:15px;">Вышла новая версия <b>Black Russia Style</b>.<br>У вас: <span style="color:#ff5555">${oldVer}</span> ➝ Новая: <span style="color:#4ade80">${newVer}</span></div><div style="font-size:11px; color:#888; background:rgba(255,255,255,0.05); padding:10px; border-radius:10px; margin-bottom:20px;">Рекомендуем обновить скрипт, чтобы получить новые функции и исправления багов.</div><div style="display:flex; gap:10px;"><a href="https://update.greasyfork.org/scripts/565549/%E2%9C%A8%20Black%20Russia%20Style%20Forum.user.js" class="br-btn-save" style="text-decoration:none; flex:2;">ОБНОВИТЬ СЕЙЧАС</a><button id="br-upd-close" class="br-btn-reset" style="flex:1; height:45px; border-radius:14px; background:rgba(255,255,255,0.05); color:#888; font-size:11px; font-weight:800;">ПОЗЖЕ</button></div></div>`;
            const { close, modal } = this.buildModal('br-update-modal', '340px', 'border-color:var(--br-primary); box-shadow:0 20px 60px rgba(0,0,0,0.8), 0 0 20px rgba(var(--br-tint), 0.3);', h, c);
            const uc = modal.querySelector('#br-upd-close');
            const ub = modal.querySelector('.br-btn-save');
            if(uc) uc.onclick = close;
            if(ub) ub.onclick = close;
        }

        showImgbbResultModal(url) {
            const h = UIHelpers.hModalHead('Успешно загружено');
            const c = `<div class="br-content" style="padding:20px; display:flex; flex-direction:column; gap:15px; text-align:center;"><span style="font-size:12px; color:#888; font-weight:600; line-height:1.4;">Изображение загружено.<br>Скопируйте ссылку для вставки:</span><input class="br-input" id="br-imgbb-res-url" value="[IMG]${url}[/IMG]" readonly style="text-align:center; font-family:monospace; font-size:12px; color:#fff;"><button id="br-imgbb-copy-btn" class="br-btn-save" style="height:40px; margin-top:5px; font-size:12px;">СКОПИРОВАТЬ И ЗАКРЫТЬ</button></div>`;
            const { close, modal } = this.buildModal('br-imgbb-modal', '320px', '', h, c);
            const cb = modal.querySelector('#br-imgbb-copy-btn');
            const iu = modal.querySelector('#br-imgbb-res-url');
            if(cb) cb.onclick = () => {
                iu.select();
                if(navigator.clipboard && navigator.clipboard.writeText) {                    navigator.clipboard.writeText(iu.value).then(() => { Utils.notify('Скопировано', 'check'); close(); }).catch(() => { document.execCommand('copy'); Utils.notify('Скопировано', 'check'); close(); });
                } else {
                    document.execCommand('copy'); Utils.notify('Скопировано', 'check'); close();
                }            };        }

       initAdaptiveDock() {
            document.addEventListener('focusin', (e) => {
                if (e.target.closest('input, textarea, [contenteditable="true"]') && this.dockElement) {
                    this.dockElement.classList.add('hide');
                }
            });
            document.addEventListener('focusout', (e) => {
                if (e.target.closest('input, textarea, [contenteditable="true"]') && this.dockElement) {
                    this.dockElement.classList.remove('hide');
                }
            });
        }

        initSLA() {
            if (this.slaInterval) clearInterval(this.slaInterval);
            if (this._slaVisHandler) document.removeEventListener('visibilitychange', this._slaVisHandler);
            if (!this.state.get().slaTimer || window.location.pathname.includes('/threads/')) {
                document.querySelectorAll('.br-sla-item').forEach(el => el.remove());
                return;
            }

            const run = () => {
                const limit = this.state.get().slaLength * 3600 * 1000;
                const maxDays = 50 * 24 * 3600 * 1000;
                const now = Date.now();
                const rows = document.querySelectorAll('.structItem:not(.structItem--note):not(.is-deleted)');
                const updates = [];
                rows.forEach(row => {
                    const isLocked = row.querySelector('.structItem-status--locked');
                    const isSticky = row.querySelector('.structItem-status--sticky');
                    if(isLocked && !isSticky) return;
                    const timeEl = row.querySelector('.structItem-startDate time');
                    if(!timeEl) return;
                    const created = Number(timeEl.dataset.brTime || (timeEl.dataset.brTime = parseInt(timeEl.getAttribute('data-time')) * 1000));
                    const diff = now - created;
                    if(diff > maxDays) return;
                    const partsList = row.querySelector('.structItem-parts');
                    if(!partsList) return;
                    let slaLi = partsList.querySelector('.br-sla-item');
                    let isNew = false;
                    if(!slaLi) {
                        slaLi = document.createElement('li');
                        slaLi.className = 'br-sla-item';
                        isNew = true;
                    }
                    const percent = Math.min(100, (diff / limit) * 100);
                    let color = '#4ade80';
                    if(percent > 50) color = '#facc15';
                    if(percent > 85) color = '#f87171';
                    let timeStr = '';
                    if(diff > 86400000) {
                        timeStr = `${Math.floor(diff / 86400000)}д ${Math.floor((diff % 86400000) / 3600000)}ч`;
                    } else {
                        timeStr = `${Math.floor(diff / 3600000)}ч ${Math.floor((diff % 3600000) / 60000)}м`;
                    }
                    if(isNew || slaLi.dataset.time !== timeStr) {
                        updates.push({ partsList, slaLi, isNew, timeStr, color, percent });
                    }
                });
                updates.forEach(u => {
                    if (u.isNew) u.partsList.appendChild(u.slaLi);
                    u.slaLi.dataset.time = u.timeStr;
                    u.slaLi.style.color = u.color;
                    u.slaLi.style.setProperty('--sla-perc', `${100 - u.percent}%`);
                    u.slaLi.innerHTML = `<i class="bx bx-time" style="font-size:12px;margin-right:3px;transform:translateY(1px);"></i><span>${u.timeStr}</span>`;
                });
            };

            const startInterval = () => {
                if (this.slaInterval) clearInterval(this.slaInterval);
                this.slaInterval = setInterval(() => {
                    if (document.querySelector('.structItem')) run();
                }, 60000);
            };

            this._slaVisHandler = () => {
                if (document.hidden) {
                    if (this.slaInterval) clearInterval(this.slaInterval);
                } else {
                    run();
                    startInterval();
                }
            };

            document.addEventListener('visibilitychange', this._slaVisHandler);
            run();
            if (!document.hidden) startInterval();
        }

        initScroll() {
            let lastY = window.scrollY;
            let ticking = false;
            window.addEventListener('scroll', () => {
                if (!ticking) {
                    window.requestAnimationFrame(() => {
                        const st = window.scrollY;
                        if (this.dockElement && Math.abs(st - lastY) > 10) {
                            this.dockElement.classList.toggle('hide', st > lastY && st > 100);
                            lastY = st;
                        }
                        ticking = false;
                    });
                    ticking = true;
                }
            }, { passive: true });
        }

        createDock() {
        document.querySelector('.br-dock')?.remove();            document.getElementById('br-gear-btn')?.remove();            document.querySelector('.br-floating-dock')?.remove();

            const s = this.state.get();
            const icon = `<img src="https://i.ibb.co/nNkGyY3N/4d1f736be88587e556b1069822d2038d.gif" style="width:100%;height:100%;border-radius:inherit;object-fit:cover;pointer-events:none;">`;

            if(s.dockEnabled) {
                const d = document.createElement('div'); d.className = 'br-dock';
                this.dockElement = d;
                let l = []; try { l = JSON.parse(s.dockLinks); } catch(e){}
                const cp = window.location.pathname;
                d.innerHTML = `<div class="br-dock-gear" id="br-gear">${icon}</div>` + l.map(x => {
                    if(!x.name || !x.url) return '';
                    let u;
                    try { u = new URL(x.url, window.location.origin).pathname; } catch(e) { u = x.url; }
                    const isA = (u === '/' && cp === '/') || (u !== '/' && cp.startsWith(u));
                    const activeClass = isA ? 'br-active-dock' : '';
if (isA) {
    setTimeout(() => {
        const activeItem = d.querySelector('.br-active-dock');
        if (activeItem) {
            activeItem.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
    }, 100);
}
return `<a href="${x.url}" class="br-dock-item ${activeClass}"><span class="br-dock-txt">${x.name}</span></a>`;
                }).join('');
                (document.body||document.documentElement).appendChild(d);
                const savedScroll = GM_getValue('br_dock_scroll', 0);
                if (savedScroll > 0) requestAnimationFrame(() => d.scrollLeft = savedScroll);
                let st, wTicking = false;
                d.addEventListener('wheel', e => {
                    if (e.deltaY !== 0) {
                        e.preventDefault();
                        if (!wTicking) {
                            window.requestAnimationFrame(() => {
                                d.scrollLeft += e.deltaY;
                                wTicking = false;
                            });
                            wTicking = true;
                        }
                    }
                }, { passive: false });
                d.addEventListener('scroll', Utils.debounce(() => GM_setValue('br_dock_scroll', d.scrollLeft), 150), {passive: true});
                document.getElementById('br-gear').onclick = () => { this.haptic(); this.toggle(); };
            } else {
                const d = document.createElement('div');
                d.className = 'br-floating-dock';
                d.style.cssText = 'position:fixed; z-index:99999; display:flex; gap:8px; align-items:center; touch-action:none; cursor:grab;';
                let [x, y] = [Math.max(0, Math.min(s.gearLeft||20, window.innerWidth-100)), s.gearTop||-1];
                if(y !== -1) {
                    d.style.top = Math.max(0, Math.min(y, window.innerHeight-50)) + 'px';
                    d.style.left = x + 'px';
                } else {
                    d.style.bottom = '20px';
                    d.style.left = x + 'px';
                }
                const b = document.createElement('div');
                b.id = 'br-gear-btn';
                b.className = 'br-dock-gear';
                b.innerHTML = icon;
                b.style.cssText = `background:rgba(20,20,25,0.8); border:1px solid rgba(255,255,255,0.1); width:42px; height:42px; border-radius:12px; backdrop-filter:blur(10px); box-shadow:0 5px 15px rgba(0,0,0,0.4); display:flex; align-items:center; justify-content:center; cursor:pointer; color:var(--br-primary); transition:transform 0.2s, background 0.2s;`;
                b.onmouseover = () => { if(d.getAttribute('data-drag')!=='1') { b.style.transform = 'scale(1.1)'; b.style.background = '#fff'; } };
                b.onmouseout = () => { if(d.getAttribute('data-drag')!=='1') { b.style.transform = 'scale(1)'; b.style.background = 'rgba(20,20,25,0.8)'; } };
                d.appendChild(b);
                (document.body||document.documentElement).appendChild(d);
                this.dockElement = d;

                if (!document.getElementById('br-fd-style')) {
                    const st = document.createElement('style');
                    st.id = 'br-fd-style';
                    st.innerHTML = `
                        .br-floating-dock.hide { pointer-events: none !important; position: fixed !important; display: flex !important; }
                        .br-floating-dock.hide > div { transform: translateY(120px) !important; opacity: 0 !important; }
                        .br-floating-dock > div { transition: transform var(--br-speed) cubic-bezier(0.2, 0.8, 0.2, 1), opacity var(--br-speed) ease, background var(--br-speed) !important; }
                    `;
                    document.head.appendChild(st);
                }

                let isDrg = false, sX, sY, iX, iY, maxW, maxH;
                const ev = e => e.touches ? e.touches[0] : e;

                const move = e => {
                    let c = ev(e), dx = c.clientX - sX, dy = c.clientY - sY;
                    if(Math.abs(dx) > 15 || Math.abs(dy) > 15) {
                        isDrg = true;
                        d.setAttribute('data-drag', '1');
                    }
                    if(isDrg) {
                        if(e.cancelable && e.type !== 'pointermove') e.preventDefault();
                        d.style.left = Math.max(0, Math.min(iX + dx, maxW)) + 'px';
                        d.style.top = Math.max(0, Math.min(iY + dy, maxH)) + 'px';
                        d.style.bottom = d.style.right = 'auto';
                    }
                };
                const up = () => {
                    d.style.cursor = 'grab';
                    ['mousemove','touchmove','mouseup','touchend'].forEach(E => document.removeEventListener(E, moveUp[E]));
                    if(isDrg) {
                        d.style.transition = 'left var(--br-speed) cubic-bezier(0.2, 0.8, 0.2, 1), top var(--br-speed) cubic-bezier(0.2, 0.8, 0.2, 1)';
                        const r = d.getBoundingClientRect();
                        const cX = r.left + (r.width / 2);
                        const nL = cX < window.innerWidth / 2 ? 10 : window.innerWidth - r.width - 10;
                        d.style.left = nL + 'px';
                        setTimeout(() => {
                            this.state.save('gearLeft', nL);
                            this.state.save('gearTop', r.top);
                        }, 400);
                    }
                    setTimeout(() => { isDrg = false; d.removeAttribute('data-drag'); }, 50);
                };
                const moveUp = { 'mousemove': move, 'touchmove': move, 'mouseup': up, 'touchend': up };
                const down = e => {
                    isDrg = false;
                    d.removeAttribute('data-drag');
                    let c = ev(e), r = d.getBoundingClientRect();
                    sX = c.clientX; sY = c.clientY; iX = r.left; iY = r.top;
                    maxW = window.innerWidth - d.offsetWidth; maxH = window.innerHeight - d.offsetHeight;
                    d.style.transition = 'none';
                    d.style.cursor = 'grabbing';
                    ['mousemove','touchmove','mouseup','touchend'].forEach(E => document.addEventListener(E, moveUp[E], {passive:false}));
                };

                d.addEventListener('mousedown', down);
                d.addEventListener('touchstart', down, {passive:true});

                b.onclick = (e) => {
                    if (d.getAttribute('data-drag') === '1') { e.preventDefault(); e.stopPropagation(); return; }
                    this.haptic();
                    if (this.panel) this.toggle();
                };            }        }
        haptic() { if(this.state.get().vibration && navigator.vibrate) navigator.vibrate(this.state.get().vibDur || 3); }

        createPanel() {
            const d=this.state.get(), pR=UIHelpers;
            this.panel=document.createElement('div');this.panel.className='br-ui';

            const styles=`<style>@keyframes brPrevPulse{0%,100%{box-shadow:0 0 0 rgba(0,229,255,0)}50%{box-shadow:0 0 6px rgba(0,229,255,.4)}}.br-prev-toggle{margin-left:12px;font-size:9px;color:#00e5ff;border:1px solid rgba(0,229,255,.4);padding:3px 8px;border-radius:6px;cursor:pointer;text-transform:uppercase;font-weight:800;display:inline-block;transition:.3s;animation:brPrevPulse 2s infinite;background:rgba(0,229,255,.05)}.br-prev-toggle:hover{background:rgba(0,229,255,.15);border-color:#00e5ff;color:#fff;box-shadow:0 0 10px rgba(0,229,255,.6);transform:translateY(-1px)}.br-prev-box{max-height:0;overflow:hidden;transition:max-height .5s cubic-bezier(.4,0,.2,1),margin-top .3s ease,opacity .3s ease;border-radius:8px;opacity:0}.br-prev-box.open{max-height:600px;margin-top:12px;opacity:1}.br-prev-img{width:100%;height:auto;display:block;border-radius:8px;border:1px solid rgba(255,255,255,.1);object-fit:contain}.br-faq-item{border-bottom:1px solid rgba(255,255,255,.05);margin-bottom:5px}.br-faq-head{padding:12px 10px;font-weight:700;font-size:12px;color:#ddd;cursor:pointer;display:flex;justify-content:space-between;align-items:center;transition:.2s;border-radius:8px}.br-faq-head:hover{background:rgba(255,255,255,.03);color:#fff}.br-faq-body{font-size:12px;color:#999;margin-top:5px;display:none;line-height:1.5;padding:12px;background:rgba(0,0,0,.2);border-radius:8px;border:1px solid rgba(255,255,255,.02)}.br-faq-item.open .br-faq-body{display:block;animation:br-unfold .3s var(--br-ease)}.br-faq-item.open .br-faq-head{color:var(--br-primary)}.br-arrow{font-size:10px;transition:.3s;opacity:.5}.br-faq-item.open .br-arrow{transform:rotate(180deg);opacity:1}.br-ver-badge{background:linear-gradient(45deg,var(--br-primary),var(--br-accent));color:#fff;padding:2px 6px;border-radius:4px;font-size:9px;font-weight:800;margin-left:8px}.br-nav{display:flex;padding:15px 10px 0;gap:4px;background:transparent;border-bottom:1px solid rgba(255,255,255,.05);overflow-x:auto;scrollbar-width:none;width:100%;box-sizing:border-box;flex-shrink:0}.br-nav::-webkit-scrollbar{display:none}.br-nav-item{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px 2px;color:#666;font-weight:800;cursor:pointer;font-size:10px;transition:all .3s ease;border:1px solid transparent;border-bottom:2px solid transparent;flex:1 0 auto;min-width:52px;text-transform:uppercase;text-align:center;box-sizing:border-box}.br-nav-item.active{color:#fff;box-shadow:inset 0 0 0 1px var(--br-primary);border-bottom-color:transparent;border-radius:10px;background:rgba(255,255,255,.05)}.br-nav-item .br-tab-icon{display:flex;align-items:center;justify-content:center;margin-bottom:6px;height:28px;transition:transform .2s}.br-nav-item .br-tab-icon svg{width:20px;height:20px;min-width:20px;flex-shrink:0;stroke:currentColor;fill:none;stroke-width:2;transition:.3s;stroke-linecap:round;stroke-linejoin:round;opacity:.5}.br-nav-item.active .br-tab-icon svg{opacity:1;stroke:var(--br-primary);filter:drop-shadow(0 2px 5px color-mix(in srgb, var(--br-primary) 40%, transparent))}.br-nav-item.active .br-tab-icon{transform:scale(1.1)}.br-search-wrap{position:relative;flex:1;margin:0 15px;max-width:200px}.br-search-inp{width:100%;height:32px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:0 12px 0 30px;color:#fff;font-size:11px;outline:none;transition:.3s}.br-search-inp:focus{background:rgba(255,255,255,.1);border-color:var(--br-primary);box-shadow:0 0 10px rgba(var(--br-tint),.2)}.br-search-icon{position:absolute;left:10px;top:50%;transform:translateY(-50%);width:14px;height:14px;stroke:#666;fill:none;stroke-width:2.5}.br-prof-card{background:linear-gradient(135deg,rgba(255,255,255,.05),transparent);border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:20px;position:relative;overflow:hidden;margin-bottom:20px}.br-prof-card::before{content:"";position:absolute;top:-50%;left:-50%;width:200%;height:200%;background:radial-gradient(circle at center,var(--br-primary) 0%,transparent 70%);opacity:.05;pointer-events:none}.br-prof-avatar{width:60px;height:60px;border-radius:18px;border:2px solid var(--br-primary);box-shadow:0 0 15px rgba(var(--br-tint),.3);object-fit:cover}.br-s-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:15px;padding-bottom:10px;border-bottom:1px solid rgba(255,255,255,.05)}.br-s-head-l{display:flex;align-items:center;gap:8px}.br-s-bar{width:4px;height:16px;border-radius:4px}.br-s-title{font-size:13px;font-weight:900;text-transform:uppercase;letter-spacing:1px}</style>`;
            const header=`<div class="br-header" style="align-items:flex-start;flex-shrink:0;"><div class="br-title" style="flex-shrink:0;display:flex;flex-direction:column;gap:2px;margin-top:6px;"><div style="display:flex;align-items:center;gap:6px;"><img src="https://i.postimg.cc/28kMdmFG/e65d50f699ab952ca89c8525058c4a0d.gif" style="width:18px;height:18px;border-radius:50%;object-fit:contain;box-shadow:0 0 8px color-mix(in srgb,var(--br-primary) 50%,transparent);"><span style="background:linear-gradient(90deg,#fff,var(--br-primary));-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-size:13px;font-weight:900;letter-spacing:1px">BR STYLE</span></div><div id="br-live-stats" style="display:block;margin-top:2px;font-size:9px;color:#888;">📥 <span id="br-stat-inst">0</span> | v<span id="br-stat-act">0</span></div></div><div style="flex:1;margin:0 15px;max-width:200px;display:flex;flex-direction:column;gap:6px;"><div class="br-search-wrap" style="margin:0;max-width:100%;"><svg class="br-search-icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg><input type="text" id="br-search" class="br-search-inp" placeholder="Поиск настроек..."></div><a href="${APP_CONFIG.vk_link}" target="_blank" style="display:inline-flex;align-items:center;justify-content:center;gap:4px;text-decoration:none;font-size:9px;font-weight:900;transition:.2s;width:100%;text-transform:uppercase;letter-spacing:.5px;" onmouseover="this.style.opacity='.7'" onmouseout="this.style.opacity='1'"><i class="bx bxl-vk" style="font-size:14px;color:#0077ff;"></i><span style="background:linear-gradient(90deg,#0077ff,#00e5ff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">Связь с автором</span></a></div><button class="br-btn-close" id="ui-close" style="margin-top:2px;">✕</button></div>`;
            const navIcons=[{n:'Дизайн',p:'bx-palette'},{n:'Элементы',p:'bx-layer'},{n:'Модули',p:'bx-cube-alt'},{n:'Система',p:'bx-cog'},{n:'Темы',p:'bx-window-alt'},{n:'Инфо',p:'bx-user'}];
            const nav = `<div class="br-nav" style="flex-shrink:0;">${navIcons.map((i,idx)=>`<div class="br-nav-item ${idx===0?'active':''}" data-tab="${idx+1}"><div class="br-tab-icon"><i class="bx ${i.p}" style="font-size:22px;"></i></div><span>${i.n}</span></div>`).join('')}</div>`;

            const opt=pR.genOpts([['def','Классика'],['glass','Стекло'],['gradient','Градиент'],['glare','Блик'],['anime','Аниме'],['sphere','Сфера'],['galaxy','Галактика'],['holo','Голограмма'],['glow','Свечение']]);
            const pnlOpt=pR.genOpts([['atmos','Atmos'],['bloodred','Bloodred'],['vanilla','Vanilla'],['drab','Drab'],['cinereous','Cinereous'],['blackbean','Blackbean'],['stealth','Stealth'],['sage','Sage'],['desert','Desert'],['nebula','Nebula'],['obsidian','Obsidian']]);
            const fntOpt=pR.genOpts([['Inter','Inter'],['Manrope','Manrope'],['Roboto','Roboto'],['Open Sans','Open Sans'],['Montserrat','Montserrat'],['Exo 2','Exo 2'],['Ubuntu','Ubuntu'],['Comfortaa','Comfortaa'],['Jura','Jura'],['Orbitron','Orbitron'],['Russo One','Russo One']]);

            const t1=`<div id="br-tab-1" class="br-tab-content active"><div class="br-group">${pR.hTitle('Галерея Обоев','<div style="display:flex;gap:8px;"><div id="ui-undo-rand" class="br-undo-btn">↩️ Откат</div><div id="ui-rand-btn" class="br-rand-btn"><div class="br-rand-icon-3d"><div class="br-dice-cube"><div class="br-dice-face df-1"><svg class="br-keep-fill" viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.5"/></svg></div><div class="br-dice-face df-2"><svg class="br-keep-fill" viewBox="0 0 24 24"><circle cx="8" cy="8" r="2.5"/><circle cx="16" cy="16" r="2.5"/></svg></div><div class="br-dice-face df-3"><svg class="br-keep-fill" viewBox="0 0 24 24"><circle cx="8" cy="8" r="2.5"/><circle cx="12" cy="12" r="2.5"/><circle cx="16" cy="16" r="2.5"/></svg></div><div class="br-dice-face df-4"><svg class="br-keep-fill" viewBox="0 0 24 24"><circle cx="8" cy="8" r="2.5"/><circle cx="16" cy="8" r="2.5"/><circle cx="8" cy="16" r="2.5"/><circle cx="16" cy="16" r="2.5"/></svg></div><div class="br-dice-face df-5"><svg class="br-keep-fill" viewBox="0 0 24 24"><circle cx="8" cy="8" r="2.5"/><circle cx="16" cy="8" r="2.5"/><circle cx="12" cy="12" r="2.5"/><circle cx="8" cy="16" r="2.5"/><circle cx="16" cy="16" r="2.5"/></svg></div><div class="br-dice-face df-6"><svg class="br-keep-fill" viewBox="0 0 24 24"><circle cx="8" cy="8" r="2.5"/><circle cx="16" cy="8" r="2.5"/><circle cx="8" cy="12" r="2.5"/><circle cx="16" cy="12" r="2.5"/><circle cx="8" cy="16" r="2.5"/><circle cx="16" cy="16" r="2.5"/></svg></div></div></div>Случайный стиль</div></div>')}<div class="br-gal-cats" id="br-gal-cats"></div><div class="br-gal-grid" id="br-gal-grid" style="margin-bottom:15px;max-height:350px;overflow-y:auto;padding-right:5px;"></div><div class="br-input-wrap"><label class="br-upload-btn" style="background:linear-gradient(135deg,color-mix(in srgb,var(--br-primary) 30%,transparent),rgba(0,0,0,.5));border:1px solid var(--br-primary);color:#fff;font-weight:900;text-transform:uppercase;letter-spacing:1px;box-shadow:0 5px 15px color-mix(in srgb,var(--br-primary) 30%,transparent);border-radius:12px;height:45px;transition:.3s;" onmouseover="this.style.transform='translateY(-2px)';this.style.boxShadow='0 8px 20px color-mix(in srgb,var(--br-primary) 50%,transparent)';" onmouseout="this.style.transform='translateY(0)';this.style.boxShadow='0 5px 15px color-mix(in srgb,var(--br-primary) 30%,transparent)';"><i class="bx bx-image-add" style="font-size:20px;"></i> ЗАГРУЗИТЬ СВОИ ОБОИ <input type="file" id="ui-upl" accept="image/*" style="display:none"></label><input type="text" id="ui-bg" value="${d.bg}" class="br-input" placeholder="Ссылка на изображение..."></div></div><div class="br-group">${pR.hTitle('Цвета')}<div class="br-row"><span class="br-txt">Цвет кнопок и меню</span><input type="color" id="ui-p" value="${d.primary}" class="br-color-circle"></div><div class="br-row"><span class="br-txt">Цвет фона и блоков</span><input type="color" id="ui-a" value="${d.accent}" class="br-color-circle"></div><div class="br-row"><span class="br-txt">Цвет границ (Обводка)</span><input type="color" id="ui-b-col" value="${d.border}" class="br-color-circle"></div><div style="margin-top:15px;border-top:1px solid rgba(255,255,255,.05);padding-top:15px"></div>${pR.hToggle('Основной текст','ui-text-on',d.customText)}<div id="set-text-group" style="display:${d.customText?'flex':'none'};justify-content:space-between;margin-top:10px;align-items:center"><span class="br-txt">Цвет основы</span><input type="color" id="ui-f-col" value="${d.fontColor}" class="br-color-circle" style="width:25px;height:25px"></div>${pR.hToggle('Второстепенный текст','ui-sec-text-on',d.customSecText)}<div id="set-sec-text-group" style="display:${d.customSecText?'flex':'none'};justify-content:space-between;margin-top:10px;align-items:center"><span class="br-txt">Цвет деталей</span><input type="color" id="ui-sec-f-col" value="${d.secFontColor}" class="br-color-circle" style="width:25px;height:25px"></div><div class="br-row" style="margin-top:15px;border-top:1px solid rgba(255,255,255,.05);padding-top:15px"><span class="br-txt" style="background:linear-gradient(90deg,#f00,#0f0,#00f);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-weight:800">RGB Mode</span><label class="br-toggle"><input type="checkbox" id="ui-rgb-mode" ${d.rgbMode?'checked':''}><span class="br-slider"></span></label></div></div><div class="br-group">${pR.hTitle('Эффекты')}${pR.hToggle('Подсветка текста','ui-glow-on',d.textGlow)}<div id="set-glow-group" style="display:${d.textGlow?'block':'none'};margin-top:10px;"><div class="br-row" style="margin-bottom:10px"><span class="br-txt">Цвет свечения основы</span><input type="color" id="ui-glow-col" value="${d.textGlowCol}" class="br-color-circle" style="width:25px;height:25px"></div>${pR.hRange('Яркость свечения','ui-glow-rad',d.textGlowRad,1,20,1)}</div><div style="margin-top:15px;border-top:1px solid rgba(255,255,255,.05);padding-top:15px"></div>${pR.hToggle('Размытие (Blur)','ui-blur-on',d.blurEnabled)}<div id="set-blur-group" style="display:${d.blurEnabled?'block':'none'};margin-top:10px;"><input type="range" id="ui-blur" value="${d.blur}" min="0" max="50" class="br-range"></div>${pR.hToggle('Шум (Noise)','ui-noise',d.noise)}${pR.hRange('Прозрачность общего фона','ui-l1',d.l1,0,1,.05)}${pR.hRange('Прозрачность блоков форума','ui-l2',d.l2,0,1,.05)}${pR.hRange('Прозрачность меню и окон','ui-l3',d.l3,0,1,.05)}</div></div>`;
            const t2=`<div id="br-tab-2" class="br-tab-content"><div class="br-group" style="border-color:var(--br-primary);box-shadow:0 0 15px rgba(var(--br-tint),.1);">${pR.hTitle('Глобальный пресет')}${pR.hSel('Стиль всех элементов','ui-s-global','<option value="custom">Пользовательский</option>'+opt,'140px')}</div><div class="br-group">${pR.hTitle('Структура страницы')}${pR.hSel('Верхняя шапка','ui-s-head',opt)}${pR.hSel('Стиль меню настроек','ui-s-panel',pnlOpt)}${pR.hSel('Стиль док-панели','ui-s-dock',opt)}${pR.hSel('Скроллбар','ui-s-scroll',opt)}${pR.hRange('Отступ док-панели','ui-dock-bot',d.dockPos,0,100)}</div><div class="br-group">${pR.hTitle('Оформление блоков')}${pR.hSel('Обводка окон','ui-s-bord',opt)}${pR.hRange('Радиус углов','ui-rad',d.radius,0,30)}${pR.hRange('Толщина границ','ui-b-w',d.bWidth,0,5,.5)}</div><div class="br-group">${pR.hTitle('Компоненты')}${pR.hSel('Вид кнопок','ui-s-btn',opt)}${pR.hSel('Поля ввода','ui-s-inp',opt)}${pR.hSel('Аватарки','ui-s-ava',opt)}${pR.hSel('Префиксы тем','ui-s-prf',opt)}</div><div class="br-group">${pR.hTitle('Шрифт')}${pR.hToggle('Кастомный шрифт','ui-font-on',d.fontEnabled)}<div id="set-font-group" style="display:${d.fontEnabled?'block':'none'};margin-top:10px;"><select id="ui-font" class="br-select" style="margin-bottom:10px">${fntOpt}</select></div></div><div class="br-group">${pR.hTitle('Масштаб интерфейса')}${pR.hToggle('Включить масштабирование','ui-scale-on',d.uiScaleEnabled)}<div id="set-scale-group" style="display:${d.uiScaleEnabled?'block':'none'};margin-top:10px;"><div class="br-row"><span class="br-txt" style="font-size:12px;opacity:.6">Размер: <span id="ui-scale-val">${d.uiScale}%</span></span></div><input type="range" id="ui-scale" value="${d.uiScale}" min="60" max="140" step="5" class="br-range"></div></div></div>`;
            const t3=`<div id="br-tab-3" class="br-tab-content"><div class="br-group">${pR.hTitle('Быстрые ответы "Шаблоны"','<span class="br-prev-toggle" data-prev="br-prev-bind" style="margin:0">Превью</span>')}${pR.hToggle('Отображать кнопки шаблонов','ui-binder-on',d.binderEnabled)}<div id="set-binder-group" style="display:${d.binderEnabled?'block':'none'};margin-top:10px;border-top:1px solid rgba(255,255,255,.05);padding-top:10px;"><div class="br-row"><span class="br-txt" style="font-size:11px;color:#888;">Настройки ответов теперь в самом меню "Шаблоны" (кнопка ОТВЕТЫ -> НАСТРОЙКИ).</span></div></div><div id="br-prev-bind" class="br-prev-box"><img src="https://i.postimg.cc/pT7rfRWb/Screenshot-20260316-125711-Firefox.jpg" class="br-prev-img"></div></div><div class="br-group">${pR.hTitle('Быстрый перенос','<span class="br-prev-toggle" data-prev="br-prev-move" style="margin:0">Превью</span>')}${pR.hToggle('Включить функцию','ui-fast-move',d.fastMove)}<div id="set-move-group" style="display:${d.fastMove?'block':'none'};margin-top:10px;"><div id="br-moves-container"></div><button class="br-upload-btn" id="br-add-move" style="margin-top:10px">+ Кнопка переноса</button></div><div id="br-prev-move" class="br-prev-box"><img src="https://i.postimg.cc/wxCQXsTS/20260316-125343.jpg" class="br-prev-img"></div></div><div class="br-group">${pR.hTitle('Скриншоты (ImgBB)','<span class="br-prev-toggle" data-prev="br-prev-imgbb" style="margin:0">Превью</span>')}${pR.hToggle('Включить кнопку загрузки','ui-imgbb-on',d.imgbbEnabled)}<div id="set-imgbb-group" style="display:${d.imgbbEnabled?'block':'none'};margin-top:10px;border-top:1px solid rgba(255,255,255,.05);padding-top:10px;"><div class="br-row"><span class="br-txt" style="font-size:11px;color:#888;">Получите API ключ: <a href="https://api.imgbb.com/" target="_blank" style="color:var(--br-primary)">api.imgbb.com</a></span></div><div class="br-input-wrap" style="margin-top:8px"><input type="text" id="ui-imgbb-key" value="${d.imgbbKey}" class="br-input" placeholder="Вставьте ваш API ключ..."></div><div style="margin-top:15px"><span class="br-lbl" style="margin-bottom:8px">📜 История загрузок</span><div id="br-imgbb-history" style="max-height:110px;overflow-y:auto;background:rgba(0,0,0,.2);border-radius:10px;padding:8px;font-size:11px;color:#aaa;scrollbar-width:none;"></div></div></div><div id="br-prev-imgbb" class="br-prev-box"><img src="https://i.postimg.cc/Qd8S64FB/Screenshot-20260316-162705-Firefox.jpg" class="br-prev-img"></div></div><div class="br-group">${pR.hTitle('Отчеты КФ')}${pR.hToggle('Включить сбор статистики и меню','ui-curator-on',d.curatorMenu)}<div id="set-curator-group" style="display:${d.curatorMenu?'block':'none'};margin-top:10px;border-top:1px solid rgba(255,255,255,.05);padding-top:10px;"><div class="br-row"><span class="br-txt">Дневная норма тем</span></div><input type="number" id="ui-curator-quota" value="${d.curatorQuota}" class="br-input" style="width:100%;margin-top:8px;"></div></div><div class="br-group">${pR.hTitle('Таймер (SLA)','<span class="br-prev-toggle" data-prev="br-prev-sla" style="margin:0">Превью</span>')}${pR.hToggle('Включить','ui-sla',d.slaTimer)}<div id="set-sla-group" style="display:${d.slaTimer?'block':'none'};margin-top:10px;">${pR.hSel('Стиль таймера','ui-sla-style',pR.genOpts([['glass','Стекло'],['line','Линия'],['text','Текст'],['ribbon','Лента']], d.slaStyle))}<div class="br-row" style="margin-top:10px;"><span class="br-txt" style="font-size:12px;opacity:.6">Лимит времени: <span id="ui-sla-val">${d.slaLength} ч.</span></span></div><input type="range" id="ui-sla-len" value="${d.slaLength}" min="12" max="72" step="1" class="br-range"></div><div id="br-prev-sla" class="br-prev-box"><img src="https://i.postimg.cc/NF3ycYS6/Screenshot-20260316-130205-Firefox.jpg" class="br-prev-img"></div></div><div class="br-group">${pR.hTitle('Быстрые росписи','<span class="br-prev-toggle" data-prev="br-prev-sig" style="margin:0">Превью</span>')}${pR.hToggle('Включить функцию','ui-sigs-on',d.sigsEnabled)}<div id="br-prev-sig" class="br-prev-box"><img src="https://i.postimg.cc/L6kfpg4X/Screenshot-20260316-115139-Firefox.jpg" class="br-prev-img"></div></div><div class="br-group">${pR.hTitle('Анализ RP Биографий')}${pR.hToggle('Включить кнопку анализа','ui-bio-on',d.bioCheckEnabled)}</div><div class="br-group">${pR.hTitle('Нижнее меню (Dock)')}${pR.hToggle('Отображать панель','ui-dock-on',d.dockEnabled)}<div id="set-dock-group" style="display:${d.dockEnabled?'block':'none'};margin-top:10px;border-top:1px solid rgba(255,255,255,.05);padding-top:10px"><span class="br-lbl" style="margin-bottom:10px">🔗 Ссылки панели</span><div id="br-links-container"></div><button class="br-upload-btn" id="br-add-link" style="margin-top:10px">+ Добавить ссылку</button></div></div><div class="br-group">${pR.hTitle('Общий чат')}${pR.hToggle('Отображать иконку чата','ui-chat-on',d.chatEnabled)}</div></div>`;
            const t4=`<div id="br-tab-4" class="br-tab-content"><div class="br-group">${pR.hTitle('Производительность')}${pR.hRange('Глобальная скорость','ui-smooth',d.smooth,.1,2,.1)}${pR.hRange('Скорость док-панели','ui-gear-speed',d.gearSpeed,1,20,.5,'style="direction:rtl"')}<div style="margin-top:15px"></div>${pR.hToggle('Вибрация (Haptic)','ui-vib',d.vibration)}<div id="set-vib-group" style="display:${d.vibration?'block':'none'};margin-top:10px;">${pR.hRange('Сила вибрации (мс)','ui-vib-dur',d.vibDur,1,15,1)}</div><div style="margin-top:15px"></div>${pR.hToggle('Анимация окон','ui-anim-on',d.animEnabled)}<div id="set-anim-group" style="display:${d.animEnabled?'block':'none'};margin-top:10px;">${pR.hSel('Характер анимации','ui-anim-style','<option value="def">Плавная (Слайд)</option><option value="spring">Пружина (Bounce)</option><option value="zoom">Масштаб (Zoom)</option><option value="flip">3D Разворот</option><option value="glitch">Кибер-рывок</option>')}${pR.hRange('Скорость анимации окон','ui-anim-spd-blur',d.animBlurSpeed,.1,1,.1)}</div></div><div class="br-group">${pR.hTitle('Облачное сохранение')}<div style="margin-bottom:10px;">${pR.hToggle('Автосинхронизация','ui-auto-sync',d.autoSync!==false)}</div><div style="display:flex;gap:10px;margin-top:10px"><button id="ui-cloud-save" class="br-btn-save" style="flex:1;height:40px;font-size:11px;background:rgba(0,229,255,.2);color:#00e5ff;border:1px solid #00e5ff;">В ОБЛАКО</button><button id="ui-cloud-load" class="br-btn-save" style="flex:1;height:40px;font-size:11px;background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.2);">ИЗ ОБЛАКА</button></div><div style="display:flex;gap:10px;margin-top:10px"><button id="ui-exp" class="br-btn-save" style="flex:1;height:35px;font-size:10px;background:transparent;border:1px dashed #666;color:#888;box-shadow:none;">В ФАЙЛ</button><label class="br-btn-save" style="flex:1;height:35px;font-size:10px;background:transparent;border:1px dashed #666;color:#888;box-shadow:none;cursor:pointer;display:flex;align-items:center;justify-content:center;margin:0">ИЗ ФАЙЛА<input type="file" id="ui-imp" accept=".json" style="display:none"></label></div></div></div>`;
            const t5=`<div id="br-tab-5" class="br-tab-content"><div class="br-group">${pR.hTitle('Опубликовать свою тему')}<div class="br-input-wrap" style="margin-bottom:10px;"><input type="text" id="ui-theme-name" class="br-input" placeholder="Название вашей темы..." maxlength="25"></div><button id="ui-theme-pub" class="br-btn-save" style="width:100%;height:40px;font-size:11px;background:rgba(0,229,255,.2);color:#00e5ff;border:1px solid #00e5ff;box-shadow:0 5px 15px rgba(0,229,255,.2);">ОПУБЛИКОВАТЬ В КАТАЛОГ</button></div><div class="br-group">${pR.hTitle('Каталог сообщества','<button id="ui-theme-ref" class="br-btn-reset" style="width:28px;height:28px;font-size:14px;background:rgba(255,255,255,.05);color:#fff;">↺</button>')}<div id="br-themes-list" style="display:flex;flex-direction:column;gap:10px;max-height:400px;overflow-y:auto;padding-right:5px;scrollbar-width:none;"></div></div></div>`;

            const dI=Math.floor((Date.now()-(d.stats.installDate||Date.now()))/86400000);
            const icB=dI>=5?`<div class="br-group" style="border-color:#ffcc00;box-shadow:0 0 15px rgba(255,204,0,.1);">${pR.hTitle('Кастомная иконка профиля','','#ffcc00','#ffcc00')}<input type="text" id="ui-req-ico-url" class="br-input" placeholder="Прямая ссылка на картинку (Postimage)" style="margin-bottom:8px;font-size:12px;"><button id="ui-req-ico-btn" class="br-btn-save" style="background:rgba(255,204,0,.2);color:#ffcc00;border:1px solid #ffcc00;height:35px;font-size:11px;width:100%;">УСТАНОВИТЬ ИКОНКУ</button></div>`:`<div class="br-group">${pR.hTitle('Кастомная иконка профиля','','#888','#888')}<div style="font-size:11px;color:#666;">Функция откроется через ${5-dI} дн. активного использования.</div></div>`;
            const t6=`<div id="br-tab-6" class="br-tab-content"><div class="br-group" id="br-users-panel-btn" style="border-color:#00e5ff;cursor:pointer;background:rgba(0,229,255,.05);"><div style="display:flex;justify-content:space-between;align-items:center;"><div style="display:flex;align-items:center;gap:8px;"><div style="width:4px;height:16px;background:#00e5ff;border-radius:4px;box-shadow:0 0 8px #00e5ff;"></div><span style="font-size:13px;font-weight:900;color:#00e5ff;text-transform:uppercase;letter-spacing:1px;">Пользователи скрипта</span></div><span style="background:#00e5ff;color:#000;padding:4px 8px;border-radius:8px;font-size:10px;font-weight:900;">ОТКРЫТЬ СПИСОК</span></div></div><div class="br-prof-card"><div style="display:flex;align-items:center;gap:20px;position:relative;z-index:1;"><img src="${document.querySelector('.avatar img')?.src||'https://i.postimg.cc/hjv9D92m/image.png'}" class="br-prof-avatar"><div><div style="font-size:16px;font-weight:900;color:#fff;margin-bottom:2px;">${Utils.getUser()}</div><div style="font-size:10px;color:var(--br-primary);font-weight:800;text-transform:uppercase;letter-spacing:1px;">ID: ${Utils.getUid()==='Guest'?'ГОСТЬ':'#'+Utils.getUid()}</div><div style="font-size:10px;color:#666;margin-top:4px;">Активен: ${dI} дн.</div></div></div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:20px;position:relative;z-index:1;">${[{v:d.stats.replies,t:'ОТВЕТЫ'},{v:d.stats.moves,t:'ПЕРЕНОСЫ'},{v:d.stats.saves,t:'СЕЙВЫ'},{v:d.stats.errors,t:'КРАШИ',c:'#ff5555'}].map(x=>`<div style="background:rgba(0,0,0,.3);padding:10px 5px;border-radius:12px;text-align:center;border:1px solid rgba(255,255,255,.03)"><div style="font-size:16px;font-weight:900;color:${x.c||'#fff'}">${x.v||0}</div><div style="font-size:7px;color:#666;font-weight:800;margin-top:3px;">${x.t}</div></div>`).join('')}</div></div>${icB}<div class="br-group" id="ui-dev-messages-group" style="display:none;border-color:#00e5ff;box-shadow:0 0 15px rgba(0,229,255,.1);">${pR.hTitle('Ответ разработчика','','#00e5ff','#00e5ff')}<div id="ui-dev-message-text" style="font-size:13px;color:#fff;line-height:1.5;background:rgba(0,229,255,.1);padding:12px;border-radius:10px;border:1px solid rgba(0,229,255,.2);"></div></div><div class="br-group">${pR.hTitle('Руководство пользователя')}${pR.hFaq('Дизайн и тормоза','Если у тебя слабый телефон и форум начал подлагивать при скролле — просто выключи <b>Размытие (Blur)</b> в первой вкладке. Это самый тяжелый эффект для браузера.<br><br>Если текст на фоне красивой картинки плохо читается, покрути ползунки <b>L1, L2, L3</b> — они затемняют фон, блоки и поля ввода соответственно.')}${pR.hFaq('Как загружать скриншоты?','Чтобы не бегать по вкладкам и не заливать фотки вручную:<br>1. Зайди на сайт <b>api.imgbb.com</b> и зарегайся (дело 1 минуты).<br>2. Скопируй оттуда свой API-ключ и вставь его в настройки скрипта (вкладка Модули).<br>3. Готово! Теперь рядом с кнопкой "Ответить" появится кнопка <b>Загрузить</b>. Выбираешь фотку из галереи телефона, она сама заливается на хостинг и выдает тебе готовую ссылку.')}${pR.hFaq('Быстрый перенос (Fast Move)','Это киллер-фича для модераторов. Надоело переносить жалобы через кучу стандартных меню?<br><br>Во вкладке "Модули" добавь кнопки: впиши название (например, "В архив") и вставь ссылку на нужный раздел форума. Теперь внутри любой темы в самом верху появится кнопка <b>Move</b>. Нажал, выбрал нужный архив — тема моментально улетела туда.')}${pR.hFaq('Док-панель (Нижнее меню)','Внизу экрана висит удобная панель с быстрыми ссылками. Чтобы добавить свою — жми "+ Добавить ссылку". Чтобы <b>удалить кнопку</b>, просто сотри её название и сохрани.<br><br>Если панель тебе мешает, выключи тумблер "Отображать панель". Она исчезнет, и останется только плавающая шестеренка настроек, которую можно перетаскивать пальцем по экрану.')}${pR.hFaq('Общий чат','Для открытия чата нажмите на плавающую иконку или кнопку в док-панели. Вы можете общаться с другими пользователями скрипта в реальном времени, прикреплять картинки (нужен ключ от ImgBB), пересылать сообщения и отвечать на них. В чате работает система модерации.')}${pR.hFaq('Быстрые росписи','Включите эту функцию во вкладке «Модули» и добавьте свои любимые фразы для подписей (поддерживаются BB-коды). На форуме при наведении на аватар или ник любого пользователя появится специальная кнопка «Роспись». Нажмите её, выберите нужную заготовку, и скрипт сам оставит сообщение в профиле игрока!')}${pR.hFaq('<span style="color:#00e5ff">Че по безопасности?</span>','<div style="border-left:2px solid #00e5ff;padding-left:10px;">Скрипт полностью безопасен. Он работает <b>только на твоем устройстве</b>. Никакие пароли, логины или куки никуда не передаются и не собираются.<br><br>Вся твоя статистика (кол-во ответов, переносов) лежит строго в локальном кэше твоего браузера. Создателю скрипта автоматически приходят только логи технических ошибок, чтобы можно было оперативно выкатить фикс.</div>')}</div><div class="br-group" style="border-color:var(--br-primary)">${pR.hTitle('Предложение или Баг')}<textarea id="ui-suggest-text" class="br-input" style="height:60px;resize:none;margin-bottom:10px;font-size:12px;" placeholder="Текст сообщения..."></textarea><button id="ui-suggest-send" class="br-btn-save" style="height:35px;font-size:11px;">ОТПРАВИТЬ</button></div><div style="text-align:center;padding:10px 0 20px;"><div style="font-size:20px;font-weight:900;background:linear-gradient(to right,#fff,#888);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">BLACK RUSSIA STYLE</div><div style="font-size:10px;color:#666;font-weight:600;margin-top:8px;">by <a href="${APP_CONFIG.vk_link}" target="_blank" style="background:linear-gradient(90deg,#fff,var(--br-primary));-webkit-background-clip:text;-webkit-text-fill-color:transparent;text-decoration:none;font-weight:800;transition:.2s">${APP_CONFIG.author}</a> • <a href="${APP_CONFIG.vk_link}" target="_blank" style="color:var(--br-primary);text-decoration:none;transition:.2s">Баги? Напиши сюда</a></div></div></div>`;

            this.panel.innerHTML = `<div class="br-box" style="display:flex;flex-direction:column;height:85vh;min-height:min(550px, 85vh);max-height:800px;padding:0;">${styles}${header}${nav}<div class="br-content" style="flex:1;overflow-y:auto;padding:24px;box-sizing:border-box;">${t1}${t2}${t3}${t4}${t5}${t6}</div><div class="br-footer"><button class="br-btn-reset" id="ui-reset">↺</button><button class="br-btn-save" id="ui-save">СОХРАНИТЬ</button></div></div>`;

            (document.body||document.documentElement).appendChild(this.panel);

            document.getElementById('ui-anim-style').value = d.animStyle;
            document.getElementById('ui-font').value = d.font;
            document.getElementById('ui-s-panel').value = d.stylePanel;
            document.getElementById('ui-s-bord').value = d.styleBorder;
            document.getElementById('ui-s-head').value = d.styleHeader;
            document.getElementById('ui-s-dock').value = d.styleDock;
            document.getElementById('ui-s-btn').value = d.styleBtn;
            document.getElementById('ui-s-inp').value = d.styleInp;
            document.getElementById('ui-s-prf').value = d.stylePrf;
            document.getElementById('ui-s-ava').value = d.styleAva;
            document.getElementById('ui-s-scroll').value = d.styleScroll;
            document.getElementById('ui-sla-style').value = d.slaStyle;

            const styleSelects = ['ui-s-head', 'ui-s-scroll', 'ui-s-bord', 'ui-s-btn', 'ui-s-inp', 'ui-s-ava', 'ui-s-prf', 'ui-s-dock'];
            const globalSel = document.getElementById('ui-s-global');
            const checkGlobalState = () => {
                const firstVal = document.getElementById(styleSelects[0])?.value;
                const isAllSame = styleSelects.every(id => {
                    const el = document.getElementById(id);
                    return el && el.value === firstVal;
                });
                if (globalSel) globalSel.value = isAllSame ? firstVal : 'custom';
            };
            if (globalSel) {
                globalSel.addEventListener('change', () => {
                    if (globalSel.value !== 'custom') {
                        styleSelects.forEach(id => {
                            const el = document.getElementById(id);
                            if (el) el.value = globalSel.value;
                        });
                    }
                });
            }
            styleSelects.forEach(id => {
                const el = document.getElementById(id);
                if (el) el.addEventListener('change', checkGlobalState);
            });
            checkGlobalState();

            this.renderListEdit('links');
            this.renderListEdit('moves');
            this.renderListEdit('sigs');
            this.renderImgbbHistory();
            this.bindEvents();
        }

        initSignatures(){if(!this.state.get().sigsEnabled){document.querySelectorAll('.br-sig-btn-msg, .br-sig-btn-prof').forEach(e=>e.remove());return;}const ph=document.querySelector('.memberHeader-buttons .buttonGroup')||document.querySelector('.memberHeader-buttons')||document.querySelector('.memberProfileBanner-info');if(ph&&!ph.querySelector('.br-sig-btn-prof')){const pb=document.createElement('a');pb.className='button button--link br-sig-btn-prof';pb.style.cssText='animation:br-dyn-pop var(--br-speed) var(--br-ease) backwards;white-space:nowrap;margin-left:8px;';pb.innerHTML='<span class="button-text" style="display:inline-flex;align-items:center;"><i class="bx bx-edit-alt" style="font-size:16px;margin-right:6px;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.4));transition:0.2s;"></i>Роспись</span>';pb.onmouseover=()=>{const i=pb.querySelector('svg');if(i){i.style.transform='translateY(-2px) scale(1.1)';i.style.filter='drop-shadow(0 4px 6px rgba(0,0,0,0.6))';}};pb.onmouseout=()=>{const i=pb.querySelector('svg');if(i){i.style.transform='translateY(0) scale(1)';i.style.filter='drop-shadow(0 2px 4px rgba(0,0,0,0.4))';}};pb.onclick=e=>{e.preventDefault();let u=window.location.href;if(!u.endsWith('/'))u+='/';this.openSigModal(u);};if(ph.classList.contains('buttonGroup')){ph.insertBefore(pb,ph.firstChild);}else if(ph.classList.contains('memberHeader-buttons')){const bg=document.createElement('div');bg.className='buttonGroup';bg.appendChild(pb);ph.appendChild(bg);}else{ph.appendChild(pb);}}}
        initTooltipSignature(){if(!this.state.get().sigsEnabled){document.querySelectorAll('.br-sig-btn-tooltip').forEach(e=>e.remove());return;}document.querySelectorAll('.memberTooltip:not(.br-tt-done)').forEach(tt=>{tt.classList.add('br-tt-done');if(tt.querySelector('.br-sig-btn-tooltip'))return;const ab = tt.querySelector('.memberTooltip-actions') || tt.querySelector('.memberTooltip-headerAction') || tt.querySelector('.memberTooltip-header');
        const ul = tt.querySelector('.memberTooltip-name a.username') || tt.querySelector('.memberTooltip-name a');if(!ab||!ul)return;const b=document.createElement('a');b.className='button button--link br-sig-btn-tooltip';b.style.cssText='cursor:pointer;animation:br-dyn-pop var(--br-speed) var(--br-ease) backwards;white-space:nowrap;';b.innerHTML='<span class="button-text" style="display:inline-flex;align-items:center;"><i class="bx bx-edit-alt" style="font-size:16px;margin-right:6px;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.4));transition:0.2s;"></i>Роспись</span>';b.onmouseover=()=>{const i=b.querySelector('svg');if(i){i.style.transform='translateY(-2px) scale(1.1)';i.style.filter='drop-shadow(0 4px 6px rgba(0,0,0,0.6))';}};b.onmouseout=()=>{const i=b.querySelector('svg');if(i){i.style.transform='translateY(0) scale(1)';i.style.filter='drop-shadow(0 2px 4px rgba(0,0,0,0.4))';}};b.onclick=e=>{e.preventDefault();this.openSigModal(ul.href);};ab.appendChild(b);});}

    initChat() {
        this.chatData = {messages:{},mutes:{},roles:{},users:{},bans:{},regDates:{},levels:{},custom_badges:{},custom_icons:{}};
        this.chatLastRead = Number(GM_getValue('br_chat_last_t', Date.now()));
        this.chatOpen = false;

        const _svg = (w, h, ml, flt, ins, defs='') => `<svg class="br-user-badge" style="width:${w}em;height:${h}em;margin-left:${ml}px;vertical-align:middle;filter:drop-shadow(0 0 ${flt})" viewBox="0 0 100 100">${defs}${ins}</svg>`;
        const _grd = (id, c1, c2, c3='') => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/>${c3?`<stop offset="50%" stop-color="${c2}"/><stop offset="100%" stop-color="${c3}"/>`:`<stop offset="100%" stop-color="${c2}"/>`}</linearGradient>`;

        this.getBadge = (r, b, l) => {
            const u = Math.random().toString(36).substr(2, 5);
   const tc='transform-origin:center;animation:', cc='circle cx="50" cy="50"';
            if (r === 'owner') return _svg(1.05, 1.05, 4, '8px rgba(255,191,0,0.8)', `<${cc} r="42" fill="none" stroke="url(#gO_${u})" stroke-width="4" stroke-dasharray="20 10 50 10" style="${tc}s-own1 3s linear infinite"/><polygon points="50 5, 60 35, 95 50, 60 65, 50 95, 40 65, 5 50, 40 35" fill="none" stroke="#fc0" stroke-width="3" style="${tc}s-own2 5s linear infinite"/><path d="M 35 35 L 50 15 L 65 35 L 85 50 L 65 65 L 50 85 L 35 65 L 15 50 Z" fill="url(#gO_${u})" style="${tc}p-own 2s ease-in-out infinite"/><${cc} r="10" fill="#fff" style="filter:drop-shadow(0 0 6px #fff)"/>`, `<defs>${_grd(`gO_${u}`,'#fff','#fc0','#f33')}</defs>`);
            if (r === 'mod' || b === 'mod') return _svg(0.95, 0.95, 4, '6px rgba(0,229,255,0.6)', `<${cc} r="44" fill="none" stroke="#00e5ff" stroke-width="3" stroke-dasharray="15 15" style="${tc}m-spin1 4s linear infinite"/><path d="M 50 15 Q 85 50 50 85 Q 15 50 50 15 Z" fill="none" stroke="url(#gM_${u})" stroke-width="6" style="${tc}m-spin2 3s linear infinite"/><${cc} r="14" fill="#b533ff" style="${tc}m-pulse 1.5s ease-in-out infinite;filter:drop-shadow(0 0 8px #00e5ff)"/><${cc} r="6" fill="#fff"/>`, `<defs>${_grd(`gM_${u}`,'#00e5ff','#b533ff')}</defs>`);

            const f = b || l;
            if (f == 5) return _svg(0.95, 0.95, 4, '6px rgba(16,185,129,0.6)', `<g style="${tc}l5-s1 5s linear infinite"><${cc} r="44" fill="none" stroke="url(#g5_${u})" stroke-width="2" stroke-dasharray="10 5"/><polygon points="50,5 55,15 45,15" fill="#10b981"/><polygon points="50,95 55,85 45,85" fill="#0ea5e9"/></g><g style="${tc}l5-s2 4s linear infinite"><polygon points="50,15 85,50 50,85 15,50" fill="none" stroke="#0ea5e9" stroke-width="3"/><polygon points="50,25 75,50 50,75 25,50" fill="none" stroke="#10b981" stroke-width="3" transform="rotate(45 50 50)"/></g><polygon points="50,30 65,50 50,70 35,50" fill="url(#g5_${u})" style="${tc}l5-p 1.5s ease-in-out infinite;filter:drop-shadow(0 0 8px #10b981)"/>`, `<defs>${_grd(`g5_${u}`,'#10b981','#0ea5e9')}</defs>`);
            if (f == 4) return _svg(0.95, 0.95, 4, '4px rgba(251,191,36,0.5)', `<g style="${tc}s4a 8s linear infinite"><path d="M50 0 L55 35 L100 50 L55 65 L50 100 L45 65 L0 50 L45 35 Z" fill="url(#g4_${u})" opacity="0.8"/><path d="M15 15 L40 40 M85 15 L60 40 M85 85 L60 60 M15 85 L40 60" stroke="#ea580c" stroke-width="4" stroke-linecap="round" opacity="0.7"/></g><${cc} r="28" fill="none" stroke="#fef08a" stroke-width="3" stroke-dasharray="10 15" style="${tc}s4b 4s linear infinite"/><${cc} r="16" fill="url(#g4_${u})" style="${tc}p4 1.5s ease-in-out infinite"/>`, `<defs>${_grd(`g4_${u}`,'#fef08a','#fbbf24','#ea580c')}</defs>`);
            if (f == 3) return _svg(0.85, 0.85, 4, '5px rgba(236,72,153,0.5)', `<g style="${tc}l3-spin1 3s linear infinite"><ellipse cx="50" cy="50" rx="40" ry="12" fill="none" stroke="#3b82f6" stroke-width="4" transform="rotate(0 50 50)"/><ellipse cx="50" cy="50" rx="40" ry="12" fill="none" stroke="#ec4899" stroke-width="4" transform="rotate(60 50 50)"/><ellipse cx="50" cy="50" rx="40" ry="12" fill="none" stroke="#8b5cf6" stroke-width="4" transform="rotate(120 50 50)"/></g><${cc} r="12" fill="#fff" style="${tc}l3-pulse 1s ease-in-out infinite;filter:drop-shadow(0 0 8px #ec4899)"/>`);
            if (f == 2) return _svg(0.85, 0.85, 4, '4px rgba(0,229,255,0.4)', `<g style="${tc}l2-s1 4s linear infinite"><rect x="25" y="25" width="50" height="50" fill="none" stroke="#00e5ff" stroke-width="4"/></g><g style="${tc}l2-s2 4s linear infinite"><rect x="25" y="25" width="50" height="50" fill="none" stroke="#b533ff" stroke-width="4" transform="rotate(45 50 50)"/></g><${cc} r="10" fill="#00e5ff" style="${tc}l2-p 2s infinite alternate;filter:drop-shadow(0 0 5px #00e5ff)"/>`);

            return _svg(0.75, 0.75, 4, 'none', `<${cc} r="40" fill="none" stroke="#4b5563" stroke-width="5" stroke-dasharray="15 10" style="${tc}l1-s 5s linear infinite"/><polygon points="50,15 85,80 15,80" fill="none" stroke="#9ca3af" stroke-width="4" style="${tc}l1-s 3s linear infinite reverse"/><polygon points="50,35 65,65 35,65" fill="#00e5ff" style="${tc}l1-p 1.5s ease-in-out infinite;filter:drop-shadow(0 0 6px #00e5ff)"/>`);
        };

        this.renderBadges = () => {
            if (!this.chatData || !this.chatData.users || Object.keys(this.chatData.users).length === 0) return;
            if (!this._badgeCache) this._badgeCache = {};

            document.querySelectorAll('.username:not(.br-badge-done)').forEach(el => {
                el.classList.add('br-badge-done');

                const rN = Array.from(el.childNodes).filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim() || el.textContent.trim();
                const sN = Utils.getSafeUser() === rN ? Utils.getSafeUser() : rN.replace(/[.#$\[\]]/g, '');

                if (this.chatData.users[sN]) {
                    if (el.querySelector('.br-user-badge')) return;

                    if (this._badgeCache[sN]) {
                        el.insertAdjacentHTML('beforeend', this._badgeCache[sN]);
                        return;
                    }

                    const isMe = sN === Utils.getSafeUser();
                    const r = (this.chatData.roles || {})[sN], cb = (this.chatData.custom_badges || {})[sN], lvl = (this.chatData.levels || {})[sN] || 1, cIco = (this.chatData.custom_icons || {})[sN];
                    const ls = (this.chatData.last_seen || {})[sN];

                    if (!isMe && r !== 'owner' && (!ls || Date.now() - ls > 259200000)) return;
                    let ic = '';
                    const dInst = Math.floor((Date.now() - (this.state.get().stats.installDate || Date.now())) / 86400000);

                    if (cIco) {
                        ic = `<img src="${Utils.escapeHTML(cIco)}" class="br-user-badge br-c-ico-btn" style="width:1.05em;height:1.05em;margin-left:4px;border-radius:4px;vertical-align:middle;box-shadow:0 0 5px rgba(0,0,0,0.4);object-fit:cover;${isMe ? 'cursor:pointer;transition:0.2s;' : ''}">`;
                    } else {
                        ic = this.getBadge(r, cb, lvl);
                        if (isMe && dInst >= 5) ic += `<span class="br-user-badge br-c-ico-btn" style="width:1.05em;height:1.05em;margin-left:4px;display:inline-flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.1);border-radius:4px;vertical-align:middle;cursor:pointer;font-size:0.9em;transition:0.2s;font-weight:bold;">+</span>`;
                    }

                    this._badgeCache[sN] = ic;
                    el.insertAdjacentHTML('beforeend', ic);

                    if (isMe && !window._brIcoListenerBound) {
                        document.addEventListener('click', ev => {
                            if (ev.target.closest('.br-c-ico-btn')) { ev.preventDefault(); ev.stopPropagation(); this.openCustomIconModal(); }
                        });
                        window._brIcoListenerBound = true;
                    }
                }
            });
        };

        this.injectChatBtn=()=>{this.renderBadges();if(!this.state.get().chatEnabled){const t=document.getElementById('br-chat-toggle');if(t)t.remove();return;}if(document.getElementById('br-chat-toggle'))return;
            const d = document.querySelector('.br-dock'), fd = document.querySelector('.br-floating-dock');
            const chatIcon = `<i class="bx bx-message-square-dots" style="font-size:24px;filter:drop-shadow(0 0 5px color-mix(in srgb, var(--br-primary) 40%, transparent));"></i>`;
            const h = `<div class="br-dock-gear" id="br-chat-toggle" style="color:var(--br-primary);position:relative;">${chatIcon}</div>`;
            if (d) { const g = d.querySelector('#br-gear'); if (g) { g.insertAdjacentHTML('afterend', h); document.getElementById('br-chat-toggle').style.marginLeft = '4px'; } else d.insertAdjacentHTML('beforeend', h); }
            else if (fd) { const w = document.createElement('div'); w.innerHTML = h; const b = w.firstElementChild; b.style.cssText = 'background:rgba(20,20,25,0.8);border:1px solid rgba(0,229,255,0.2);width:42px;height:42px;border-radius:12px;backdrop-filter:blur(10px);box-shadow:0 5px 15px rgba(0,229,255,0.2);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:transform 0.2s, background 0.2s;'; b.onmouseover = () => { if(fd.getAttribute('data-drag')!=='1') { b.style.transform = 'scale(1.1)'; b.style.background = '#00e5ff'; b.style.color = '#fff'; } }; b.onmouseout = () => { if(fd.getAttribute('data-drag')!=='1') { b.style.transform = 'scale(1)'; b.style.background = 'rgba(20,20,25,0.8)'; b.style.color = '#00e5ff'; } }; fd.appendChild(b); }
            else { const w = document.createElement('div'); w.innerHTML = h; const b = w.firstElementChild; b.style.cssText = 'position:fixed;top:80px;right:20px;z-index:99999;background:rgba(20,20,25,0.8);border:1px solid rgba(0,229,255,0.2);width:42px;height:42px;border-radius:12px;backdrop-filter:blur(10px);box-shadow:0 5px 15px rgba(0,229,255,0.2);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:transform 0.2s, background 0.2s;'; (document.body||document.documentElement).appendChild(b); }
            const t = document.getElementById('br-chat-toggle');
            if (t) t.onclick = (e) => { const f = document.querySelector('.br-floating-dock'); if (f && f.getAttribute('data-drag') === '1') { e.preventDefault(); e.stopPropagation(); return; } this.haptic(); this.openChatModal(); };
        };

        this.injectChatBtn();

        const dbUrl = API_ENDPOINTS.mainDB;

        const fetchMetadata = () => {
            const cacheKey = 'br_chat_meta_cache';
            const cached = JSON.parse(localStorage.getItem(cacheKey) || '{"time":0, "data":{}}');

            const chatNodes = ['users', 'regDates', 'levels', 'global_msg', 'min_version', 'rules', 'global_bg', 'global_bg_data', 'locked', 'slowmode', 'last_seen'];
            const newData = {};
            let hasErrors = false;

            const modPromise = ModDB.get('/')
                .then(modData => {
                    if (modData === null) {
                        ['bans', 'mutes', 'roles', 'custom_badges', 'custom_icons', 'avatars'].forEach(k => {
                            this.chatData[k] = {};
                            newData[k] = {};
                        });
                    } else if (typeof modData === 'object') {
                        ['bans', 'mutes', 'roles', 'custom_badges', 'custom_icons', 'avatars'].forEach(k => {
                            this.chatData[k] = modData[k] || {};
                            newData[k] = modData[k] || {};
                        });
                    } else { hasErrors = true; }
                })
                .catch(() => { hasErrors = true; });

            if (Date.now() - cached.time < 1500000 && Object.keys(cached.data).length > 0) {
                Object.assign(this.chatData, cached.data);
                modPromise.then(() => {
                    this.checkAndRegisterId();
                    this.renderBadges();
                    if (this.checkAdminMessages) this.checkAdminMessages();
                });
                return;
            }

            const chatPromise = DB.get('/chat')
                .then(d => {
                    if (d && typeof d === 'object') {
                        chatNodes.forEach(node => {
                            if (d[node] !== undefined && d[node] !== null) {
                                this.chatData[node] = d[node];
                                newData[node] = d[node];
                            } else {
                                delete this.chatData[node];
                            }
                        });
                    } else { hasErrors = true; }
                })
                .catch(() => { hasErrors = true; });

            Promise.all([modPromise, chatPromise]).then(() => {
                if (hasErrors && Object.keys(cached.data).length > 0) {
                    Object.assign(this.chatData, cached.data);
                } else if (!hasErrors) {
                    try { localStorage.setItem(cacheKey, JSON.stringify({ time: Date.now(), data: newData })); } catch(e) {}
                }
                this.checkAndRegisterId();
                this.renderBadges();
                if (this.checkAdminMessages) this.checkAdminMessages();
            });
        };

        if (window.requestIdleCallback) {
            window.requestIdleCallback(() => fetchMetadata(), { timeout: 3000 });
        } else {
            setTimeout(fetchMetadata, 1500);
        }
    }

    checkAndRegisterId() {
        const u = Utils.getUser(), su = u.replace(/[.#$\[\]]/g, '');
        if (u === 'Guest') return;

        const savedNick = localStorage.getItem('br_saved_nick');
        if (savedNick && savedNick !== 'Guest' && savedNick !== su) {
            Utils.notify('Смена ника: перенос данных в облаке...', 'wait');

            DB.get(`/cloud_sync/${savedNick}`).then(d => { if (d) { DB.put(`/cloud_sync/${su}`, d); DB.delete(`/cloud_sync/${savedNick}`); } });
            DB.get(`/chat/users/${savedNick}`).then(id => {
                if (id) {
                    DB.put(`/chat/users/${su}`, id); DB.delete(`/chat/users/${savedNick}`);
                    ['levels', 'roles', 'mutes', 'last_seen', 'regDates'].forEach(node => {
                        DB.get(`/chat/${node}/${savedNick}`).then(v => { if (v !== null) { DB.put(`/chat/${node}/${su}`, v); DB.delete(`/chat/${node}/${savedNick}`); } });
                    });
                }
            });
            ModDB.get(`/custom_icons/${savedNick}`).then(v => { if (v) { ModDB.put(`/custom_icons/${su}`, v); ModDB.delete(`/custom_icons/${savedNick}`); } });
            ModDB.get(`/avatars/${savedNick}`).then(v => { if (v) { ModDB.put(`/avatars/${su}`, v); ModDB.delete(`/avatars/${savedNick}`); } });

            setTimeout(() => Utils.notify('Данные успешно перенесены на новый ник!', 'check'), 3000);
        }
        localStorage.setItem('br_saved_nick', su);

        if (!this.chatData.users) this.chatData.users = {};
        const r = (this.chatData.roles || {})[su];

        const st = this.state.get().stats || {};
        const inst = st.installDate || Date.now();
        const dy = Math.floor((Date.now() - inst) / 86400000);
        let lv = 1;
        if(dy >= 50) lv = 5;
        else if(dy >= 30) lv = 4;
        else if(dy >= 20) lv = 3;
        else if(dy >= 10) lv = 2;

        if(r !== 'owner') {
            DB.put(`/chat/levels/${su}`, lv);
            if(!this.chatData.levels) this.chatData.levels = {};
            this.chatData.levels[su] = lv;
        }

        if (this.state.get().curatorMenu) {
            DB.put(`/active_curators/${su}`, true);
        }

        if (r === 'owner') {
            if (this.chatData.users[su] !== 1000) {
                DB.put(`/chat/users/${su}`, 1000);
                DB.put(`/chat/regDates/${su}`, Date.now());
                this.chatData.users[su] = 1000;
                localStorage.setItem('br_chat_id', '1000');
            }
        } else if (!this.chatData.users[su]) {
            const localId = localStorage.getItem('br_chat_id');
            if (localId && localId !== 'Guest' && localId !== '1000') {
                this.chatData.users[su] = Number(localId);
                DB.put(`/chat/users/${su}`, Number(localId));
            } else {
                const regL = Number(localStorage.getItem('br_reg_lock') || 0);
                if (this._isRegistering || (regL > 0 && Date.now() - regL < 30000)) return;

                localStorage.setItem('br_reg_lock', Date.now().toString());
                this._isRegistering = true;

                DB.get('/chat/users').then(serverUsers => {
                    if (serverUsers && serverUsers[su]) {
                        this.chatData.users[su] = serverUsers[su];
                        localStorage.setItem('br_chat_id', serverUsers[su].toString());
                        this._isRegistering = false;
                        return;
                    }

                    let allIds = Object.values(serverUsers || {}).map(Number).filter(id => !isNaN(id));
                    let n;

                    do {
                        n = Math.floor(Math.random() * 99000) + 1000;
                    } while (allIds.includes(n) || n === 1000);

                    this.chatData.users[su] = n;
                    localStorage.setItem('br_chat_id', n.toString());

                    DB.put(`/chat/users/${su}`, n);
                    DB.put(`/chat/regDates/${su}`, Date.now());

                    const rT = this.chatData.rules ? `<br><br><span style="background:rgba(255,204,0,0.1);color:#ffcc00;padding:6px 10px;border-radius:8px;font-size:10px;display:block;border:1px dashed rgba(255,204,0,0.3);">📜 <b>ПРАВИЛА:</b> ${Utils.escapeHTML(this.chatData.rules)}</span>` : '';
                    DB.post('/chat/messages', { name: 'SYSTEM', text: `[WELCOME]🚀 Добро пожаловать, <b style="color:var(--br-primary);">${Utils.escapeHTML(u)}</b> <span style="opacity:0.6;font-size:0.9em;">(#${n})</span>! Мы рады тебя видеть.${rT}`, time: Date.now() });

                    setTimeout(() => { this._isRegistering = false; }, 2000);
                }).catch(() => {
                    this._isRegistering = false;
                    localStorage.removeItem('br_reg_lock');
                });
            }
        } else if (this.chatData.users[su]) {
            localStorage.setItem('br_chat_id', this.chatData.users[su].toString());
        }

        if (!this.hBeatDone) {
            this.hBeatDone = true;
            const mH = () => {
                if (document.hidden) return;
                const now = Date.now();
                if (now - GM_getValue('br_last_ping', 0) > 1800000) {
                    DB.put(`/chat/last_seen/${su}`, now);
                    GM_setValue('br_last_ping', now);
                }
                if (now - GM_getValue('br_last_av_sync', 0) > 3600000) {
                    const myAv = document.querySelector('.avatar img')?.src;
                    if (myAv && (!this.chatData.avatars || this.chatData.avatars[su] !== myAv)) {
                        ModDB.put(`/avatars/${su}`, myAv);
                        if (!this.chatData.avatars) this.chatData.avatars = {};
                        this.chatData.avatars[su] = myAv;
                        GM_setValue('br_last_av_sync', now);
                    }
                }
            };
            document.addEventListener('visibilitychange', mH); setInterval(mH, 1800000); mH();
        }

        let tot = Object.keys(this.chatData.users || {}).length;
        const statInst = document.getElementById('br-stat-inst');
        if (statInst) statInst.innerText = tot;
        const statAct = document.getElementById('br-stat-act');
        if (statAct) statAct.innerText = typeof GM_info !== 'undefined' ? GM_info.script.version : '0.0.0';

        let tab5 = document.getElementById('br-tab-5');
        if (tab5 && !document.getElementById('br-users-panel-btn')) {
            tab5.insertAdjacentHTML('afterbegin', `<div class="br-group" id="br-users-panel-btn" style="border-color:#00e5ff; cursor:pointer; background:rgba(0,229,255,0.05);"><div style="display:flex; justify-content:space-between; align-items:center;"><span class="br-lbl" style="color:#00e5ff; margin:0;">👥 ПОЛЬЗОВАТЕЛИ СКРИПТА</span><span style="background:#00e5ff; color:#000; padding:4px 8px; border-radius:8px; font-size:10px; font-weight:900;">ВСЕГО: ${tot}</span></div></div>`);
            document.getElementById('br-users-panel-btn').onclick = () => this.openUsersListModal();
        }
    }

    openCustomIconModal() {
            document.getElementById('br-c-ico-modal')?.remove();
            const su = Utils.getSafeUser();
            const cIco = (this.chatData.custom_icons || {})[su];
            const dInst = Math.floor((Date.now() - (this.state.get().stats.installDate || Date.now())) / 86400000);
            const r = (this.chatData.roles || {})[su];
            const hasAccess = dInst >= 5 || r === 'owner' || cIco;
            const h = UIHelpers.hModalHead('Кастомная иконка');
            let c = '';

            if (!hasAccess) {
                c = `<div class="br-content" style="padding:20px;text-align:center;"><div style="font-size:40px;margin-bottom:10px;">⏳</div><div style="font-size:13px;color:#fff;font-weight:bold;margin-bottom:10px;">Функция недоступна</div><div style="font-size:11px;color:#aaa;line-height:1.5;">Требуется 5 дней активного использования.<br>Осталось: <b style="color:var(--br-primary);">${5 - dInst} дн.</b>.</div></div>`;
            } else {
                c = `<div class="br-content" style="padding:20px;display:flex;flex-direction:column;gap:15px;"><div style="display:flex;align-items:center;gap:15px;background:rgba(255,255,255,0.05);padding:15px;border-radius:12px;border:1px solid rgba(255,255,255,0.1);"><img id="br-c-ico-prev" src="${cIco || 'https://i.postimg.cc/hjv9D92m/image.png'}" style="width:48px;height:48px;border-radius:8px;object-fit:cover;border:1px solid var(--br-primary);"><div style="display:flex;flex-direction:column;gap:4px;"><span style="font-size:12px;color:#fff;font-weight:bold;">Ваша иконка</span><span style="font-size:10px;color:#888;">${cIco ? 'Установлена' : 'Не установлена'}</span></div></div><input type="text" id="br-c-ico-inp" class="br-input" placeholder="Прямая ссылка на картинку" value="${cIco || ''}" style="font-size:12px;"><div style="display:flex;gap:10px;"><button id="br-c-ico-send" class="br-btn-save" style="flex:1;height:40px;font-size:11px;">${cIco ? 'ОБНОВИТЬ ИКОНКУ' : 'СОХРАНИТЬ ИКОНКУ'}</button>${cIco ? `<button id="br-c-ico-del" class="br-btn-reset" style="width:40px;height:40px;border-radius:14px;background:rgba(255,50,50,0.1);color:#ff5555;font-weight:bold;" title="Сбросить иконку">✕</button>` : ''}</div></div>`;
            }

            const { close, modal } = this.buildModal('br-c-ico-modal', '400px', 'min-width:300px;max-width:90vw;min-height:200px;max-height:90vh;display:flex;flex-direction:column;', h, c);

            if (hasAccess) {
                const inp = modal.querySelector('#br-c-ico-inp');
                const prev = modal.querySelector('#br-c-ico-prev');
                const sendBtn = modal.querySelector('#br-c-ico-send');
                const delBtn = modal.querySelector('#br-c-ico-del');

                inp.oninput = () => {
                    const v = inp.value.trim();
                    if (v.startsWith('http')) prev.src = v;
                };

                if (delBtn) {
                    delBtn.onclick = () => {
                        this.haptic();
                        delBtn.style.pointerEvents = 'none';
                        ModDB.delete(`/custom_icons/${su}`).then(() => {
                            Utils.notify('Иконка удалена', 'check');
                            if(this.chatData.custom_icons) delete this.chatData.custom_icons[su];
                            localStorage.removeItem('br_chat_meta_cache');
                            document.querySelectorAll('.br-c-ico-btn').forEach(e=>e.remove());
                            this.renderBadges();
                            close();
                        });
                    };
                }

                sendBtn.onclick = () => {
                    this.haptic();
                    const url = inp.value.trim();
                    if (!url) return Utils.notify('Введите ссылку', 'error');
                    sendBtn.innerHTML = 'ОБРАБОТКА...';
                    sendBtn.style.pointerEvents = 'none';

                    ModDB.put(`/custom_icons/${su}`, url).then(() => {
                        Utils.notify('Иконка установлена', 'check');
                        if(!this.chatData.custom_icons) this.chatData.custom_icons = {};
                        this.chatData.custom_icons[su] = url;
                        localStorage.removeItem('br_chat_meta_cache');
                        document.querySelectorAll('.br-c-ico-btn').forEach(e=>e.remove());
                        this.renderBadges();
                        close();
                    }).catch(() => {
                        Utils.notify('Ошибка сети', 'error');
                        sendBtn.innerHTML = 'ПОВТОРИТЬ';
                        sendBtn.style.pointerEvents = 'auto';
                    });
                };
            }
        }

        openBansModal() {
            const su = Utils.getSafeUser();
            if ((this.chatData.roles || {})[su] !== 'owner' && su !== 'Maras_Kalashnikov') return;

            const h = UIHelpers.hModalHead('УПРАВЛЕНИЕ БАНАМИ');

            const renderBans = () => {
                const bans = this.chatData.bans || {};
                const users = this.chatData.users || {};
                let html = '<div style="display:flex;flex-direction:column;gap:8px;max-height:350px;overflow-y:auto;padding-right:5px;scrollbar-width:thin;">';
                const bKeys = Object.keys(bans).filter(k => bans[k]);

                if (bKeys.length === 0) {
                    html += '<div style="color:#888;font-size:12px;text-align:center;padding:20px;background:rgba(0,0,0,0.2);border-radius:12px;border:1px dashed rgba(255,255,255,0.1);">Бан-лист пуст.</div>';
                } else {
                    bKeys.sort().forEach(nick => {
                        const id = users[nick] || '----';
                        html += `<div style="display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.03);padding:10px 12px;border-radius:10px;border:1px solid rgba(255,50,50,0.2);">
                            <div><span style="color:#888;margin-right:8px;font-size:10px;">#${id}</span><b style="color:#fff;font-size:12px;">${nick}</b></div>
                            <button class="br-unban-btn br-btn-save" data-nick="${Utils.escapeHTML(nick)}" data-id="${id}" style="height:28px;padding:0 12px;font-size:10px;background:rgba(74,222,128,0.15);color:#4ade80;border:1px solid #4ade80;border-radius:8px;width:auto;box-shadow:none;">РАЗБАНИТЬ</button>
                        </div>`;
                    });
                }
                html += '</div>';
                return html;
            };

            const c = `<div class="br-content" style="padding:20px;display:flex;flex-direction:column;gap:15px;">
                <div style="display:flex;gap:10px;">
                    <input type="text" id="br-ban-inp" class="br-input" placeholder="Никнейм нарушителя..." style="flex:1;height:40px;font-size:12px;">
                    <button id="br-ban-add-btn" class="br-btn-save" style="height:40px;padding:0 15px;font-size:11px;background:rgba(255,50,50,0.2);color:#ff5555;border:1px solid #ff5555;width:auto;box-shadow:none;">ЗАБАНИТЬ</button>
                </div>
                <div id="br-bans-list-wrap">${renderBans()}</div>
            </div>`;

            const { close, modal } = this.buildModal('br-bans-modal', '400px', 'border:1px solid rgba(255,50,50,0.3);box-shadow:0 20px 80px rgba(0,0,0,0.9);z-index:100030;', h, c);

            const bindEvents = () => {
                modal.querySelectorAll('.br-unban-btn').forEach(btn => {
                    btn.onclick = () => {
                        this.haptic();
                        const nick = btn.getAttribute('data-nick');
                        const id = btn.getAttribute('data-id');
                        this.performChatAction('unban', nick, id);
                        setTimeout(() => {
                            modal.querySelector('#br-bans-list-wrap').innerHTML = renderBans();
                            bindEvents();
                        }, 200);
                    };
                });
            };
            bindEvents();

            modal.querySelector('#br-ban-add-btn').onclick = () => {
                this.haptic();
                const inp = modal.querySelector('#br-ban-inp');
                const nick = inp.value.trim().replace(/[.#$\[\]]/g, '');
                if (!nick) return Utils.notify('Введите никнейм', 'error');

                const id = (this.chatData.users || {})[nick] || '----';
                this.performChatAction('ban', nick, id);
                inp.value = '';

                setTimeout(() => {
                    modal.querySelector('#br-bans-list-wrap').innerHTML = renderBans();
                    bindEvents();
                }, 200);
            };
        }

        openUsersListModal() {
            if (document.getElementById('br-users-modal')) return;

            const su = Utils.getSafeUser();
            const isOwner = (this.chatData.roles || {})[su] === 'owner' || su === 'Maras_Kalashnikov';

            const renderList = (uO, lsD) => {
                let uL = '<div style="background:rgba(0,0,0,0.2);border:1px solid rgba(255,255,255,0.05);border-radius:14px;padding:15px;"><div style="max-height:400px;overflow-y:auto;scrollbar-width:none;display:flex;flex-direction:column;gap:6px;">';
                const nw = Date.now();
                const act = [], ded = [];
                Object.keys(uO).forEach(k => { (nw - (lsD[k] || 0) < 259200000 ? act : ded).push(k); });
                const renderU = (arr, t) => {
                    if(!arr.length) return '';
                    let h = `<div style="font-size:10px;color:#666;margin:10px 0 5px;font-weight:800;text-transform:uppercase;letter-spacing:1px;">${t} — ${arr.length}</div>`;
                    arr.sort((x,y)=>uO[x]-uO[y]).forEach(nk => {
                        const id=uO[nk],rl=(this.chatData.roles||{})[nk],cb=(this.chatData.custom_badges||{})[nk],lvl=(this.chatData.levels||{})[nk]||1,cIco=(this.chatData.custom_icons||{})[nk];
                        let ic='';if(cIco)ic=`<img src="${cIco}" style="width:18px;height:18px;border-radius:4px;object-fit:cover;box-shadow:0 0 5px rgba(0,0,0,0.5);">`;else ic=this.getBadge(rl,cb,lvl).replace(/width:[^;]+;height:[^;]+;margin-left:[^;]+;?/g,'width:18px;height:18px;margin-left:0;');
                        h += `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:rgba(255,255,255,0.03);border-radius:8px;font-size:12px;color:#ddd;"><div><span style="color:#888;margin-right:6px">#${id}</span><b>${nk}</b></div><div style="display:flex;align-items:center;">${ic}</div></div>`;
                    }); return h;
                };
                uL += renderU(act, 'Активные (3 дня)') + renderU(ded, 'Неактивные (Мертвые)') + '</div></div>';
                return uL;
            };

            const h = UIHelpers.hModalHead('👥 ПОЛЬЗОВАТЕЛИ СКРИПТА');

            let adminBtn = isOwner ? `<div style="${UIHelpers.fxC}gap:8px;margin-top:10px;flex-wrap:wrap;"><button id="br-force-ping-btn" class="br-btn-save br-btn-cyan" style="flex:1;min-width:130px;font-size:10px;height:35px;padding:0;">🔄 ОБНОВИТЬ БАЗУ</button><button id="br-clean-db-btn" class="br-btn-save br-btn-red" style="flex:1;min-width:130px;font-size:10px;height:35px;padding:0;">ОЧИСТИТЬ (14 ДН)</button><button id="br-bans-btn" class="br-btn-save" style="flex:1;min-width:130px;font-size:10px;height:35px;padding:0;background:rgba(255,204,0,0.15);color:#ffcc00;border:1px solid #ffcc00;box-shadow:none;">БАН-ЛИСТ</button></div>` : '';

            const c = `<div class="br-content" style="padding:20px;display:flex;flex-direction:column;gap:15px;max-height:70dvh;overflow-y:auto;"><div id="br-users-dynamic-list">${renderList(this.chatData.users || {}, this.chatData.last_seen || {})}</div>${adminBtn}</div>`;
            const { close, modal } = this.buildModal('br-users-modal', '460px', 'border:1px solid rgba(0,229,255,0.3);box-shadow:0 20px 80px rgba(0,0,0,0.9);border-radius:24px;margin:10px;', h, c);

            const pingBtn = modal.querySelector('#br-force-ping-btn');
            if (pingBtn) {
                pingBtn.onclick = () => {
                    if (!confirm('Обновить базу статусов активности и загрузить актуальные данные?')) return;
                    pingBtn.innerText = 'ОБНОВЛЕНИЕ...';
                    pingBtn.style.pointerEvents = 'none';
                    const db = API_ENDPOINTS.mainDB + '/chat';
                    Promise.all([
                        fetch(`${db}/last_seen.json?t=${Date.now()}`).then(r => r.json()),
                        fetch(`${db}/users.json?t=${Date.now()}`).then(r => r.json())
                    ]).then(([freshLastSeen, freshUsers]) => {
                        this.chatData.last_seen = freshLastSeen || {};
                        this.chatData.users = freshUsers || {};
                        GM_setValue('br_last_ping', Date.now());
                        modal.querySelector('#br-users-dynamic-list').innerHTML = renderList(this.chatData.users, this.chatData.last_seen);
                        pingBtn.innerText = '🔄 ОБНОВИТЬ БАЗУ';
                        pingBtn.style.pointerEvents = 'auto';
                        Utils.notify('База успешно обновлена', 'check');
                    }).catch(() => {
                        pingBtn.innerText = 'ОШИБКА!';
                        setTimeout(() => { pingBtn.innerText = '🔄 ОБНОВИТЬ БАЗУ'; pingBtn.style.pointerEvents = 'auto'; }, 2000);
                    });
                };
            }

            const cleanBtn = modal.querySelector('#br-clean-db-btn');
            if (cleanBtn) {
                cleanBtn.onclick = () => {
                    if (!confirm('Удалить из базы всех, кого не было больше 14 дней? (Очистятся иконки, уровни, модерки)')) return;
                    cleanBtn.innerText = 'ОЧИСТКА...';
                    cleanBtn.style.pointerEvents = 'none';
                    const now = Date.now();
                    const limit = 14 * 24 * 3600 * 1000;
                    DB.get('/chat').then(data => {
                        const toDelete = {};
                        const lastSeen = data.last_seen || {};
                        const users = data.users || {};
                        const roles = data.roles || {};
                        let count = 0;
                        Object.keys(users).forEach(nick => {
                            if (roles[nick] === 'owner') return;
                            if (!lastSeen[nick] || (now - lastSeen[nick] > limit)) {
                                toDelete[`users/${nick}`] = null;
                                toDelete[`last_seen/${nick}`] = null;
                                toDelete[`levels/${nick}`] = null;
                                toDelete[`roles/${nick}`] = null;
                                toDelete[`regDates/${nick}`] = null;
                                count++;
                            }
                        });
                        if (Object.keys(toDelete).length > 0) {
                            return DB.patch('/chat', toDelete).then(() => ModDB.get('/')).then(modData => {
                                if (!modData) return;
                                const modDel = {};
                                Object.keys(modData.custom_icons || {}).forEach(nick => { if (!lastSeen[nick] || (now - lastSeen[nick] > limit)) modDel[`custom_icons/${nick}`] = null; });
                                Object.keys(modData.avatars || {}).forEach(nick => { if (!lastSeen[nick] || (now - lastSeen[nick] > limit)) modDel[`avatars/${nick}`] = null; });
                                if (Object.keys(modDel).length > 0) return ModDB.patch('/', modDel);
                            }).then(() => count);
                        }
                        return 0;
                    }).then((count) => {
                        Utils.notify(`Очищено профилей: ${count}`, 'check');
                        cleanBtn.innerText = '🗑 ОЧИСТИТЬ (14 ДН)';
                        cleanBtn.style.pointerEvents = 'auto';
                        if (pingBtn) pingBtn.click();
                    }).catch(() => {
                        Utils.notify('Ошибка очистки', 'error');
                        cleanBtn.innerText = 'ОШИБКА!';
                        setTimeout(() => { cleanBtn.innerText = '🗑 ОЧИСТИТЬ (14 ДН)'; cleanBtn.style.pointerEvents = 'auto'; }, 2000);
                    });
                };
            }

            const bansBtn = modal.querySelector('#br-bans-btn');
            if (bansBtn) {
                bansBtn.onclick = () => {
                    this.haptic();
                    close();
                    this.openBansModal();
                };
            }
        }

    cleanupMessages() {
        const m = this.chatData.messages || {}, k = Object.keys(m);
        if (k.length > 1500) {
            const sk = k.sort((a, b) => m[a].time - m[b].time);
            const u = {};
            const sysKeys = sk.filter(x => m[x].name === 'SYSTEM');
            if (sysKeys.length > 50) sysKeys.slice(0, sysKeys.length - 50).forEach(x => u[x] = null);
            const rem = sk.filter(x => u[x] !== null);
            if (rem.length > 1500) rem.slice(0, rem.length - 1500).forEach(x => u[x] = null);

            if (Object.keys(u).length > 0) {
                Object.keys(u).forEach(key => delete this.chatData.messages[key]);
                DB.patch('/chat/messages', u).catch(() => {});
            }
        }
    }

    handleNewMessages() {}
    updateChatBadge() {}

    async performChatAction(action, nick, id, extra = null) {
            const sendSys = (t) => DB.post('/chat/messages', {name:'SYSTEM', text:t, time:Date.now()});

            if (action === 'mute') {
                const v = parseInt(extra) || 30;
                const until = Date.now() + v * 60000;
                ModDB.put(`/mutes/${nick}`, until);
                if(!this.chatData.mutes) this.chatData.mutes = {};
                this.chatData.mutes[nick] = until;
                localStorage.removeItem('br_chat_meta_cache');
                sendSys(`Пользователь #${id} в муте на ${v} мин.`);
            } else if (action === 'unmute') {
                ModDB.delete(`/mutes/${nick}`);
                if(this.chatData.mutes) delete this.chatData.mutes[nick];
                localStorage.removeItem('br_chat_meta_cache');
                sendSys(`Мут #${id} снят.`);
            } else if (action === 'delall') {
                const upd = {};
                Object.keys(this.chatData.messages || {}).forEach(k => {
                    if (this.chatData.messages[k].name.replace(/[.#$\[\]]/g, '') === nick) upd[k] = null;
                });
                if (Object.keys(upd).length > 0) {
                    DB.patch('/chat/messages', upd).then(() => Utils.notify('Очищено', 'check'));
                    sendSys(`Все СМС #${id} удалены.`);
                } else Utils.notify('Сообщений не найдено', 'error');
            } else if (action === 'ban' || action === 'unban') {
                const state = action === 'ban';
                if (state) {
                    ModDB.put(`/bans/${nick}`, true);
                    if(!this.chatData.bans) this.chatData.bans = {};
                    this.chatData.bans[nick] = true;
                } else {
                    ModDB.delete(`/bans/${nick}`);
                    if(this.chatData.bans) delete this.chatData.bans[nick];
                }
                localStorage.removeItem('br_chat_meta_cache');
                sendSys(state ? `Пользователь #${id} забанен.` : `Пользователь #${id} разбанен.`);
                Utils.notify(state ? 'Забанен' : 'Разбанен', 'check');
            } else if (action === 'mod' || action === 'unmod') {
                const state = action === 'mod';
                if (state) {
                    ModDB.put(`/roles/${nick}`, 'mod');
                    if(!this.chatData.roles) this.chatData.roles = {};
                    this.chatData.roles[nick] = 'mod';
                } else {
                    ModDB.delete(`/roles/${nick}`);
                    if(this.chatData.roles) delete this.chatData.roles[nick];
                }
                localStorage.removeItem('br_chat_meta_cache');
                sendSys(state ? `#${id} теперь модератор.` : `#${id} больше не модератор.`);
                Utils.notify(state ? 'Назначен' : 'Снят', 'check');
            }
        }

    openUserCard(n, id) {
        document.getElementById('br-ucard-modal')?.remove();
        const su = Utils.getSafeUser(), r = (this.chatData.roles || {})[su];
        if (r !== 'owner' && r !== 'mod') return;

        const tgR = (this.chatData.roles || {})[n], cb = (this.chatData.custom_badges || {})[n], lvl = (this.chatData.levels || {})[n] || 1, cIco = (this.chatData.custom_icons || {})[n];
        let ic = cIco ? `<img src="${Utils.escapeHTML(cIco)}" style="width:20px;height:20px;margin-left:8px;border-radius:4px;object-fit:cover;vertical-align:middle;box-shadow:0 0 5px rgba(0,0,0,0.5);">` : this.getBadge(tgR, cb, lvl).replace(/width:[^;]+;height:[^;]+;margin-left:[^;]+;?/g, 'width:20px;height:20px;margin-left:8px;');

        const h = `<div class="br-header" style="padding:15px;background:rgba(0,0,0,0.6);border-bottom:1px solid rgba(0,229,255,0.2);"><div class="br-title" style="font-size:13px;color:#fff;display:flex;align-items:center;">${n} <span style="color:#888;margin-left:6px;font-size:11px;">#${id}</span>${ic}</div><button class="br-btn-close" style="width:24px;height:24px;font-size:10px;">✕</button></div>`;

        let a = '';
        if ((this.chatData.roles || {})[n] === 'owner') {
            a = `<div style="padding:15px;text-align:center;color:#ffcc00;font-weight:bold;background:rgba(255,204,0,0.05);border-radius:12px;">Управление ограничено</div>`;
        } else {
            const btnS = (c) => `height:35px;font-size:11px;background:rgba(${c},0.15);color:rgb(${c});border:1px solid rgb(${c});cursor:pointer;border-radius:10px;font-weight:800;`;
            a = `<div style="display:flex;flex-direction:column;gap:8px;">
                <button class="br-btn-save u-stats" style="${btnS('0,229,255')}">СТАТИСТИКА ИГРОКА</button>
                <div style="display:flex;gap:8px;"><input type="number" id="mute-time-${id}" value="30" class="br-input" style="width:60px;height:35px;text-align:center;font-size:12px;"><button class="br-btn-save u-mute" style="flex:1;${btnS('251,191,36')}">МУТ</button></div>
                <button class="br-btn-save u-unmute" style="${btnS('74,222,128')}">СНЯТЬ МУТ</button>
                <button class="br-btn-save u-delall" style="${btnS('248,113,113')}">УДАЛИТЬ ВСЕ СМС</button>`;
            if (r === 'owner') {
                const isB = (this.chatData.bans || {})[n];
                a += `<button class="br-btn-save u-ban" style="${btnS('255,50,50')}">${isB ? 'РАЗБАНИТЬ' : 'ЗАБАНИТЬ (ВЕЗДЕ)'}</button>
                      <button class="br-btn-save u-mod-toggle" style="${btnS('56,189,248')}">${(this.chatData.roles||{})[n]==='mod' ? 'СНЯТЬ МОДЕРАТОРА' : 'ВЫДАТЬ МОДЕРАТОРА'}</button>`;
            }
            a += `</div>`;
        }

        const { close, modal } = this.buildModal('br-ucard-modal', '280px', 'border:1px solid rgba(0,229,255,0.4);box-shadow:0 10px 40px rgba(0,0,0,0.9);z-index:100020;', h, `<div class="br-content" style="padding:15px;">${a}</div>`);

        modal.addEventListener('click', e => {
            const t = e.target;
            if(t.classList.contains('u-stats')){ const inF = document.getElementById('br-chat-inp'); if(inF){ inF.value = '/stats ' + id; document.getElementById('br-chat-send').click(); } close(); }
            if(t.classList.contains('u-delall')){ if(!confirm('Удалить все?'))return; this.performChatAction('delall', n, id); close(); }
            if(t.classList.contains('u-ban')){ const isB = (this.chatData.bans || {})[n]; this.performChatAction(isB ? 'unban' : 'ban', n, id); close(); }
            if(t.classList.contains('u-mod-toggle')){ const isM = (this.chatData.roles || {})[n] === 'mod'; this.performChatAction(isM ? 'unmod' : 'mod', n, id); close(); }
            if(t.classList.contains('u-mute')){ const v = modal.querySelector(`#mute-time-${id}`).value; this.performChatAction('mute', n, id, v); close(); }
            if(t.classList.contains('u-unmute')){ this.performChatAction('unmute', n, id); close(); }
        });
    }

    openChatModal() {
        if (document.getElementById('br-chat-modal')) return;
        this.chatOpen = true; this.chatLastRead = Date.now(); GM_setValue('br_chat_last_t', this.chatLastRead);
        this.chatScrollY = window.scrollY; this.chatRenderLimit = 50;
        if(!GM_getValue('br_chat_welcomed')) GM_setValue('br_chat_welcomed', '1');

        document.body.style.cssText += `position:fixed;top:-${this.chatScrollY}px;width:100%;overflow:hidden;padding-right:${window.innerWidth - document.documentElement.clientWidth}px;`;
        document.documentElement.style.overflow = 'hidden';

        const dbUrl = 'https://black-42e74-default-rtdb.europe-west1.firebasedatabase.app';
        this._chatAllLoaded = false;
        this._chatIsLoadingOlder = false;
        this.cES = new EventSource(`${dbUrl}/chat/messages.json?orderBy="$key"&limitToLast=50`);
        let isFirstLoad = true;

        const forceScroll = () => { const b = document.getElementById('br-chat-msgs'); if (b) { b.style.scrollBehavior='auto'; b.scrollTop = b.scrollHeight+9999; setTimeout(()=>b.style.scrollBehavior='smooth', 50); } };

        this.cES.addEventListener('put', e => {
            const d = JSON.parse(e.data);
            if (d) {
                if (d.path === '/') this.chatData.messages = d.data || {};
                else { const key = d.path.replace('/', ''); if (d.data === null) delete this.chatData.messages[key]; else this.chatData.messages[key] = d.data; }
                if (this.renderChatMsgs) {
                    this.renderChatMsgs();
                    if (isFirstLoad) { [50, 300, 800].forEach(t => setTimeout(forceScroll, t)); isFirstLoad = false; }
                }
            }
        });
        this.cES.addEventListener('patch', e => {
            const d = JSON.parse(e.data);
            if (d && d.data) {
                for (let k in d.data) { const key = k.replace('/', ''); if (d.data[k] === null) delete this.chatData.messages[key]; else this.chatData.messages[key] = d.data[k]; }
                if (this.renderChatMsgs) this.renderChatMsgs();
            }
        });

        const u = Utils.getUser(), su = u.replace(/[.#$\[\]]/g, '');
        const btnS = `background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:6px;padding:4px 8px;font-size:10px;font-weight:bold;cursor:pointer;transition:0.2s;`;
        const hH=`<div style="padding:15px 20px;background:rgba(0,0,0,0.4);border-bottom:1px solid rgba(255,255,255,0.05);display:flex;align-items:center;justify-content:space-between;border-radius:18px 18px 0 0;"><div style="font-size:14px;font-weight:800;color:#fff;display:flex;align-items:center;gap:10px;">🌌 ЧАТ<div id="br-chat-rules-wrap" style="position:relative;display:none;"><button id="br-chat-rules-btn" style="${btnS}color:#fbbf24;">Правила</button><div id="br-chat-rules-list" style="display:none;position:absolute;top:25px;left:0;background:rgba(20,20,25,0.95);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:12px;box-shadow:0 10px 25px rgba(0,0,0,0.8);width:max-content;max-width:280px;max-height:40vh;overflow-y:auto;font-size:11px;color:#fbbf24;z-index:100;line-height:1.4;"></div></div><div id="br-chat-cmds-wrap" style="position:relative;display:none;"><button id="br-chat-cmds-btn" style="${btnS}color:var(--br-primary);">Команды</button><div id="br-chat-cmds-list" style="display:none;position:absolute;top:25px;left:0;background:rgba(20,20,25,0.95);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.1);border-radius:8px;box-shadow:0 10px 25px rgba(0,0,0,0.8);width:max-content;max-width:280px;max-height:40vh;overflow-y:auto;font-size:11px;z-index:100;"></div></div><div id="br-chat-style-wrap" style="position:relative;display:none;"><button id="br-chat-style-btn" style="background:linear-gradient(135deg, var(--br-primary), var(--br-accent));border:none;color:#fff;border-radius:6px;padding:5px 10px;font-size:10px;font-weight:bold;cursor:pointer;transition:0.2s;box-shadow:0 2px 8px color-mix(in srgb, var(--br-primary) 30%, transparent);">🎨 Стиль</button><div id="br-chat-style-list" style="display:none;position:absolute;top:25px;left:0;background:rgba(20,20,25,0.95);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.1);border-radius:12px;box-shadow:0 15px 35px rgba(0,0,0,0.9);width:260px;padding:15px;z-index:100;flex-direction:column;gap:12px;"><div style="font-size:11px;color:#aaa;font-weight:800;text-transform:uppercase;">Адаптивные обои:</div><input type="text" id="br-chat-bg-inp" placeholder="Ссылка на картинку..." style="width:100%;height:32px;background:rgba(0,0,0,0.3);border:1px solid rgba(255,255,255,0.1);color:#fff;border-radius:8px;padding:0 10px;font-size:11px;outline:none;"><div style="display:flex;gap:8px;"><button id="br-c-bg-save" style="flex:1;height:32px;background:var(--br-primary);color:#fff;border:none;border-radius:8px;font-size:10px;font-weight:bold;cursor:pointer;transition:0.2s;">АДАПТИРОВАТЬ</button><button id="br-c-bg-del" style="width:32px;height:32px;background:rgba(255,50,50,0.1);color:#ff5555;border:none;border-radius:8px;font-size:12px;font-weight:bold;cursor:pointer;">✕</button></div></div></div></div><button class="br-btn-close" style="width:28px;height:28px;font-size:12px;background:rgba(255,50,50,0.1);color:#ff5555;border:none;border-radius:8px;cursor:pointer;">✕</button></div>`;
        const cH=`<div id="br-chat-content-wrap" style="padding:0;display:flex;flex-direction:column;height:65vh;min-height:min(450px, 60vh);background:transparent;border-radius:0 0 18px 18px;position:relative;"><div id="br-chat-bg-layer" style="position:absolute;inset:0;border-radius:0 0 18px 18px;background-position:center;background-size:cover;opacity:0.3;pointer-events:none;z-index:0;"></div><div id="br-chat-msgs" style="flex:1;padding:15px;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:12px;scrollbar-width:none;min-height:0;scroll-behavior:smooth;z-index:1;"></div><div style="padding:10px 15px;background:rgba(0,0,0,0.4);border-top:1px solid rgba(255,255,255,0.05);border-radius:0 0 18px 18px;display:flex;gap:8px;align-items:center;z-index:1;"><button id="br-chat-share" style="width:40px;height:40px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:var(--br-primary);padding:0;border-radius:10px;flex-shrink:0;font-size:16px;display:flex;align-items:center;justify-content:center;cursor:pointer;">🎨</button><label style="width:40px;height:40px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.05);border-radius:10px;cursor:pointer;border:1px solid rgba(255,255,255,0.1);flex-shrink:0;"><input type="file" id="br-chat-file" accept="image/*" style="display:none"><span style="color:var(--br-primary);font-size:18px;">📎</span></label><input type="text" id="br-chat-inp" placeholder="Сообщение..." style="flex:1;height:40px;background:rgba(0,0,0,0.3);border:1px solid rgba(255,255,255,0.1);color:#fff;border-radius:10px;padding:0 12px;font-size:13px;outline:none;min-width:0;"><button id="br-chat-send" style="width:40px;height:40px;padding:0;flex-shrink:0;background:linear-gradient(135deg, var(--br-primary), var(--br-accent));border:none;border-radius:10px;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px color-mix(in srgb, var(--br-primary) 30%, transparent);"><span style="color:#fff;font-size:18px;transform:translateY(1px);">➤</span></button></div></div>`;
        const { close, modal } = this.buildModal('br-chat-modal', '500px', 'background:#0b0d14;border:1px solid #232736;box-shadow:0 25px 60px rgba(0,0,0,0.95);border-radius:18px;overflow:visible;margin:10px;align-self:flex-start;margin-top:env(safe-area-inset-top, 20px);', hH, cH, () => {
            this.chatOpen = false; if (this.cES) { this.cES.close(); this.cES = null; }
            this.chatLastRead = Date.now(); GM_setValue('br_chat_last_t', this.chatLastRead);

            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.width = '';
            document.body.style.overflow = '';
            document.body.style.paddingRight = '';

            document.documentElement.style.overflow = '';
            window.scrollTo(0, this.chatScrollY || 0);
            if (window.visualViewport && this.vvResize) window.visualViewport.removeEventListener('resize', this.vvResize);
        });

        const bx=modal.querySelector('#br-chat-msgs'),inF=modal.querySelector('#br-chat-inp'),sB=modal.querySelector('#br-chat-send'),fI=modal.querySelector('#br-chat-file');

        bx.addEventListener('scroll', () => {
            if (bx.scrollTop < 50 && !this._chatIsLoadingOlder && !this._chatAllLoaded) {
                this._chatIsLoadingOlder = true;
                const oldH = bx.scrollHeight;
                const keys = Object.keys(this.chatData.messages || {}).sort();
                const oldestKey = keys[0];
                if (!oldestKey) {
                    this._chatIsLoadingOlder = false;
                    return;
                }
                fetch(`${dbUrl}/chat/messages.json?orderBy="$key"&endAt="${oldestKey}"&limitToLast=50`)
                .then(r => r.json())
                .then(data => {
                    if (data && Object.keys(data).length > 1) {
                        Object.assign(this.chatData.messages, data);
                        this.chatRenderLimit += 50;
                        this.renderChatMsgs(true);
                        bx.scrollTop = bx.scrollHeight - oldH + bx.scrollTop;
                    } else {
                        this._chatAllLoaded = true;
                    }
                })
                .finally(() => { this._chatIsLoadingOlder = false; });
            }
        }, {passive: true});

        bx.addEventListener('click',e=>{
            const tg=e.target.closest('.br-chat-user-tag');if(tg)return this.openUserCard(tg.getAttribute('data-nick'),tg.getAttribute('data-id'));
            const mBtn=e.target.closest('.br-chat-mod-btn');if(mBtn)return this.openUserCard(mBtn.getAttribute('data-nick'),mBtn.getAttribute('data-id'));
            const png=e.target.closest('.br-chat-nick-ping');if(png){inF.value+=(inF.value?' ':'')+'@'+png.getAttribute('data-nick')+', ';inF.focus();return;}
            const a=e.target.closest('.br-chat-act');
            if(a){
                const t=a.getAttribute('data-type');
                if(t==='ico-click'){this.openCustomIconModal();return;}
                if(t==='delete')return DB.delete(`/chat/messages/${a.getAttribute('data-key')}`);
                if(t==='pin')return DB.put('/chat/pinned', {n: a.getAttribute('data-nick'), t: a.getAttribute('data-txt')}).then(()=>Utils.notify('Закреплено','check'));
                if(t==='reply'){let stxt=a.getAttribute('data-txt').replace(/\[.*?\]/g,'').trim().substring(0,35);if(stxt.length>=35)stxt+='...';inF.value=`[Ответ ${a.getAttribute('data-nick')} #${a.getAttribute('data-id')} | ${stxt}]: `+inF.value;inF.focus();}
                return;
            }
            const tplBulkBtn=e.target.closest('.br-chat-act-tpl-bulk');
            if(tplBulkBtn){
                try{
                    const tArr = JSON.parse(decodeURIComponent(atob(tplBulkBtn.getAttribute('data-t'))));
                    if(!Array.isArray(tArr)) throw new Error();
                    let cArr = JSON.parse(localStorage.getItem('br_custom_tpl')||'[]');
                    let added = 0;
                    tArr.forEach(newTpl => {
                        if(!cArr.find(x => x.title === newTpl.title && x.content === newTpl.content)) { cArr.push(newTpl); added++; }
                    });
                    if(added > 0) {
                        localStorage.setItem('br_custom_tpl', JSON.stringify(cArr));
                        let suC = Utils.getSafeUser();
                        if(suC !== 'Guest') DB.put(`/cloud_sync/${suC}/custom_tpl`, cArr).catch(()=>{});
                        Utils.notify(`Успешно! Скачано ${added} новых шаблонов.`, 'check');
                    } else { Utils.notify('Эти шаблоны у вас уже есть.', 'warn'); }
                } catch(err) { Utils.notify('Ошибка скачивания пака', 'error'); }
                return;
            }
            const st=e.target.closest('.br-chat-act-style');
            if(st){
                try{
                    const nS=JSON.parse(decodeURIComponent(atob(st.getAttribute('data-s')))),cU=this.state.get(),bK=JSON.parse(JSON.stringify(cU));
                    Object.assign(cU,nS);cU.stats=bK.stats;this.theme.update(cU);
                    const p=document.createElement('div');p.style.cssText='position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,0.8);border:1px solid var(--br-primary);padding:10px 15px;border-radius:14px;z-index:999999;display:flex;gap:10px;align-items:center;backdrop-filter:blur(10px);box-shadow:0 10px 30px rgba(0,0,0,0.5)';
                    p.innerHTML=`<span style="color:#fff;font-size:12px;font-weight:bold">Применено для превью</span><button id="pv-a" style="background:var(--br-primary);color:#fff;border:none;padding:6px 12px;border-radius:8px;font-size:11px;font-weight:bold;cursor:pointer">Оставить</button><button id="pv-r" style="background:rgba(255,50,50,0.2);color:#ff5555;border:none;padding:6px 12px;border-radius:8px;font-size:11px;font-weight:bold;cursor:pointer">Отмена</button>`;
                    (document.body||document.documentElement).appendChild(p);
                    document.getElementById('pv-a').onclick=()=>{cU.lastUpdate=Date.now();this.state.setAll(cU);GM_setValue('br_last_local_update',cU.lastUpdate);const suC=Utils.getSafeUser();if(suC!=='Guest'){DB.patch(`/cloud_sync/${suC}`, cU).catch(()=>{});}p.remove();Utils.notify('Стиль сохранен!','check')};
                    document.getElementById('pv-r').onclick=()=>{this.theme.update(bK);p.remove()};
                }catch(err){Utils.notify('Ошибка применения','error')}
            }
        });

        let sX=0, sY=0, sBbl=null;
        bx.addEventListener('touchstart', e => {
            const b = e.target.closest('.br-msg-bubble');
            if(b){ sX = e.touches[0].clientX; sY = e.touches[0].clientY; sBbl = b; b.style.transition = 'none'; }
        }, { passive: true });
        bx.addEventListener('touchmove', e => {
            if(!sBbl) return;
            const dX = sX - e.touches[0].clientX, dY = Math.abs(sY - e.touches[0].clientY);
            if(dX > 15 && dY < 30) {
                if (e.cancelable) e.preventDefault();
                sBbl.style.transform = `translateX(-${Math.min(dX,60)}px)`;
            } else { sBbl.style.transform = ''; sBbl = null; }
        }, { passive: false });
        bx.addEventListener('touchend', e => {
            if(!sBbl) return;
            sBbl.style.transition = 'transform 0.2s';
            if(sX - e.changedTouches[0].clientX > 45) {
                const p = sBbl.closest('[data-key]');
                if(p) { const rA = p.querySelector('.br-chat-act[data-type="reply"]'); if(rA) { this.haptic(); rA.click(); } }
            }
            sBbl.style.transform = ''; sBbl = null;
        }, { passive: true });

        const rW=modal.querySelector('#br-chat-rules-wrap'), rB=modal.querySelector('#br-chat-rules-btn'), rL=modal.querySelector('#br-chat-rules-list');
        const cW=modal.querySelector('#br-chat-cmds-wrap'), cB=modal.querySelector('#br-chat-cmds-btn'), cL=modal.querySelector('#br-chat-cmds-list');
        const sW=modal.querySelector('#br-chat-style-wrap'), stBtn=modal.querySelector('#br-chat-style-btn'), sL=modal.querySelector('#br-chat-style-list');

        if(window.visualViewport){
            if (this.vvResize) window.visualViewport.removeEventListener('resize', this.vvResize);
            let tck=false;
            this.vvResize=()=>{
                if(!tck){
                    requestAnimationFrame(()=>{
                        if(this.chatOpen && document.getElementById('br-chat-modal')){
                            const vH=window.visualViewport.height, b=modal.querySelector('.br-box'), c=modal.querySelector('#br-chat-content-wrap');
                            if(b && c){
                                b.style.maxHeight = (vH * 0.95) + 'px';
                                c.style.height = (vH - 60) + 'px';
                                bx.scrollTop = bx.scrollHeight;
                            }
                        }
                        tck=false;
                    });
                    tck=true;
                }
            };
            window.visualViewport.addEventListener('resize', this.vvResize);
            setTimeout(this.vvResize, 100);
        }

        rB.onclick = () => { rL.style.display = rL.style.display === 'none' ? 'block' : 'none'; cL.style.display = 'none'; sL.style.display = 'none'; };
        cB.onclick = () => { cL.style.display = cL.style.display === 'none' ? 'block' : 'none'; rL.style.display = 'none'; sL.style.display = 'none'; };
        stBtn.onclick = () => { sL.style.display = sL.style.display === 'none' ? 'flex' : 'none'; rL.style.display = 'none'; cL.style.display = 'none'; };
        bx.onclick = () => { rL.style.display = 'none'; cL.style.display = 'none'; sL.style.display = 'none'; };

        const bgInp = modal.querySelector('#br-chat-bg-inp'), saveBtn = modal.querySelector('#br-c-bg-save');
        bgInp.value = this.chatData.global_bg_data ? (this.chatData.global_bg_data.url || '') : (this.chatData.global_bg || '');
        saveBtn.onclick = () => {
            const nv = bgInp.value.trim(); if(!nv) return Utils.notify('Введите ссылку', 'error');
            saveBtn.innerHTML = 'АНАЛИЗ...'; saveBtn.style.pointerEvents = 'none';
              this.analyzeColors(nv, (col) => {
                const data = { url: nv, h: col.hue, s: col.sat, l: 15 };
                this.chatData.global_bg_data = data; this.renderChatMsgs();
                DB.put('/chat/global_bg_data', data).then(() => {
                    saveBtn.innerHTML = 'АДАПТИРОВАТЬ'; saveBtn.style.pointerEvents = 'auto'; Utils.notify('Обои применены', 'check');
                });
            });
        };
        modal.querySelector('#br-c-bg-del').onclick = () => {
            this.chatData.global_bg_data = null; this.chatData.global_bg = null; bgInp.value = ''; this.renderChatMsgs();
            DB.delete('/chat/global_bg_data'); DB.delete('/chat/global_bg');
            Utils.notify('Обои удалены', 'check');
        };

        modal.querySelector('#br-chat-share').onclick=()=>{
   const s={},c={bg:'ui-bg',primary:'ui-p',accent:'ui-a',border:'ui-b-col',bWidth:'ui-b-w',radius:'ui-rad',l1:'ui-l1',l2:'ui-l2',l3:'ui-l3',blur:'ui-blur',font:'ui-font',fontColor:'ui-f-col',secFontColor:'ui-sec-f-col',styleBorder:'ui-s-bord',styleHeader:'ui-s-head',styleDock:'ui-s-dock',styleBtn:'ui-s-btn',styleInp:'ui-s-inp',stylePrf:'ui-s-prf',stylePanel:'ui-s-panel',animStyle:'ui-anim-style'},b={customText:'ui-text-on',customSecText:'ui-sec-text-on',noise:'ui-noise',blurEnabled:'ui-blur-on',rgbMode:'ui-rgb-mode'};
            for(let k in c){const e=document.getElementById(c[k]);if(e)s[k]=e.value}
            for(let k in b){const e=document.getElementById(b[k]);if(e)s[k]=e.checked}
            inF.value+=(inF.value?' ':'')+'[STYLE]'+btoa(encodeURIComponent(JSON.stringify(s)))+'[/STYLE]';inF.focus();
        };

        const updCmds = () => {
            if (this.chatData.rules) { rW.style.display = 'block'; rL.innerHTML = `<b>ПРАВИЛА ЧАТА:</b><br>${this.chatData.rules.replace(/\\n/g, '<br>')}`; } else { rW.style.display = 'none'; rL.style.display = 'none'; }
            const r = (this.chatData.roles || {})[su];
            if (r === 'owner' || r === 'mod') {
                cW.style.display = 'block'; sW.style.display = 'block';
                const cs = 'padding:6px 12px;color:#aaa;border-bottom:1px solid rgba(255,255,255,0.05)';
                let h=`<div style="padding:8px 12px;font-weight:900;color:#00e5ff;background:rgba(0,229,255,0.05)">МОДЕР</div><div style="${cs}">/mute [ID] [Мин] | /unmute [ID]</div><div style="${cs}">/delall [ID]</div><div style="${cs}">/sys [Текст] | /slowmode [Сек]</div><div style="${cs}">/lock | /unlock</div><div style="${cs}">/stats [ID] | /gstats</div>`;
                if(r==='owner')h+=`<div style="padding:8px 12px;border-bottom:1px solid rgba(255,255,255,0.05);border-top:1px solid rgba(255,255,255,0.05);font-weight:900;color:#ff5555;background:rgba(255,50,50,0.05)">АВТОР</div><div style="${cs}">/ban [ID] | /unban [ID]</div><div style="${cs}">/mod [ID] | /unmod [ID]</div><div style="${cs}">/setrules [Текст]</div><div style="${cs}">/global [Текст]</div><div style="${cs}">/killswitch [Версия]</div><div style="${cs}">/sharetpl (Отправить шаблоны)</div><div id="br-cmd-clear-btn" style="padding:8px 12px;color:#ff5555;cursor:pointer;font-weight:bold;transition:0.2s">/clear (Очистить чат)</div>`;
                cL.innerHTML=h;
            } else cW.style.display='none';
        };

        inF.addEventListener('focus',()=>{setTimeout(()=>bx.scrollTop=bx.scrollHeight,300);setTimeout(()=>{if(window.visualViewport&&this.vvResize)this.vvResize()},500)});
        inF.addEventListener('blur',()=>setTimeout(()=>{if(window.visualViewport&&this.vvResize)this.vvResize()},300));

        fI.onchange=async e=>{
            const f=e.target.files[0];if(!f)return;const k=this.state.get().imgbbKey;if(!k)return Utils.notify('Введите API ключ ImgBB','error');
            const oH=sB.innerHTML;sB.innerHTML = UIHelpers.loader(20);sB.style.pointerEvents='none';
            const fd=new FormData();fd.append('image',f);
            try{const r=await fetch(`https://api.imgbb.com/1/upload?key=${k}`,{method:'POST',body:fd}),d=await r.json();if(d.success){inF.value+=(inF.value?' ':'')+`[IMG]${d.data.url}[/IMG]`;inF.focus()}else Utils.notify('Ошибка ImgBB','error')}catch(err){Utils.notify('Ошибка загрузки','error')}finally{sB.innerHTML=oH;sB.style.pointerEvents='auto';fI.value=''}
        };

        this.renderChatMsgs = (isScroll = false) => {
            updCmds();
            const mR = (this.chatData.roles || {})[su];

            let ms = Object.keys(this.chatData.messages || {}).map(k => {
                let m = this.chatData.messages[k];
                m.key = k;
                return m;
            }).sort((a, b) => a.time - b.time);

            ms = ms.filter((m, i, a) => {
                if (m.name === 'SYSTEM') {
                    if (i > 0 && a[i-1].name === 'SYSTEM' && a[i-1].text === m.text && (m.time - a[i-1].time < 10000)) return false;
                }
                return true;
            });

            this.chatTotalMsgs = ms.length;
            if (!this.chatRenderLimit) this.chatRenderLimit = 50;
            ms = ms.slice(-this.chatRenderLimit);

            let lastSender = null;
            const nKeys = ms.map(m => m.key);
            const existingNodes = new Map();

            Array.from(bx.children).forEach(n => {
                const key = n.getAttribute('data-key');
                if (key) {
                    if (!nKeys.includes(key)) n.remove();
                    else existingNodes.set(key, n);
                }
            });

            let cBgUrl = '', h = 220, s = 50, l = 15;
            if (this.chatData.global_bg_data) { cBgUrl = this.chatData.global_bg_data.url || ''; h = this.chatData.global_bg_data.h || 220; s = this.chatData.global_bg_data.s || 50; }
            else { cBgUrl = this.chatData.global_bg || ''; }

            const hsl = (dl, ds = 0, dh = 0) => `hsl(${h + dh}, ${Math.max(0, Math.min(100, s + ds))}%, ${Math.max(0, Math.min(100, l + dl))}%)`;
            const bgMe = `linear-gradient(135deg, ${hsl(5)}, ${hsl(0)})`, bgOth = hsl(-2), brMe = `1px solid ${hsl(10)}`, brOth = `1px solid ${hsl(2)}`, cMain = hsl(45, 20), cSec = hsl(35, 20, 10), cRep = hsl(-8), cRepBr = hsl(35, 20, 10), mBg = hsl(-6), mHdr = hsl(-2), mFtr = hsl(-2), mBrd = hsl(2);

            const mBox = document.getElementById('br-chat-modal')?.querySelector('.br-box');
            if (mBox && mBox.dataset.bgHash !== String(cBgUrl + h)) {
                mBox.style.background = mBg; mBox.style.borderColor = mBrd; mBox.style.boxShadow = `0 25px 60px rgba(0,0,0,0.95),0 0 30px ${cSec}33`;
                const hdr = mBox.querySelector('.br-header'); if (hdr) { hdr.style.background = mHdr; hdr.style.borderBottom = `2px solid ${mBrd}`; }
                const wrp = mBox.querySelector('#br-chat-content-wrap'); if (wrp) wrp.style.background = mBg;
                const ftr = wrp?.querySelector('div:last-child'); if (ftr) { ftr.style.background = mFtr; ftr.style.borderTop = `1px solid ${mBrd}`; }
                const inp = mBox.querySelector('#br-chat-inp'); if (inp) { inp.style.background = mBg; inp.style.borderColor = mBrd; }
                const snd = mBox.querySelector('#br-chat-send'); if (snd) { snd.style.background = `linear-gradient(135deg, ${cMain}, ${cSec})`; snd.style.boxShadow = `0 4px 12px ${cSec}44`; }
                const lList = mBox.querySelector('#br-chat-style-list'); if (lList) { lList.style.background = mHdr; lList.style.borderColor = mBrd; }
                const bgInp = mBox.querySelector('#br-chat-bg-inp'); if (bgInp) { bgInp.style.background = mBg; bgInp.style.borderColor = mBrd; }
                const bLyr = mBox.querySelector('#br-chat-bg-layer'); if (bLyr) bLyr.style.backgroundImage = cBgUrl ? `url('${cBgUrl}')` : 'none';
                mBox.dataset.bgHash = String(cBgUrl + h);
            }

            let isNew = false;
            ms.forEach((m, index) => {
                const isMe = m.name === u;
                const safeName = Utils.escapeHTML(m.name || '');
                const dt = new Date(m.time);
                const hs = dt.getHours().toString().padStart(2, '0');
                const mn = dt.getMinutes().toString().padStart(2, '0');
                const cN = (m.name || '').replace(/[.#$\[\]]/g, '');
                const id = m.uid || (this.chatData.users || {})[cN] || '----';
                const r = (this.chatData.roles || {})[cN];
                const isGrouped = lastSender === m.name && m.name !== 'SYSTEM';
                lastSender = m.name;

                let cb = (this.chatData.custom_badges || {})[cN];
                let lvl = (this.chatData.levels || {})[cN] || 1;
                let cIco = (this.chatData.custom_icons || {})[cN];

                let rS = r === 'owner' ? '<span style="background:linear-gradient(90deg,#ffcc00,#ff5555);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-weight:900;font-size:10px;margin-left:6px">[АВТОР]</span>' : (r === 'mod' ? '<span style="background:linear-gradient(90deg,#00e5ff,#0055ff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-weight:900;font-size:10px;margin-left:6px">[МОДЕР]</span>' : '');
                let idB = `<span class="br-chat-user-tag" data-nick="${cN}" data-id="${id}" style="color:rgba(255,255,255,0.3);font-weight:700;font-size:9px;margin-left:6px;cursor:pointer;transition:0.2s">#${id}</span>`;
                let modBtn = ((mR === 'owner' || mR === 'mod') && m.name !== 'SYSTEM') ? `<span class="br-chat-mod-btn" data-nick="${cN}" data-id="${id}" style="cursor:pointer;color:#888;margin-left:8px;font-size:11px;transition:0.2s" onmouseover="this.style.color='#00e5ff'" onmouseout="this.style.color='#888'" title="Управление">⚙️</span>` : '';
                let acts = `<div class="br-chat-acts" style="position:absolute;top:-22px;right:10px;background:rgba(30,30,35,0.95);border:1px solid rgba(255,255,255,0.15);padding:8px 16px;border-radius:16px;display:flex;gap:20px;font-size:18px;opacity:0;visibility:hidden;transition:0.2s;backdrop-filter:blur(8px);box-shadow:0 4px 10px rgba(0,0,0,0.5)"><span class="br-chat-act" data-type="reply" data-nick="${safeName}" data-id="${id}" data-txt="${Utils.escapeHTML(m.text || '')}" style="cursor:pointer;color:#00e5ff" title="Ответить">↩️</span>`;
                if ((mR === 'owner' || mR === 'mod') && m.name !== 'SYSTEM') acts += `<span class="br-chat-act" data-type="delete" data-key="${m.key}" style="cursor:pointer;color:#ff5555" title="Удалить">🗑️</span>`;
                acts += `</div>`;

                const safeU = u.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                const isPing = !isMe && new RegExp('(@' + safeU + ')', 'i').test(m.text || '');

                let bg = isMe ? bgMe : (isPing ? 'rgba(255,204,0,0.15)' : bgOth), br = isMe ? brMe : (isPing ? '1px solid rgba(255,204,0,0.4)' : brOth), tC = '#e2e8f0', hd = '', nCol = isMe ? cMain : (r === 'owner' ? '#fbbf24' : (r === 'mod' ? cMain : '#cbd5e1'));

                let forumAv = (this.chatData.avatars || {})[cN];
                let avatarHtml = '';
                if (m.name === 'SYSTEM') {
                    let sIco = '<i class="bx bx-layer" style="font-size:18px;"></i>';
                    if (m.text.startsWith('[WELCOME]')) sIco = '<i class="bx bxs-party" style="font-size:18px;"></i>';
                    else if (/забанен|мут на|получил мут|закрыт|больше не модератор|удалены/.test(m.text)) sIco = '<i class="bx bx-error" style="font-size:18px;"></i>';
                    avatarHtml = `<div style="width:30px;height:30px;border-radius:10px;background:linear-gradient(135deg, rgba(255,255,255,0.08), rgba(0,0,0,0.6));color:${cMain};display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:inset 0 1px 1px rgba(255,255,255,0.15), 0 4px 10px rgba(0,0,0,0.5);border:1px solid rgba(255,255,255,0.05);">${sIco}</div>`;
                } else if (cIco) {
                    avatarHtml = `<img src="${Utils.escapeHTML(cIco)}" style="width:30px;height:30px;border-radius:10px;object-fit:cover;border:1px solid ${cMain};cursor:pointer;flex-shrink:0;box-shadow:0 4px 10px rgba(0,0,0,0.3)" class="br-chat-act" data-type="ico-click">`;
                } else if (forumAv && m.name !== '🤖 ИИ') {
                    avatarHtml = `<img src="${Utils.escapeHTML(forumAv)}" style="width:30px;height:30px;border-radius:10px;object-fit:cover;border:1px solid ${cMain};cursor:pointer;flex-shrink:0;box-shadow:0 4px 10px rgba(0,0,0,0.3)" class="br-chat-act" data-type="ico-click">`;
                } else {
                    let initial = m.name !== '🤖 ИИ' ? safeName.charAt(0).toUpperCase() : '🤖';
                    avatarHtml = `<div style="width:30px;height:30px;border-radius:10px;background:linear-gradient(135deg, ${cMain}, ${cSec});color:#000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:14px;cursor:pointer;flex-shrink:0;box-shadow:0 4px 10px rgba(0,0,0,0.3)" class="br-chat-act" data-type="ico-click">${initial}</div>`;
                }

                if (m.name === 'SYSTEM') {
                    let sT = 'SYS', sH = 'СИСТЕМНОЕ СООБЩЕНИЕ';
                    if (m.text.startsWith('[WELCOME]')) { sT = 'WEL'; m.text = m.text.replace('[WELCOME]', ''); }
                    else if (/разбанен|снят|открыт|теперь модератор/.test(m.text)) { sT = 'OK'; }
                    else if (/забанен|мут на|получил мут/.test(m.text)) { sT = 'WARN'; }
                    else if (/закрыт|больше не модератор|удалены/.test(m.text)) { sT = 'BAD'; }

                    if (sT === 'WEL') { bg = 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(0,0,0,0.4))'; br = '1px solid rgba(16,185,129,0.3)'; tC = '#a7f3d0'; sH = '🎉 НОВЫЙ ПОЛЬЗОВАТЕЛЬ'; }
                    else if (sT === 'OK') { bg = 'linear-gradient(135deg, rgba(52,211,153,0.1), rgba(0,0,0,0.4))'; br = '1px solid rgba(52,211,153,0.3)'; tC = '#6ee7b7'; sH = '✅ ДЕЙСТВИЕ'; }
                    else if (sT === 'WARN') { bg = 'linear-gradient(135deg, rgba(245,158,11,0.1), rgba(0,0,0,0.4))'; br = '1px solid rgba(245,158,11,0.3)'; tC = '#fcd34d'; sH = '⚠️ ПРЕДУПРЕЖДЕНИЕ'; }
                    else if (sT === 'BAD') { bg = 'linear-gradient(135deg, rgba(239,68,68,0.15), rgba(0,0,0,0.4))'; br = '1px solid rgba(239,68,68,0.4)'; tC = '#fca5a5'; sH = '🛑 НАКАЗАНИЕ'; }
                    else { bg = 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(0,0,0,0.4))'; br = '1px solid rgba(255,255,255,0.1)'; tC = '#e2e8f0'; sH = '⚡ ИНФОРМАЦИЯ'; }

                    hd = `<span style="color:${tC};font-weight:900;font-size:10px;margin-bottom:6px;display:flex;align-items:center;gap:6px;letter-spacing:0.5px;opacity:0.8;">${sH}</span>`;
                    acts = '';
                } else if (m.name === '🤖 ИИ') {
                    bg = 'rgba(139, 92, 246, 0.15)'; br = '1px solid rgba(139, 92, 246, 0.5)'; tC = '#ddd'; nCol = '#a78bfa';
                    if (!isGrouped) hd = `<span style="color:${nCol};font-weight:800;font-size:12px;letter-spacing:0.3px;margin-bottom:4px;display:flex;align-items:center;flex-wrap:wrap;word-break:break-all;">${safeName}</span>`;
                } else if (!isGrouped) {
                    let ib = this.getBadge(r, cb, lvl).replace('margin-left:4px;', 'margin-left:6px;flex-shrink:0;');
                    hd = `<span style="color:${nCol};font-weight:800;font-size:12px;letter-spacing:0.3px;margin-bottom:4px;display:flex;align-items:center;flex-wrap:wrap;word-break:break-all;"><span class="br-chat-nick-ping" data-nick="${safeName}" style="cursor:pointer;transition:0.2s;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;" onmouseover="this.style.color='#fff'" onmouseout="this.style.color=''" title="Упомянуть">${safeName}</span>${ib}${rS}${idB}${modBtn}</span>`;
                }

                let fT = m.text || '';
                if (m.name !== 'SYSTEM') { fT = Utils.escapeHTML(fT); }
                if (m.name === '🤖 ИИ' || m.name === '🤖 Gemini AI') { fT = fT.replace(/&lt;b&gt;/g, '<b>').replace(/&lt;\/b&gt;/g, '</b>').replace(/&lt;br&gt;/g, '<br>'); }

                fT = fT.replace(/\[IMG\](https?:\/\/[^"'\s<>]+)\[\/IMG\]/gi, (m, p1) => `%%IMG_${p1}%%`)
                       .replace(/(https?:\/\/[^\s<]+)/gi, '<a href="$1" target="_blank" style="color:inherit;text-decoration:underline;">$1</a>')
                       .replace(/%%IMG_(https?:\/\/[^"'\s<>]+)%%/gi, (m, p1) => `<br><img src="${p1}" style="max-width:100%;max-height:350px;border-radius:8px;margin-top:6px;cursor:pointer;border:1px solid ${mBrd}" onclick="window.open(this.src, '_blank')">`)
                       .replace(/^\[Ответ (.*?)\s*\Vert{}\s*(.*?)\]:\s*/gi, `<div style="background:linear-gradient(90deg, ${cRep}, rgba(0,0,0,0.1));padding:10px 14px;border-left:4px solid ${cMain};border-radius:0 12px 12px 0;margin-bottom:10px;font-size:11.5px;color:#cbd5e1;font-weight:600;line-height:1.5;box-shadow:inset 0 1px 0 rgba(255,255,255,0.05), 0 2px 5px rgba(0,0,0,0.2);"><div style="display:flex;align-items:center;gap:6px;color:${cMain};margin-bottom:4px;"><i class="bx bx-reply" style="font-size:14px;"></i><span style="color:#f8fafc">$1</span></div><span style="font-size:10.5px;color:#94a3b8;font-style:italic;">$2</span></div>`)
                       .replace(/^\[Ответ (.*?)\]:\s*/gi, `<div style="background:linear-gradient(90deg, ${cRep}, rgba(0,0,0,0.1));padding:8px 14px;border-left:4px solid ${cMain};border-radius:0 12px 12px 0;margin-bottom:10px;font-size:11.5px;color:#cbd5e1;font-weight:600;box-shadow:inset 0 1px 0 rgba(255,255,255,0.05), 0 2px 5px rgba(0,0,0,0.2);"><div style="display:flex;align-items:center;gap:6px;color:${cMain};"><i class="bx bx-reply" style="font-size:14px;"></i><span style="color:#f8fafc">$1</span></div></div>`)
                       .replace(new RegExp('(@' + safeU + ')', 'gi'), '<b style="color:#fbbf24;background:#452803;padding:1px 6px;border-radius:4px;border:1px solid #78350f;">$1</b>')
                       .replace(/\[STYLE\](.*?)\[\/STYLE\]/gi, `<br><div style="display:flex;margin-top:8px"><button class="br-chat-act-style" data-s="$1" style="height:30px;font-size:10px;padding:0 12px;background:linear-gradient(135deg, ${cMain}, ${cSec});color:#000;font-weight:bold;border:none;border-radius:8px;cursor:pointer;">🎨 Примерить</button></div>`)
                       .replace(/\[TPL_BULK\](.*?)\[\/TPL_BULK\]/gi, (match, b64) => { return `<br><div style="margin-top:8px;background:linear-gradient(135deg,rgba(0,229,255,0.1),rgba(0,0,0,0.4));border:1px solid rgba(0,229,255,0.3);border-radius:12px;padding:12px;display:flex;align-items:center;gap:12px;box-shadow:0 4px 10px rgba(0,0,0,0.3);"><div style="width:36px;height:36px;background:rgba(0,229,255,0.15);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;color:#00e5ff;flex-shrink:0;">📚</div><div style="flex:1;min-width:0;"><div style="font-size:9px;color:#00e5ff;font-weight:900;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:2px;">ПАК ШАБЛОНОВ АВТОРА</div><div style="font-size:12px;color:#fff;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">От: ${Utils.escapeHTML(m.name)}</div></div><button class="br-chat-act-tpl-bulk" data-t="${b64}" style="height:32px;padding:0 12px;background:#00e5ff;color:#000;border:none;border-radius:8px;font-size:10px;font-weight:900;cursor:pointer;flex-shrink:0;box-shadow:0 2px 8px rgba(0,229,255,0.4);transition:0.2s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">Скачать</button></div>`; });

                const msgContent = `<div style="display:flex;flex-direction:column;max-width:calc(100% - 36px);min-width:0;"><div style="padding:0 4px;text-align:${isMe ? 'right' : 'left'}">${hd}</div><div class="br-msg-bubble" style="background:${bg};border:${br};padding:10px 14px 18px 14px;border-radius:12px;font-size:13px;color:${tC};word-break:break-word;overflow-wrap:anywhere;line-height:1.4;position:relative;">${fT}<span style="position:absolute;bottom:5px;right:10px;font-size:9px;color:#64748b;font-weight:600">${hs}:${mn}</span>${acts}</div></div>`;
                const htm = isMe ? `<div style="display:flex;gap:8px;justify-content:flex-end;width:100%;">${msgContent}${!isGrouped ? avatarHtml : '<div style="width:28px;flex-shrink:0;"></div>'}</div>` : `<div style="display:flex;gap:8px;justify-content:flex-start;width:100%;">${!isGrouped ? avatarHtml : '<div style="width:28px;flex-shrink:0;"></div>'}${msgContent}</div>`;

                let e = existingNodes.get(m.key);
                if (!e) {
                    e = document.createElement('div');
                    e.setAttribute('data-key', m.key);
                    e.setAttribute('data-h', String(htm.length));
                    e.style.cssText = `display:flex;width:100%;animation:br-unfold 0.3s ease;margin-top:${isGrouped ? '-8px' : '0'}`;
                    e.innerHTML = htm;

                    if (index >= bx.children.length) bx.appendChild(e);
                    else bx.insertBefore(e, bx.children[index]);
                    isNew = true;
                } else {
                    if (bx.children[index] !== e) bx.insertBefore(e, bx.children[index]);
                    if (e.getAttribute('data-h') !== String(htm.length)) { e.innerHTML = htm; e.setAttribute('data-h', String(htm.length)); }
                }
            });

            if (isNew && !isScroll) {
                if (bx.scrollHeight - bx.scrollTop - bx.clientHeight < 300) {
                    bx.scrollTo({ top: bx.scrollHeight, behavior: 'smooth' });
                }
            }
        };
        this.renderChatMsgs();
        setTimeout(() => bx.scrollTop = bx.scrollHeight, 350);

        const sendMessage=()=>{
            const v=inF.value.trim();if(!v)return;
            const sBOld = sB.innerHTML;
            sB.innerHTML = '⏳'; sB.style.pointerEvents = 'none'; inF.readOnly = true;

            const unlockUI = (clear) => { sB.innerHTML = sBOld; sB.style.pointerEvents = 'auto'; inF.readOnly = false; if(clear) inF.value=''; inF.focus(); };
            const throwErr = (msg) => { Utils.notify(msg, 'error'); unlockUI(false); };
            const sendSys = t => DB.post('/chat/messages', {name:'SYSTEM',text:t,time:Date.now()}).finally(() => unlockUI(true));

            const r=(this.chatData.roles||{})[su];
            const p=v.split(' '),cmd=p[0],tId=p[1];
            let tNick='';if(tId){for(let n in(this.chatData.users||{})){if(this.chatData.users[n]==tId){tNick=n;break}}}

            if (cmd === '/migrate' && su === 'Maras_Kalashnikov') {
                alert('Начинаем пересортировку базы. Не закрывайте страницу!');
                fetch(`${dbUrl}/chat.json?t=${Date.now()}`).then(r => r.json()).then(data => {
                    let uObj = data.users || {}, rDates = data.regDates || {};
                    let nicks = Object.keys(uObj).filter(n => n !== su);
                    nicks.sort((a, b) => (rDates[a] || Infinity) - (rDates[b] || Infinity));
                    let newU = {}; newU[su] = 1000; let cId = 1001; nicks.forEach(n => { newU[n] = cId++; });
                    localStorage.setItem('br_chat_id', '1000'); localStorage.removeItem('br_chat_meta_cache');
                    return Promise.all([ DB.put('/chat/users', newU), DB.put(`/chat/roles/${su}`, 'owner') ]);
                }).then(() => { alert('УСПЕШНО! База обновлена.'); location.reload(); }).catch(err => { alert('Ошибка: ' + err); location.reload(); });
                return;
            }

            if(cmd==='/ai') {
                const prompt = v.substring(4).trim(); if(!prompt) return throwErr('Введите запрос');
                const el=document.createElement('div');el.style.cssText=`display:flex;flex-direction:column;align-self:flex-start;max-width:90%;margin-top:10px;animation:br-unfold 0.3s ease`;
                el.innerHTML=`<div class="br-msg-bubble" style="background:rgba(0,229,255,0.1);border:1px dashed #00e5ff;padding:12px 16px;border-radius:14px;font-size:12px;color:#00e5ff;">🤖 Нейросеть думает...</div>`;
                bx.appendChild(el);bx.scrollTop=bx.scrollHeight;

                const isImg = /нарисуй|сгенерируй|создай картинку|фото/i.test(prompt);
                if (isImg) {
                    let cleanPrompt = prompt.replace(/нарисуй|сгенерируй|создай картинку|фото/ig, '').trim() || 'эпичный киберпанк пейзаж';
                    const seed = Math.floor(Math.random() * 1000000);
                    const imgUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(cleanPrompt)}?width=1024&height=1024&nologo=true&seed=${seed}`;
                    el.remove(); DB.post('/chat/messages', { name: '🤖 ИИ', text: `💬 <b>Запрос:</b> ${prompt}<br><br>[IMG]${imgUrl}[/IMG]`, time: Date.now() }).finally(() => unlockUI(true));
                    return;
                }

                GM_xmlhttpRequest({
                    method: "POST", url: "https://text.pollinations.ai/", headers: { "Content-Type": "application/json" },
                    data: JSON.stringify({ messages: [{ role: "system", content: "Ты полезный и краткий ассистент." }, { role: "user", content: prompt }] }),
                    onload: (res) => { el.remove(); if (res.status === 200) { let txt = res.responseText.replace(/\n/g, "<br>"); DB.post('/chat/messages', { name: '🤖 ИИ', text: `💬 <b>Запрос:</b> ${prompt}<br><br>${txt}`, time: Date.now() }).finally(() => unlockUI(true)); } else throwErr('Ошибка генерации ответа'); },
                    onerror: () => { el.remove(); throwErr('Ошибка сети'); }
                }); return;
            }

            if(cmd==='/stats') {
                const targetNick = tId ? tNick : su, targetId = tId ? tId : ((this.chatData.users||{})[su] || '???');
                if(tId && r !== 'owner' && r !== 'mod') return throwErr('Только для модераторов');
                if(targetNick) {
                    const uR = (this.chatData.roles || {})[targetNick], uM = (this.chatData.mutes || {})[targetNick], reg = (this.chatData.regDates || {})[targetNick], uLv = (this.chatData.levels || {})[targetNick] || 1;
                    const mStr = uM && uM > Date.now() ? `Да (до ${new Date(uM).toLocaleTimeString()})` : 'Нет', rStr = reg ? new Date(reg).toLocaleDateString('ru-RU') : 'Неизвестно';
                    const msgCount = Object.values(this.chatData.messages || {}).filter(m => m.name.replace(/[.#$\[\]]/g, '') === targetNick).length;
                    const roleName = uR === 'owner' ? 'Автор' : (uR === 'mod' ? 'Модератор' : `Пользователь (${uLv} ур.)`);
                    const el=document.createElement('div');el.style.cssText=`display:flex;flex-direction:column;align-self:center;max-width:90%;margin-top:10px;animation:br-unfold 0.3s ease`;el.innerHTML=`<div class="br-msg-bubble" style="background:rgba(0,229,255,0.05);border:1px solid rgba(0,229,255,0.2);padding:12px 16px;border-radius:14px;font-size:12px;color:#ddd;line-height:1.6"><b>${targetNick === su ? 'Ваша статистика:' : `Статистика #${targetId}:`}</b><br><br>👤 Ник: <b style="color:#fff">${targetNick}</b><br>🔰 Роль: <b style="color:#00e5ff">${roleName}</b><br>💬 СМС в базе: <b style="color:#4ade80">${msgCount}</b><br>🔇 Мут: <b style="color:${mStr==='Нет'?'#aaa':'#ff5555'}">${mStr}</b><br>📅 Регистрация: <b style="color:#aaa">${rStr}</b></div>`;bx.appendChild(el);bx.scrollTop=bx.scrollHeight;
                } else throwErr('ID не найден');
                unlockUI(true); return;
            }

            if(cmd==='/gstats' && (r === 'owner' || r === 'mod')) {
                let active = 0; const nw = Date.now(); Object.values(this.chatData.last_seen || {}).forEach(t => { if (nw - t < 259200000) active++; });
                const totUsers = Object.keys(this.chatData.users || {}).length;
                const inactive = totUsers - active;
                const el=document.createElement('div');el.style.cssText=`display:flex;flex-direction:column;align-self:center;max-width:90%;margin-top:10px;animation:br-unfold 0.3s ease`;el.innerHTML=`<div class="br-msg-bubble" style="background:rgba(255,204,0,0.05);border:1px solid rgba(255,204,0,0.3);padding:12px 16px;border-radius:14px;font-size:12px;color:#ddd;line-height:1.6"><b>🌍 Статистика сервера:</b><br><br>👥 Всего установок: <b style="color:#fff">${totUsers}</b><br>🔥 Активных (3 дн): <b style="color:#4ade80">${active}</b><br>💤 Неактивных: <b style="color:#888">${inactive}</b><br>💬 Сообщений в базе: <b style="color:#00e5ff">${Object.keys(this.chatData.messages || {}).length}</b><br>🛡 Модераторов: <b style="color:#fbbf24">${Object.values(this.chatData.roles || {}).filter(x => x === 'mod').length}</b><br>🔨 В бане: <b style="color:#ff5555">${Object.keys(this.chatData.bans || {}).length}</b><br>🔒 Блок чата: <b style="color:#aaa">${this.chatData.locked ? 'Вкл' : 'Выкл'}</b><br>⏳ Слоумод: <b style="color:#aaa">${this.chatData.slowmode ? this.chatData.slowmode + ' сек' : 'Выкл'}</b></div>`;bx.appendChild(el);bx.scrollTop=bx.scrollHeight;
                unlockUI(true); return;
            }

            if(cmd === '/clearcache') {
                localStorage.removeItem('br_chat_meta_cache');
                Utils.notify('Кэш баз данных сброшен! Перезагрузка...', 'check');
                setTimeout(() => location.reload(), 1000);
                return;
            }

            if(r==='owner'||r==='mod'){
                if(r==='owner'&&cmd==='/setrules'){const n=v.substring(9).trim(); if(n) DB.put('/chat/rules', n); else DB.delete('/chat/rules'); return sendSys(n?'Правила чата обновлены.':'Правила чата удалены.')}
                if(r==='owner'&&cmd==='/global'){const t=v.substring(7).trim(); if(t) DB.put('/chat/global_msg', t); else DB.delete('/chat/global_msg'); return sendSys('Глобальное сообщение '+(t?'обновлено.':'удалено.'))}
                if(r==='owner'&&cmd==='/killswitch'){const t=v.substring(11).trim(); if(t) DB.put('/chat/min_version', t); else DB.delete('/chat/min_version'); return sendSys('Kill-switch '+(t?'установлен на '+t:'отключен.'))}
                if(r==='owner'&&cmd==='/sharetpl'){const tpls=localStorage.getItem('br_custom_tpl')||'[]';if(tpls==='[]')return throwErr('У вас нет своих шаблонов');const enc=btoa(encodeURIComponent(tpls));DB.post('/chat/messages', {name:u,uid:Utils.getUid(),text:`[TPL_BULK]${enc}[/TPL_BULK]`,time:Date.now()}).then(()=>unlockUI(true)).catch(()=>throwErr('Ошибка отправки'));return;}
                if(r==='owner'&&cmd==='/clear'){if(confirm('Очистить весь чат?')){DB.delete('/chat/messages').then(()=>sendSys('Чат был очищен администратором.'));}else{unlockUI(false);} return;}
                if(cmd==='/sys') return sendSys(v.substring(4).trim() || '...');
                if(cmd==='/lock') { DB.put('/chat/locked', true); return sendSys('Чат закрыт администратором.'); }
                if(cmd==='/unlock') { DB.delete('/chat/locked'); return sendSys('Чат открыт.'); }
                if(cmd==='/slowmode') { const sec = parseInt(tId); if(!isNaN(sec) && sec > 0) { DB.put('/chat/slowmode', sec); sendSys(`Слоумод: ${sec} сек.`); } else { DB.delete('/chat/slowmode'); sendSys(`Слоумод отключен.`); } return; }

                if(tNick) {
                    if ((this.chatData.roles || {})[tNick] === 'owner' && ['/mute', '/ban', '/delall', '/unmod'].includes(cmd)) return throwErr('Нельзя применять к автору');

                    if (cmd === '/mute' && p[2]) { this.performChatAction('mute', tNick, tId, p[2]); unlockUI(true); return; }
                    if (cmd === '/unmute') { this.performChatAction('unmute', tNick, tId); unlockUI(true); return; }
                    if (cmd === '/delall') { this.performChatAction('delall', tNick, tId); unlockUI(true); return; }

                    if (r === 'owner') {
                        if (cmd === '/ban') { this.performChatAction('ban', tNick, tId); unlockUI(true); return; }
                        if (cmd === '/unban') { this.performChatAction('unban', tNick, tId); unlockUI(true); return; }
                        if (cmd === '/mod') { this.performChatAction('mod', tNick, tId); unlockUI(true); return; }
                        if (cmd === '/unmod') { this.performChatAction('unmod', tNick, tId); unlockUI(true); return; }
                    }
                } else if (tId && ['/mute', '/unmute', '/delall', '/ban', '/unban', '/mod', '/unmod'].includes(cmd)) {
                    return throwErr('ID не найден');
                }
            }

            if (v.startsWith('/')) return throwErr('Неизвестная команда или нет прав');

            if (r !== 'owner' && r !== 'mod') {
                if (this.chatData.locked) return throwErr('Чат закрыт');
                const sm = parseInt(this.chatData.slowmode) || 0;
                if (sm > 0 && this.lastChatMsgTime && (Date.now() - this.lastChatMsgTime) < sm * 1000) return throwErr(`Слоумод: ${Math.ceil((sm * 1000 - (Date.now() - this.lastChatMsgTime))/1000)} сек.`);
            }
            const mT = (this.chatData.mutes || {})[su];
            if (mT && mT > Date.now()) return throwErr(`Мут: ${Math.ceil((mT - Date.now()) / 60000)} мин.`);

            DB.post('/chat/messages', { name: u, uid: Utils.getUid(), text: v, time: Date.now() })
            .then(() => {
                this.lastChatMsgTime = Date.now();
                this.cleanupMessages();
                unlockUI(true);
                setTimeout(() => bx.scrollTo({ top: bx.scrollHeight, behavior: 'smooth' }), 100);
            })
            .catch(() => throwErr('Ошибка отправки. Проверьте сеть'));
        };
        sB.onclick = sendMessage; inF.onkeypress = e => { if (e.key === 'Enter') sendMessage(); };
    }

  openSigModal(userUrl) {
            let sigs = [];
            try { sigs = JSON.parse(this.state.get().signatures || '[]'); } catch(e){}
            const uName = Utils.getUser();
            const syncState=()=>{const sT=JSON.stringify(sigs);this.state.save('signatures',sT);if(this.renderListEdit)this.renderListEdit('sigs');const su=uName.replace(/[.#$\[\]]/g,'');if(su!=='Guest'){const n=Date.now();GM_setValue('br_last_local_update',n);DB.patch(`/cloud_sync/${su}`, {signatures:sT,lastUpdate:n}).catch(()=>{});}};

            if(sigs.length === 0 && !localStorage.getItem('br_sigs_init')) {
                sigs.push({name: 'С уважением', text: `С уважением, ${uName}`, pos: 'CENTER', size: '4', font: 'Georgia'});
                sigs.push({name: 'by Ник', text: `by ${uName}`, pos: 'RIGHT', size: '3', autoBy: false});
                localStorage.setItem('br_sigs_init', '1');
                syncState();
            }

            let editIdx = -1;
            const renderList = () => {
                const escapeHTML = Utils.escapeHTML;
                let html = '<div id="br-sig-list" style="display:flex;flex-direction:column;gap:8px;max-height:220px;overflow-y:auto;padding-right:5px;margin-bottom:15px;scrollbar-width:thin;">';
                if(sigs.length === 0) html += '<div style="color:#888;font-size:12px;text-align:center;padding:10px;">Нет сохраненных росписей. Добавьте первую ниже!</div>';
                sigs.forEach((s, i) => { html += `<div style="display:flex;gap:6px;"><button class="br-sig-item sig-item-btn" data-idx="${i}">${escapeHTML(s.name)}</button><button class="br-btn-icon-yellow sig-edit-btn" data-idx="${i}">✎</button><button class="br-btn-icon-red sig-del-btn" style="width:36px;height:36px;" data-idx="${i}">✕</button></div>`; });
                return html + '</div>';
            };

            const go = (arr) => arr.map(x => `<option value="${x[0]}">${x[1]}</option>`).join('');

            const addForm = `
            <div class="br-ord-wrap">
                <div id="br-sig-toggle-btn" class="br-ord-head">
                    <span id="br-sig-toggle-txt">+ ДОБАВИТЬ РОСПИСЬ</span>
                    <span id="br-sig-toggle-icon" style="transition:0.3s;font-size:10px;">▼</span>
                </div>
                <div id="br-sig-form-wrap" style="display:flex;flex-direction:column;gap:10px;padding:0 15px;max-height:0;opacity:0;border-top:0 solid rgba(255,255,255,0.05);background:rgba(0,0,0,0.1);transition:max-height 0.4s cubic-bezier(0.2,0.8,0.2,1), opacity 0.3s ease, padding 0.4s ease, border-width 0.4s ease;">
                    <input id="br-sig-n" class="br-input br-sig-inp" placeholder="Название (напр. Приветствие)">
                    <textarea id="br-sig-t" class="br-input br-sig-area" placeholder="Текст росписи. Ссылки на фото вставятся как картинки."></textarea>
                    <div style="display:flex;gap:6px;">
                        <select id="br-sig-font" class="br-select" style="flex:1;height:30px;font-size:10px;padding:0 8px;">
                            <option value="">Шрифт: Стандарт</option>
                            ${go([['Arial','Arial'],['Georgia','Georgia'],['Courier New','Courier'],['Times New Roman','Times'],['Trebuchet MS','Trebuchet'],['Verdana','Verdana']])}
                        </select>
                        <select id="br-sig-size" class="br-select" style="width:70px;height:30px;font-size:10px;padding:0 8px;">
                            <option value="">Размер</option>
                            ${go([['3','3'],['4','4'],['5','5'],['6','6'],['7','7']])}
                        </select>
                        <select id="br-sig-pos" class="br-select" style="width:80px;height:30px;font-size:10px;padding:0 8px;">
                            <option value="">Позиция</option>
                            ${go([['LEFT','Слева'],['CENTER','Центр'],['RIGHT','Справа']])}
                        </select>
                    </div>
                    <div style="display:flex;flex-direction:column;background:rgba(255,255,255,0.02);padding:10px;border-radius:8px;border:1px solid rgba(255,255,255,0.02);">
                        <label style="font-size:11px;color:#ddd;display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="br-sig-grad" style="cursor:pointer;accent-color:var(--br-primary);"> Градиент текста</label>
                        <div id="br-sig-grad-opts" style="display:flex;align-items:center;justify-content:space-between;max-height:0;opacity:0;overflow:hidden;transition:all 0.3s ease;margin-top:0;">
                            <div id="br-sig-colors" style="display:flex;gap:6px;align-items:center;transition:0.3s ease;">
                                <input type="color" id="br-sig-c1" value="#00e5ff" style="width:24px;height:24px;border:none;border-radius:4px;cursor:pointer;padding:0;background:transparent;">
                                <input type="color" id="br-sig-c2" value="#ff00ff" style="width:24px;height:24px;border:none;border-radius:4px;cursor:pointer;padding:0;background:transparent;">
                            </div>
                            <label style="font-size:10px;color:#aaa;display:flex;align-items:center;gap:4px;cursor:pointer;"><input type="checkbox" id="br-sig-rand" style="cursor:pointer;accent-color:var(--br-primary);"> Кислотный рандом</label>
                        </div>
                    </div>
                    <label style="font-size:11px;color:#aaa;display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="br-sig-auto-by" style="cursor:pointer;accent-color:var(--br-primary);"> Автоматически добавлять "by ${uName}"</label>
                    <button id="br-sig-add" class="br-btn-save" style="height:36px;font-size:11px;font-weight:800;text-transform:uppercase;margin-top:4px;">СОХРАНИТЬ РОСПИСЬ</button>
                </div>
            </div>`;

            const h = UIHelpers.hModalHead('Меню росписей');
            const { close, modal } = this.buildModal('br-sig-modal', '360px', '', h, `<div class="br-content" id="br-sig-c-wrap" style="padding:16px 20px;">${renderList()}${addForm}</div>`);

            const bindEvents = () => {
                const tb = modal.querySelector('#br-sig-toggle-btn');
                const tw = modal.querySelector('#br-sig-form-wrap');
                const ti = modal.querySelector('#br-sig-toggle-icon');
                const tx = modal.querySelector('#br-sig-toggle-txt');
                const gCb = modal.querySelector('#br-sig-grad');
                const rCb = modal.querySelector('#br-sig-rand');
                const gOpt = modal.querySelector('#br-sig-grad-opts');
                const gCol = modal.querySelector('#br-sig-colors');

                gCb.onchange = () => {
                    if(gCb.checked) {
                        gOpt.style.maxHeight = '40px';
                        gOpt.style.opacity = '1';
                        gOpt.style.marginTop = '8px';
                    } else {
                        gOpt.style.maxHeight = '0px';
                        gOpt.style.opacity = '0';
                        gOpt.style.marginTop = '0px';
                    }
                };

                rCb.onchange = () => {
                    if(rCb.checked) {
                        gCol.style.opacity = '0.3';
                        gCol.style.pointerEvents = 'none';
                        gCol.style.transform = 'scale(0.95)';
                    } else {
                        gCol.style.opacity = '1';
                        gCol.style.pointerEvents = 'auto';
                        gCol.style.transform = 'scale(1)';
                    }
                };

                if (tb && tw && ti) {
                    tb.onclick = () => {
                        if(editIdx > -1) {
                            editIdx = -1;
                            modal.querySelector('#br-sig-n').value = '';
                            modal.querySelector('#br-sig-t').value = '';
                            modal.querySelector('#br-sig-add').innerHTML = 'СОХРАНИТЬ РОСПИСЬ';
                            modal.querySelector('#br-sig-add').style.background = 'var(--br-primary)';
                            modal.querySelector('#br-sig-add').style.color = '#fff';
                            tx.innerHTML = '+ ДОБАВИТЬ РОСПИСЬ';
                            tb.style.color = 'var(--br-primary)';
                            tw.style.maxHeight = '0px';
                            tw.style.opacity = '0';
                            tw.style.padding = '0 15px';
                            tw.style.borderTopWidth = '0px';
                            ti.style.transform = 'rotate(0deg)';
                            return;
                        }
                        const isHid = tw.style.maxHeight === '0px' || !tw.style.maxHeight;
                        if(isHid) {
                            tw.style.maxHeight = '500px';
                            tw.style.opacity = '1';
                            tw.style.padding = '15px';
                            tw.style.borderTopWidth = '1px';
                            ti.style.transform = 'rotate(180deg)';
                        } else {
                            tw.style.maxHeight = '0px';
                            tw.style.opacity = '0';
                            tw.style.padding = '0 15px';
                            tw.style.borderTopWidth = '0px';
                            ti.style.transform = 'rotate(0deg)';
                        }
                    };
                }

                const sigListEl = modal.querySelector('#br-sig-list');
                if (sigListEl) {
                    sigListEl.onclick = (e) => {
                        const btn = e.target.closest('button');
                        if (!btn) return;

                        const idx = parseInt(btn.getAttribute('data-idx'));
                        if (isNaN(idx)) return;

                        if (btn.classList.contains('sig-item-btn')) {
                            let s = sigs[idx];
                            let finalText = s.rawText || s.text || '';
                            let parts = finalText.split(/(https?:\/\/[^\s]+)/g);
                            let out = "";
                            let isRand = !!s.rand;
                            let c1 = s.c1 || "#00e5ff";
                            let c2 = s.c2 || "#ff00ff";

                            let randAcidHex = () => {
                                let h = Math.floor(Math.random() * 360);
                                let sat = 80 + Math.floor(Math.random() * 21);
                                let l = 55 + Math.floor(Math.random() * 16);
                                l /= 100; let a = sat * Math.min(l, 1 - l) / 100;
                                let f = n => {
                                    let k = (n + h / 30) % 12;
                                    let color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
                                    return Math.round(255 * color).toString(16).padStart(2, '0');
                                };
                                return `#${f(0)}${f(8)}${f(4)}`;
                            };

                            if(s.grad && isRand) { c1 = randAcidHex(); c2 = randAcidHex(); }

                            let hexToRgb = (hVal) => {
                                let r=0,g=0,bl=0;
                                if(hVal.length===4){r=parseInt(hVal[1]+hVal[1],16);g=parseInt(hVal[2]+hVal[2],16);bl=parseInt(hVal[3]+hVal[3],16);}
                                else if(hVal.length===7){r=parseInt(hVal[1]+hVal[2],16);g=parseInt(hVal[3]+hVal[4],16);bl=parseInt(hVal[5]+hVal[6],16);}
                                return [r,g,bl];
                            };
                            let rgb1 = hexToRgb(c1), rgb2 = hexToRgb(c2);

                            parts.forEach(part => {
                                if(part.startsWith("http")) {
                                    if(part.match(/\.(jpeg|jpg|gif|png|webp)/i)) out += `[IMG]${part}[/IMG]`;
                                    else out += part;
                                } else {
                                    if(s.grad) {
                                        let chunks = Math.min(part.length, 12);
                                        if(chunks <= 1) { out += part; return; }
                                        let chunkSize = Math.ceil(part.length / chunks);
                                        for(let i=0; i<chunks; i++) {
                                            let ch = part.substring(i*chunkSize, (i+1)*chunkSize);
                                            if(!ch) continue;
                                            let p = i / (chunks - 1);
                                            let r = Math.round(rgb1[0] + (rgb2[0] - rgb1[0]) * p);
                                            let g = Math.round(rgb1[1] + (rgb2[1] - rgb1[1]) * p);
                                            let bl = Math.round(rgb1[2] + (rgb2[2] - rgb1[2]) * p);
                                            let hex = "#"+(1<<24|(r<<16)|(g<<8)|bl).toString(16).slice(1);
                                            out += `[COLOR=${hex}]${ch}[/COLOR]`;
                                        }
                                    } else {
                                        out += part;
                                    }
                                }
                            });

                            if(s.font) out = `[FONT=${s.font}]${out}[/FONT]`;
                            if(s.size) out = `[SIZE=${s.size}]${out}[/SIZE]`;
                            if(s.pos) out = `[${s.pos}]${out}[/${s.pos}]`;
                            if(s.autoBy) out += `\n[RIGHT][I][SIZE=3]by ${Utils.getUser()}[/SIZE][/I][/RIGHT]`;

                            this.postSignature(userUrl, out, btn, close);
                        } else if (btn.classList.contains('sig-edit-btn')) {
                            editIdx = idx;
                            let s = sigs[editIdx];
                            modal.querySelector('#br-sig-n').value = s.name || '';
                            modal.querySelector('#br-sig-t').value = s.rawText || s.text || '';
                            modal.querySelector('#br-sig-font').value = s.font || '';
                            modal.querySelector('#br-sig-size').value = s.size || '';
                            modal.querySelector('#br-sig-pos').value = s.pos || '';

                            gCb.checked = !!s.grad;
                            modal.querySelector('#br-sig-c1').value = s.c1 || '#00e5ff';
                            modal.querySelector('#br-sig-c2').value = s.c2 || '#ff00ff';
                            rCb.checked = !!s.rand;
                            modal.querySelector('#br-sig-auto-by').checked = !!s.autoBy;

                            gCb.dispatchEvent(new Event('change'));
                            rCb.dispatchEvent(new Event('change'));

                            const ab = modal.querySelector('#br-sig-add');
                            ab.innerHTML = '✎ Обновить'; ab.style.background = '#ffcc00'; ab.style.color = '#000';

                            if(tw) {
                                tw.style.maxHeight = '500px';
                                tw.style.opacity = '1';
                                tw.style.padding = '15px';
                                tw.style.borderTopWidth = '1px';
                                ti.style.transform = 'rotate(180deg)';
                                tx.innerHTML = 'РЕДАКТИРОВАНИЕ: ' + (s.name || '');
                                tb.style.color = '#ffcc00';
                            }
                            modal.querySelector('#br-sig-n').focus();
                        } else if (btn.classList.contains('sig-del-btn')) {
                            sigs.splice(idx, 1);
                            syncState();
                            modal.querySelector('#br-sig-list').outerHTML = renderList();
                            if(editIdx === idx) {
                                editIdx = -1;
                                modal.querySelector('#br-sig-n').value = '';
                                modal.querySelector('#br-sig-t').value = '';
                                const ab = modal.querySelector('#br-sig-add');
                                ab.innerHTML = 'СОХРАНИТЬ РОСПИСЬ'; ab.style.background = 'var(--br-primary)'; ab.style.color = '#fff';
                                if(tx) {
                                    tx.innerHTML = '+ ДОБАВИТЬ РОСПИСЬ';
                                    tb.style.color = 'var(--br-primary)';
                                }
                            }
                            bindEvents();
                        }
                    };
                }
            };

            bindEvents();
            modal.querySelector('#br-sig-add').onclick = () => {
                const inN = modal.querySelector('#br-sig-n'), inT = modal.querySelector('#br-sig-t');
                const n = inN.value.trim(); let t = inT.value.trim();
                if(!n || !t) return Utils.notify('Заполните оба поля', 'error');

                let newSig = {
                    name: n,
                    rawText: t,
                    text: t,
                    font: modal.querySelector('#br-sig-font').value,
                    size: modal.querySelector('#br-sig-size').value,
                    pos: modal.querySelector('#br-sig-pos').value,
                    grad: modal.querySelector('#br-sig-grad').checked,
                    c1: modal.querySelector('#br-sig-c1').value,
                    c2: modal.querySelector('#br-sig-c2').value,
                    rand: modal.querySelector('#br-sig-rand').checked,
                    autoBy: modal.querySelector('#br-sig-auto-by').checked
                };

                const ab = modal.querySelector('#br-sig-add');
                const tw = modal.querySelector('#br-sig-form-wrap');
                const ti = modal.querySelector('#br-sig-toggle-icon');
                const tx = modal.querySelector('#br-sig-toggle-txt');
                const tb = modal.querySelector('#br-sig-toggle-btn');
                const gCb = modal.querySelector('#br-sig-grad');
                const rCb = modal.querySelector('#br-sig-rand');

                if(editIdx > -1) {
                    sigs[editIdx] = newSig;
                    editIdx = -1;
                } else {
                    sigs.push(newSig);
                }

                syncState();
                inN.value = ''; inT.value = '';
                modal.querySelector('#br-sig-font').value = '';
                modal.querySelector('#br-sig-size').value = '';
                modal.querySelector('#br-sig-pos').value = '';
                gCb.checked = false;
                rCb.checked = false;
                modal.querySelector('#br-sig-auto-by').checked = false;

                gCb.dispatchEvent(new Event('change'));
                rCb.dispatchEvent(new Event('change'));

                ab.innerHTML = 'СОХРАНИТЬ РОСПИСЬ'; ab.style.background = 'var(--br-primary)'; ab.style.color = '#fff';
                if(tw) {
                    tw.style.maxHeight = '0px';
                    tw.style.opacity = '0';
                    tw.style.padding = '0 15px';
                    tw.style.borderTopWidth = '0px';
                    ti.style.transform = 'rotate(0deg)';
                    tx.innerHTML = '+ ДОБАВИТЬ РОСПИСЬ';
                    tb.style.color = 'var(--br-primary)';
                }

                modal.querySelector('#br-sig-list').outerHTML = renderList();
                bindEvents();
            };
        }

        postSignature(url, text, btn, closeCb) {
            Utils.notify('Публикация росписи...', 'wait', 2000);
            const orig = btn.innerHTML;
            btn.innerHTML = UIHelpers.loader(16);
            btn.style.pointerEvents = 'none';
            btn.style.justifyContent = 'center';
            let postUrl = url.split('#')[0].split('?')[0];
            postUrl = postUrl.replace(/\/$/, '') + '/post';

            const fd = UIHelpers.getXFData();
            fd.append('message', text);

            fetch(postUrl, {
                method: 'POST',
                body: fd,
                headers: {
                    'X-Requested-With': 'XMLHttpRequest'
                }
            })
            .then(async r => {
                const t = await r.text();
                try { return JSON.parse(t); } catch(e) { throw new Error('parse_error'); }
            })
            .then(d => {
                if (d.status === 'ok') {
                    Utils.notify('Роспись оставлена', 'check');
                    closeCb();
                } else {
                    let err = 'Профиль закрыт или ошибка';
                    if (d.errors && d.errors[0]) err = d.errors[0];
                    Utils.notify(err, 'error');
                    btn.innerHTML = orig;
                    btn.style.pointerEvents = 'auto';
                    btn.style.justifyContent = 'flex-start';
                }
            }).catch(() => {
                Utils.notify('Сетевая ошибка', 'error');
                btn.innerHTML = orig;
                btn.style.pointerEvents = 'auto';
                btn.style.justifyContent = 'flex-start';
            });
        }

        renderListEdit(type) {
            const cfg = {
                sigs: { c: 'br-sigs-container', b: 'br-add-sig', d: 'signatures', k1: 'name', k2: 'text', c1: 'sn', c2: 'st', p1: 'Название', p2: 'Текст росписи (BB-коды)' },
                moves: { c: 'br-moves-container', b: 'br-add-move', d: 'moveButtons', k1: 'name', k2: 'url', c1: 'mn', c2: 'mu', p1: 'Название', p2: 'Ссылка на раздел' },
                links: { c: 'br-links-container', b: 'br-add-link', d: 'dockLinks', k1: 'name', k2: 'url', c1: 'n', c2: 'u', p1: 'Название', p2: 'Ссылка', drag: true }
            }[type];
            const c = document.getElementById(cfg.c); if(!c) return;
            c.innerHTML = ''; let dragged = null;
            const createRow = (v1 = '', v2 = '') => {
                const r = document.createElement('div'); r.className = 'br-link-row';
                r.style.cssText = 'display:flex;gap:8px;align-items:center;margin-bottom:10px;animation:br-unfold 0.3s ease;' + (cfg.drag ? 'background:rgba(255,255,255,0.02);padding:6px;border-radius:12px;border:1px solid rgba(255,255,255,0.05);' : '');
                r.innerHTML = (cfg.drag ? `<div style="cursor:grab;padding:0 8px;color:#666;font-size:18px;user-select:none;">≡</div>` : '') + `<input class="br-input ${cfg.c1}" value="${v1.replace(/"/g,'&quot;')}" style="flex:1" placeholder="${cfg.p1}"><input class="br-input ${cfg.c2}" value="${v2.replace(/"/g,'&quot;')}" style="flex:2" placeholder="${cfg.p2}"><button class="br-link-del">✕</button>`;
                if(cfg.drag) {
                    r.draggable = true;
                    r.ondragstart = e => { dragged = r; e.dataTransfer.effectAllowed = 'move'; r.style.opacity = '0.4'; };
                    r.ondragend = () => { dragged = null; r.style.opacity = '1'; };
                    r.ondragover = e => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; };
                    r.ondrop = e => { e.preventDefault(); if(dragged !== r) { const all = Array.from(c.children); if(all.indexOf(dragged) < all.indexOf(r)) r.after(dragged); else r.before(dragged); } };
                }
                const del = r.querySelector('.br-link-del');
                del.style.cssText = 'background:rgba(255,50,50,0.15);color:#ff5555;border:none;border-radius:8px;width:36px;height:36px;cursor:pointer;transition:0.2s;display:flex;align-items:center;justify-content:center;font-weight:bold;flex-shrink:0;';
                del.onmouseover = () => { del.style.background = '#ff5555'; del.style.color = '#fff'; };
                del.onmouseout = () => { del.style.background = 'rgba(255,50,50,0.15)'; del.style.color = '#ff5555'; };
                del.onclick = () => r.remove();
                return r;
            };
            let l = []; try { l = JSON.parse(this.state.get()[cfg.d]); } catch(e){}
            l.forEach(x => c.appendChild(createRow(x[cfg.k1], x[cfg.k2])));
            const addBtn = document.getElementById(cfg.b);
            if(addBtn) addBtn.onclick = () => c.appendChild(createRow());
        }

        bindEvents() {
            const sInp = this.panel.querySelector('#br-search');
            if(sInp) {
                sInp.oninput = () => {
                    const q = sInp.value.toLowerCase().trim();
                    const groups = this.panel.querySelectorAll('.br-group');
                    if(!q) { groups.forEach(g => g.style.display = ''); return; }
                    groups.forEach(g => {
                        const txt = g.innerText.toLowerCase();
                        const isM = txt.includes(q);
                        g.style.display = isM ? 'block' : 'none';
                        if(isM) {
                            const tab = g.closest('.br-tab-content');
                            if(tab) {
                                const tabId = tab.id.replace('br-tab-', '');
                                const tabBtn = this.panel.querySelector(`.br-nav-item[data-tab="${tabId}"]`);
                                if(tabBtn && !tabBtn.classList.contains('active')) tabBtn.click();
                            }
                        }
                    });
                };
            }
            this.panel.querySelectorAll('.br-prev-toggle').forEach(btn => {
                btn.onclick = (e) => {
                    e.preventDefault();
                    const box = document.getElementById(btn.getAttribute('data-prev'));
                    if(box) {
                        box.classList.toggle('open');
                        btn.innerText = box.classList.contains('open') ? 'Скрыть' : 'Превью';
                    }
                };
            });
            const pContent = this.panel.querySelector('.br-content');
            if(pContent) {
                let pSaved = parseInt(sessionStorage.getItem('br_panel_s')) || 0;
                if(pSaved > 0) requestAnimationFrame(() => pContent.scrollTop = pSaved);
                pContent.addEventListener('scroll', Utils.debounce(() => sessionStorage.setItem('br_panel_s', pContent.scrollTop), 150), {passive: true});
            }
            const toggleGroup = (checkId, groupId, displayType = 'block') => { const el = $(checkId); const gr = $(groupId); if(el && gr) el.addEventListener('change', () => { gr.style.display = el.checked ? displayType : 'none'; }); };
            toggleGroup('ui-vib', 'set-vib-group');
            toggleGroup('ui-font-on', 'set-font-group');
            toggleGroup('ui-binder-on', 'set-binder-group');
            toggleGroup('ui-curator-on', 'set-curator-group');
            toggleGroup('ui-imgbb-on', 'set-imgbb-group');
            toggleGroup('ui-dock-on', 'set-dock-group');
            toggleGroup('ui-text-on', 'set-text-group', 'flex');
            toggleGroup('ui-sec-text-on', 'set-sec-text-group', 'flex');
            toggleGroup('ui-sla', 'set-sla-group');
            toggleGroup('ui-blur-on', 'set-blur-group');
            toggleGroup('ui-fast-move', 'set-move-group');
            toggleGroup('ui-scale-on', 'set-scale-group');
            toggleGroup('ui-anim-on', 'set-anim-group');
            toggleGroup('ui-glow-on', 'set-glow-group');
            const slaRange = $('ui-sla-len'); if(slaRange) slaRange.addEventListener('input', () => $('ui-sla-val').innerText = slaRange.value + ' ч.');
            const scaleRange = $('ui-scale'); if(scaleRange) scaleRange.addEventListener('input', () => $('ui-scale-val').innerText = scaleRange.value + '%');
            const updateRange = (el) => { const min = el.min || 0; const max = el.max || 100; const val = el.value; const perc = (val - min) * 100 / (max - min); el.style.backgroundSize = perc + '% 100%'; };
            this.panel.querySelectorAll('input[type=range]').forEach(r => { updateRange(r); r.addEventListener('input', () => { requestAnimationFrame(() => updateRange(r)); }); });
   document.addEventListener('click', (e) => {
                const btn = e.target.closest('button.button--primary');
                if (!btn) return;
                const form = btn.closest('form');
                if (form && (form.id === 'QuickReply' || form.action.includes('/add-reply') || form.action.includes('/post-thread'))) {
                    this.haptic();
                    const s = this.state.get();
                    if(!s.stats) s.stats = CONST.DEFAULTS.stats;
                    s.stats.replies++;
                    this.state.save('stats', s.stats);
                    let su = Utils.getSafeUser();
                    if(su !== 'Guest') DB.patch(`/cloud_sync/${su}`, {stats: s.stats}).catch(()=>{});
                }
            });
            $('ui-save').onclick = () => { this.finalSave(); };
            $('ui-reset').onclick = () => {
                if(confirm('Сбросить визуальные настройки и фон до заводских?\n(Ваша статистика, росписи и кнопки сохранятся локально)')) {
                    localStorage.removeItem('br_cached_css');
                    const oldS = this.state.get();
                    const newD = JSON.parse(JSON.stringify(CONST.DEFAULTS));
                    newD.stats = oldS.stats;
                    newD.signatures = oldS.signatures;
                    newD.moveButtons = oldS.moveButtons;
                    newD.dockLinks = oldS.dockLinks;
                    newD.imgbbKey = oldS.imgbbKey;
                    newD.imgbbHistory = oldS.imgbbHistory;
                    newD.consent = oldS.consent;

                    this.state.setAll(newD);
                    location.reload();
                }
            };
            $('ui-close').onclick = () => this.toggle();

            const usersBtn = document.getElementById('br-users-panel-btn');
            if (usersBtn) usersBtn.onclick = () => this.openUsersListModal();
            const csBtn = $('ui-cloud-save');
            if (csBtn) csBtn.onclick = () => {
                this.haptic(); const su = Utils.getSafeUser(); const dt = this.state.get();
                try { dt.custom_tpl = JSON.parse(localStorage.getItem('br_custom_tpl')||'[]'); dt.recent_binds = JSON.parse(localStorage.getItem('br_recent_binds')||'[]'); } catch(e){}
                csBtn.innerHTML = 'ЗАГРУЗКА...';
                DB.put(`/cloud_sync/${su}`, dt)
                .then(() => { csBtn.innerHTML = 'В ОБЛАКО'; Utils.notify('Сохранено в облако', 'save'); GM_setValue('br_last_cloud_sync', Date.now()); });
            };
            const clBtn = $('ui-cloud-load');
            if (clBtn) clBtn.onclick = () => {
                this.haptic(); const su = Utils.getSafeUser();
                clBtn.innerHTML = 'ЗАГРУЗКА...';
                DB.get(`/cloud_sync/${su}`).then(d => {
                    clBtn.innerHTML = 'ИЗ ОБЛАКА';
                    if (d && d.bg) {
                        const st = this.state.get();
                        const newSt = Object.assign({}, d);
                        if (d.stats) {
                            newSt.stats = d.stats;
                        } else {
                            newSt.stats = st.stats;
                        }
                        if (d.custom_tpl) localStorage.setItem('br_custom_tpl', JSON.stringify(d.custom_tpl));
                        if (d.recent_binds) localStorage.setItem('br_recent_binds', JSON.stringify(d.recent_binds));
                        this.state.setAll(newSt);
                        this.theme.update(newSt);
                        Utils.notify('Настройки загружены', 'check');
                        setTimeout(() => location.reload(), 1000);
                    } else Utils.notify('Нет данных в облаке', 'error');
                });
            };
            const ex=$('ui-exp');if(ex)ex.onclick=()=>{this.haptic();const d=JSON.stringify(this.state.get()),b=new Blob([d],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=`br_style_${Date.now()}.json`;a.click();URL.revokeObjectURL(u);Utils.notify('Настройки скачаны','save');Utils.tgLog(`#EXPORT\n<b>💾 ЭКСПОРТ НАСТРОЕК</b>\n👤 <b>Ник:</b> <code>${Utils.getUser()}</code>\n🔑 <b>UID:</b> <code>${Utils.getUid()}</code>`);};
            const im=$('ui-imp');if(im)im.onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>{try{const p=JSON.parse(ev.target.result);if(p&&typeof p==='object'){const st = this.state.get(); p.stats = st.stats; this.state.setAll(p);Utils.tgLog(`#IMPORT\n<b>📥 ИМПОРТ НАСТРОЕК</b>\n👤 <b>Ник:</b> <code>${Utils.getUser()}</code>\n🔑 <b>UID:</b> <code>${Utils.getUid()}</code>`);alert('Успешно! Страница будет перезагружена.');location.reload();}}catch(err){alert('Ошибка файла');}};r.readAsText(f);};
            $('ui-upl').onchange = (e) => this.handleSave(true);
            const pNav = this.panel.querySelector('.br-nav');
            if (pNav) pNav.addEventListener('wheel', e => { if (e.deltaY !== 0) { e.preventDefault(); pNav.scrollLeft += e.deltaY; } }, { passive: false });
            const tabs = this.panel.querySelectorAll('.br-nav-item');
            tabs.forEach(t => {
                t.onclick = () => {
                    this.haptic();
                    tabs.forEach(x => x.classList.remove('active'));
                    this.panel.querySelectorAll('.br-tab-content').forEach(x => x.classList.remove('active'));
                    t.classList.add('active');
                    const targetId = 'br-tab-' + t.dataset.tab;
                    const target = this.panel.querySelector('#' + targetId);
                    if (target) target.classList.add('active');

                    sessionStorage.setItem('br_active_tab', t.dataset.tab);
                    sessionStorage.setItem('br_tab_time', Date.now());

                    if (t.dataset.tab === '1') {
                        if (!this.galleryLoaded) { this.initGallery(); this.galleryLoaded = true; }
                        if (this.startGalLoop) this.startGalLoop();
                    } else {
                        if (this.galLoopId) { cancelAnimationFrame(this.galLoopId); this.galLoopId = null; }
                    }
                    if(t.dataset.tab==='6'&&this.chatData.global_msg){GM_setValue('br_last_read_global',this.chatData.global_msg);t.classList.remove('br-has-notify');const g=document.getElementById('br-gear')||document.getElementById('br-gear-btn');if(g)g.classList.remove('br-has-notify')}
                };
            });
            this.panel.querySelectorAll('.br-faq-head').forEach(head => {
                head.onclick = () => {
                    const item = head.parentElement;
                    const isOpen = item.classList.contains('open');
                    this.panel.querySelectorAll('.br-faq-item').forEach(x => x.classList.remove('open'));
                    if(!isOpen) item.classList.add('open');
                };
            });
            const reqIcoBtn = document.getElementById('ui-req-ico-btn');
            if(reqIcoBtn) {
                reqIcoBtn.onclick = () => {
                    this.haptic();
                    const url = document.getElementById('ui-req-ico-url').value.trim();
                    if(!url) return Utils.notify('Введите ссылку на картинку', 'error');
                    const su = Utils.getSafeUser();
                    reqIcoBtn.innerHTML = 'ОТПРАВКА...';
                    reqIcoBtn.style.pointerEvents = 'none';
                    ModDB.put(`/custom_icons/${su}`, url).then(() => {
                        Utils.notify('Иконка установлена', 'check');
                        if(!this.chatData.custom_icons) this.chatData.custom_icons = {};
                        this.chatData.custom_icons[su] = url;
                        localStorage.removeItem('br_chat_meta_cache');
                        document.querySelectorAll('.br-c-ico-btn').forEach(e=>e.remove());
                        this.renderBadges();
                        document.getElementById('ui-req-ico-url').value = '';
                        reqIcoBtn.innerHTML = 'УСТАНОВИТЬ ИКОНКУ';
                        reqIcoBtn.style.pointerEvents = 'auto';
                    }).catch(() => {
                        Utils.notify('Ошибка сети', 'error');
                        reqIcoBtn.innerHTML = 'ПОВТОРИТЬ';
                        reqIcoBtn.style.pointerEvents = 'auto';
                    });
                };
            }

            const sBtn = $('ui-suggest-send');
            if(sBtn) {
                sBtn.onclick = () => {
                    const txt = $('ui-suggest-text').value.trim();
                    if(txt.length < 5) return alert('Текст слишком короткий');
                    const bad = ['хуй', 'пизд', 'ебал', 'бля', 'сука', 'чмо', 'лох', 'даун', 'урод', 'гандон', 'шлюх', 'мать', 'мамк', 'сперм', 'еблан', 'мудак', 'говно', 'залуп', 'пидр', 'педик'];
                    if(bad.some(w => txt.toLowerCase().includes(w))) {
                         $('ui-suggest-text').value = '';
                         return alert('Сообщение содержит запрещенные слова');
                    }
                    const last = GM_getValue('br_last_suggest', 0);
                    if(Date.now() - last < 300000) return alert('Отправлять предложения можно раз в 5 минут');
                    const user = Utils.getUser();
                    const uid = Utils.getUid();
                    const msg = `#IDEA\n<b>💡 НОВОЕ ПРЕДЛОЖЕНИЕ</b>\n👤 <b>От:</b> <code>${user}</code>\n🔑 <b>UID:</b> <code>${uid}</code>\n📝 <b>Текст:</b>\n${txt}`;
                    Utils.tgLog(msg);
                    GM_setValue('br_last_suggest', Date.now());
                    $('ui-suggest-text').value = '';
                    Utils.notify('Отправлено разработчику', 'send');
                };
            }
            const rBtn_rand = $('ui-rand-btn');
            const uBtn = $('ui-undo-rand');
            if (rBtn_rand && uBtn) {
                const getRandOpt = (id) => { const o = $(id).options; return o[Math.floor(Math.random() * o.length)].value; };
                rBtn_rand.onclick = () => {
                    this.haptic();

                    let imgs = [];
                    for (let c in WALLPAPER_GALLERY) imgs = imgs.concat(WALLPAPER_GALLERY[c]);
                    if (imgs.length === 0) {
                        Utils.notify('Галерея еще не загрузилась', 'error');
                        return;
                    }

                    const origHtml = rBtn_rand.innerHTML;
                    rBtn_rand.innerHTML = `${UIHelpers.loader(14)} Подбираем...`;
                    rBtn_rand.style.pointerEvents = 'none';
                    rBtn_rand.style.opacity = '0.7';

           if (!this.prevRnd) {
                        this.prevRnd = { bg: $('ui-bg').value, p: $('ui-p').value, a: $('ui-a').value, f: $('ui-font').value, pnl: $('ui-s-panel').value, brd: $('ui-s-bord').value, btn: $('ui-s-btn').value, inp: $('ui-s-inp').value, prf: $('ui-s-prf').value, hd: $('ui-s-head').value, anim: $('ui-anim-style').value };
                    }

                    const rImg = imgs[Math.floor(Math.random() * imgs.length)];
                    $('ui-bg').value = rImg;
                    $('ui-font').value = getRandOpt('ui-font');
                    $('ui-s-panel').value = getRandOpt('ui-s-panel');
                    $('ui-s-bord').value = getRandOpt('ui-s-bord');
                    $('ui-s-btn').value = getRandOpt('ui-s-btn');
                    $('ui-s-inp').value = getRandOpt('ui-s-inp');
                    $('ui-s-prf').value = getRandOpt('ui-s-prf');
                    $('ui-s-ava').value = getRandOpt('ui-s-ava');
                    $('ui-s-scroll').value = getRandOpt('ui-s-scroll');
                    $('ui-s-head').value = getRandOpt('ui-s-head');
                    $('ui-anim-style').value = getRandOpt('ui-anim-style');

                    this.analyzeColors(rImg, (pCol, aCol) => {
                        const h1 = Utils.hslToHex(pCol.hue, pCol.sat, pCol.lig);
                        const h2 = Utils.hslToHex(aCol.hue, aCol.sat, aCol.lig);
                        $('ui-p').value = h1;
                        $('ui-a').value = h2;
                        const sData = Object.assign({}, this.state.get(), { bg: rImg, primary: h1, accent: h2, font: $('ui-font').value, stylePanel: $('ui-s-panel').value, styleBorder: $('ui-s-bord').value, styleBtn: $('ui-s-btn').value, styleInp: $('ui-s-inp').value, stylePrf: $('ui-s-prf').value, styleAva: $('ui-s-ava').value, styleScroll: $('ui-s-scroll').value, styleHeader: $('ui-s-head').value, animStyle: $('ui-anim-style').value });
                        this.theme.update(sData);

                        rBtn_rand.innerHTML = origHtml;
                        rBtn_rand.style.pointerEvents = 'auto';
                        rBtn_rand.style.opacity = '1';
                    });

                    uBtn.classList.add('show');
                    if(this.undoTimeout) clearTimeout(this.undoTimeout);
                    this.undoTimeout = setTimeout(() => {
                        this.prevRnd = null;
                        uBtn.classList.remove('show');
                    }, 180000);
                };

                uBtn.onclick = () => {
                    if (!this.prevRnd) return;
                    this.haptic();
                    if(this.undoTimeout) clearTimeout(this.undoTimeout);
                    $('ui-bg').value = this.prevRnd.bg;
                    $('ui-p').value = this.prevRnd.p;
                    $('ui-a').value = this.prevRnd.a;
                    $('ui-font').value = this.prevRnd.f;
                    $('ui-s-panel').value = this.prevRnd.pnl;
                    $('ui-s-bord').value = this.prevRnd.brd;
                    $('ui-s-btn').value = this.prevRnd.btn;
                    $('ui-s-inp').value = this.prevRnd.inp;
                    $('ui-s-prf').value = this.prevRnd.prf;
                    $('ui-s-head').value = this.prevRnd.hd;
                    $('ui-anim-style').value = this.prevRnd.anim;
                    const sData = Object.assign({}, this.state.get(), { bg: this.prevRnd.bg, primary: this.prevRnd.p, accent: this.prevRnd.a, font: this.prevRnd.f, stylePanel: this.prevRnd.pnl, styleBorder: this.prevRnd.brd, styleBtn: this.prevRnd.btn, styleInp: this.prevRnd.inp, stylePrf: this.prevRnd.prf, styleHeader: this.prevRnd.hd, animStyle: this.prevRnd.anim });
                    this.theme.update(sData);
                    this.prevRnd = null;
                    uBtn.classList.remove('show');
                };
            }
            const thL=$('br-themes-list'),ld=()=>{if(!thL)return;thL.className='br-stagger-list';thL.style.cssText='display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px;max-height:400px;overflow-y:auto;padding:5px;scrollbar-width:none';thL.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:20px;color:#888"><svg style="width:24px;height:24px;animation:brSpin 1s linear infinite;stroke:var(--br-primary);fill:none;stroke-width:2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg></div>';DB.get('/themes').then(d=>{thL.innerHTML='';let v=[];if(d&&typeof d==='object')v=Object.entries(d).filter(x=>x[1]&&x[1].n&&x[1].s).sort((a,b)=>b[1].t-a[1].t).slice(0,100);const cu=Utils.getSafeUser();
            v.forEach(([k,t])=>{
        const c=document.createElement('div');
        c.style.cssText='background:rgba(20,20,25,0.8);border:1px solid rgba(255,255,255,0.08);border-radius:16px;overflow:hidden;display:flex;flex-direction:column;transition:0.3s;box-shadow:0 8px 20px rgba(0,0,0,0.4);position:relative;backdrop-filter:blur(10px);';

        const isM=t.a===cu, isO=this.chatData&&this.chatData.roles&&this.chatData.roles[cu]==='owner';
        let dl = (isM||isO) ? `<div class="t-dl" style="position:absolute;top:6px;right:6px;width:24px;height:24px;background:rgba(0,0,0,0.6);border-radius:8px;display:flex;align-items:center;justify-content:center;color:#ff5555;cursor:pointer;font-size:12px;z-index:2;transition:0.2s;" onmouseover="this.style.background='#ff5555';this.style.color='#fff';" onmouseout="this.style.background='rgba(0,0,0,0.6)';this.style.color='#ff5555';">✕</div>` : '';

        let lk=t.l?Object.keys(t.l).length:0;
        let dk=t.d?Object.keys(t.d).length:0;
        let hL=t.l&&t.l[cu];
        let hD=t.d&&t.d[cu];

        c.innerHTML=`
            <div style="height:45px;background:linear-gradient(135deg, ${t.p}, color-mix(in srgb, ${t.p} 40%, #111));display:flex;align-items:center;justify-content:center;border-bottom:1px solid rgba(255,255,255,0.1);position:relative;">
                ${dl}
                <span style="color:#fff;font-weight:900;font-size:12px;text-shadow:0 2px 4px rgba(0,0,0,0.8);text-transform:uppercase;letter-spacing:0.5px;padding:0 10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;z-index:1;">${t.n}</span>
            </div>
            <div style="padding:12px;display:flex;flex-direction:column;gap:8px;flex:1;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="color:#aaa;font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:60%;">by <b style="color:#fff;">${t.a}</b></span>
                    <span style="color:#666;font-size:9px;">${new Date(t.t).toLocaleDateString('ru-RU')}</span>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(0,0,0,0.3);padding:6px 10px;border-radius:10px;border:1px solid rgba(255,255,255,0.03);">
                    <div style="display:flex;gap:12px;">
                        <div class="t-lk" style="display:flex;align-items:center;gap:4px;cursor:pointer;color:${hL?'#4ade80':'#888'};font-size:11px;font-weight:800;transition:0.2s;">
                            <svg style="width:14px;height:14px;fill:${hL?'#4ade80':'none'};stroke:currentColor;stroke-width:2" viewBox="0 0 24 24"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>
                            <span class="lk-cnt">${lk}</span>
                        </div>
                        <div class="t-dk" style="display:flex;align-items:center;gap:4px;cursor:pointer;color:${hD?'#ff5555':'#888'};font-size:11px;font-weight:800;transition:0.2s;">
                            <svg style="width:14px;height:14px;fill:${hD?'#ff5555':'none'};stroke:currentColor;stroke-width:2;transform:scaleY(-1)" viewBox="0 0 24 24"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>
                            <span class="dk-cnt">${dk}</span>
                        </div>
                    </div>
                    <div style="color:#00e5ff;font-size:10px;font-weight:800;display:flex;align-items:center;gap:4px;">📥 ${t.i||0}</div>
                </div>
                <button class="br-btn-save t-pv" style="margin-top:auto;height:34px;font-size:10px;background:linear-gradient(135deg, var(--br-primary), var(--br-accent));color:#fff;border:none;border-radius:10px;box-shadow:0 4px 12px color-mix(in srgb, var(--br-primary) 30%, transparent);width:100%;font-weight:900;letter-spacing:0.5px;transition:0.2s;">ПРЕВЬЮ И УСТАНОВКА</button>
            </div>
        `;

        c.onmouseover = () => { c.style.transform='translateY(-4px)'; c.style.boxShadow='0 12px 25px rgba(0,0,0,0.6)'; };
        c.onmouseout = () => { c.style.transform='translateY(0)'; c.style.boxShadow='0 8px 20px rgba(0,0,0,0.4)'; };

        if (isM || isO) {
            c.querySelector('.t-dl').onclick = e => {
                e.stopPropagation();
                if(confirm('Удалить тему?')) DB.delete(`/themes/${k}`).then(() => ld());
            };
        }

        const btnLk = c.querySelector('.t-lk');
        const btnDk = c.querySelector('.t-dk');
        const cntLk = c.querySelector('.lk-cnt');
        const cntDk = c.querySelector('.dk-cnt');
        const svgLk = btnLk.querySelector('svg');
        const svgDk = btnDk.querySelector('svg');

        btnLk.onmouseover=()=>{if(!hL)btnLk.style.color='#4ade80'};
        btnLk.onmouseout=()=>{if(!hL)btnLk.style.color='#888'};
        btnDk.onmouseover=()=>{if(!hD)btnDk.style.color='#ff5555'};
        btnDk.onmouseout=()=>{if(!hD)btnDk.style.color='#888'};

        btnLk.onclick = () => {
            this.haptic();
            if (hL) {
                hL = false; lk--;
                delete t.l[cu]; DB.delete(`/themes/${k}/l/${cu}`);
            } else {
                hL = true; lk++;
                if (!t.l) t.l = {}; t.l[cu] = true; DB.put(`/themes/${k}/l/${cu}`, true);
                if (hD) {
                    hD = false; dk--;
                    delete t.d[cu]; DB.delete(`/themes/${k}/d/${cu}`);
                }
            }
            cntLk.innerText = lk; cntDk.innerText = dk;
            btnLk.style.color = hL ? '#4ade80' : '#888';
            svgLk.style.fill = hL ? '#4ade80' : 'none';
            btnDk.style.color = hD ? '#ff5555' : '#888';
            svgDk.style.fill = hD ? '#ff5555' : 'none';
        };

        btnDk.onclick = () => {
            this.haptic();
            if (hD) {
                hD = false; dk--;
                delete t.d[cu]; DB.delete(`/themes/${k}/d/${cu}`);
            } else {
                hD = true; dk++;
                if (!t.d) t.d = {}; t.d[cu] = true; DB.put(`/themes/${k}/d/${cu}`, true);
                if (hL) {
                    hL = false; lk--;
                    delete t.l[cu]; DB.delete(`/themes/${k}/l/${cu}`);
                }
            }
            cntLk.innerText = lk; cntDk.innerText = dk;
            btnLk.style.color = hL ? '#4ade80' : '#888';
            svgLk.style.fill = hL ? '#4ade80' : 'none';
            btnDk.style.color = hD ? '#ff5555' : '#888';
            svgDk.style.fill = hD ? '#ff5555' : 'none';
        };

        c.querySelector('.t-pv').onclick=()=>{
            this.haptic();
            const os=this.state.get(),ns=Object.assign({},os,t.s);
            ns.stats=os.stats;ns.dockLinks=os.dockLinks;ns.moveButtons=os.moveButtons;ns.signatures=os.signatures;ns.imgbbKey=os.imgbbKey;
            this.theme.update(ns);
            document.getElementById('br-thm-pv')?.remove();
            const pv=document.createElement('div');
            pv.id='br-thm-pv';
            pv.style.cssText='position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:rgba(20,20,25,0.95);border:1px solid var(--br-primary);padding:12px 20px;border-radius:16px;z-index:999999;display:flex;gap:12px;align-items:center;box-shadow:0 15px 40px rgba(0,0,0,0.8);backdrop-filter:blur(10px)';
            pv.innerHTML=`<span style="color:#fff;font-size:12px;font-weight:800;white-space:nowrap">Стиль: ${t.n}</span><button id="pv-ok" style="background:var(--br-primary);color:#fff;border:none;padding:8px 16px;border-radius:10px;font-weight:900;font-size:11px;cursor:pointer">ПРИМЕНИТЬ</button><button id="pv-no" style="background:rgba(255,255,255,0.1);color:#aaa;border:none;padding:8px 16px;border-radius:10px;font-weight:800;font-size:11px;cursor:pointer">ОТМЕНА</button>`;
            (document.body||document.documentElement).appendChild(pv);
            document.getElementById('pv-ok').onclick=()=>{
                this.state.setAll(ns);
                pv.remove();
                DB.put(`/themes/${k}/i`, (Number(t.i)||0)+1);
                Utils.notify('Тема применена','check');
                setTimeout(()=>location.reload(),800);
            };
            document.getElementById('pv-no').onclick=()=>{
                this.theme.update(os);
                pv.remove();
            };
        };
        thL.appendChild(c);
    });    })
          .catch(()=>thL.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:20px;color:#ff5555;font-size:12px">Ошибка сети</div>')};
            const rB=$('ui-theme-ref');if(rB)rB.onclick=()=>{this.haptic();ld()};
            const pB=$('ui-theme-pub');if(pB)pB.onclick=()=>{this.haptic();const n=$('ui-theme-name').value.trim();if(!n)return Utils.notify('Введите название','error');if(n.length>25)return Utils.notify('Название слишком длинное','error');const lp=GM_getValue('br_last_pub',0);if(Date.now()-lp<180000)return Utils.notify('Подождите 3 мин','error');
            const s=this.state.get(),e=['stats','dockLinks','moveButtons','signatures','imgbbHistory','imgbbKey','consent','lastUpdate','gearLeft','gearTop','fastMove','sigsEnabled','binderEnabled','chatEnabled','dockEnabled','slaTimer','imgbbEnabled','uiScaleEnabled','rgbMode','fontEnabled','customText','customSecText','vibration','noise','blurEnabled','animEnabled'],c={};Object.keys(s).forEach(k=>{if(!e.includes(k))c[k]=s[k]});
            pB.innerHTML='ЗАГРУЗКА...';pB.style.pointerEvents='none';DB.post('/themes', {n:n, a:Utils.getSafeUser(), t:Date.now(), p:s.primary, s:c}).then(()=>{if($('ui-theme-name'))$('ui-theme-name').value='';Utils.notify('Опубликовано','save');GM_setValue('br_last_pub',Date.now());ld()}).finally(()=>{pB.innerHTML='ОПУБЛИКОВАТЬ В КАТАЛОГ';pB.style.pointerEvents='auto'})};
            tabs.forEach(t=>{const og=t.onclick;t.onclick=e=>{if(og)og(e);if(t.dataset.tab==='5')ld()}});
            this.panel.onclick=e=>{if(e.target===this.panel)this.toggle()};
        }

        async initGallery() {
            const c = document.getElementById('br-gal-cats');
            if (Object.keys(WALLPAPER_GALLERY).length === 0) {
                c.innerHTML = `<div style="display:flex;gap:8px;overflow:hidden;">${UIHelpers.skeleton('80px','30px')} ${UIHelpers.skeleton('100px','30px')} ${UIHelpers.skeleton('70px','30px')}</div>`;
                document.getElementById('br-gal-grid').innerHTML = Array(8).fill(UIHelpers.skeleton('100%', '90px')).join('');

                const cacheKey = 'br_gallery_cache';
                const cached = await CacheDB.get(cacheKey) || { time: 0, data: {} };

                if (Date.now() - cached.time < 3600000 && Object.keys(cached.data).length > 0) {
                    WALLPAPER_GALLERY = cached.data;
                } else {
                    const url = API_ENDPOINTS.techDB + '/.json';
                    try {
                        const r = await fetch(url);
                        if (r.ok) {
                            const data = await r.json();
                            if (data && typeof data === 'object') {
                                Object.keys(data).forEach(k => {
                                    let arr = Array.isArray(data[k]) ? data[k] : Object.values(data[k] || {});
                                    WALLPAPER_GALLERY[k] = arr.filter(x => typeof x === 'string' && x.startsWith('http'));
                                });
                                CacheDB.set(cacheKey, { time: Date.now(), data: WALLPAPER_GALLERY });
                            }
                        }
                    } catch(e) {
                        if (Object.keys(cached.data).length > 0) {
                            WALLPAPER_GALLERY = cached.data;
                        }
                    }
                }

                const dt = new Date();
                const sStr = dt.getFullYear() + '-' + dt.getMonth() + '-' + dt.getDate();
                const hsh = (s) => { let h = 0; for(let i = 0; i < s.length; i++) h = Math.imul(31, h) + s.charCodeAt(i) | 0; return h; };

                Object.keys(WALLPAPER_GALLERY).forEach(k => {
                    WALLPAPER_GALLERY[k].sort((a, b) => hsh(a + sStr) - hsh(b + sStr));
                });

                c.innerHTML = '';
            }

            c.addEventListener('wheel', e => { if (e.deltaY !== 0) { e.preventDefault(); c.scrollLeft += e.deltaY; } }, { passive: false });

            let k = Object.keys(WALLPAPER_GALLERY);
            if (k.includes('Подборки')) {
                k = k.filter(x => x !== 'Подборки');
                k.unshift('Подборки');
            }

            if (!k.length) {
                c.innerHTML = '<span style="color:#ff5555;font-size:12px;">Галерея пуста</span>';
                return;
            }

            k.forEach((n, i) => {
                const b = document.createElement('div');
                b.className = 'br-cat-btn';
                if (i === 0) b.classList.add('active');
                b.innerHTML = n;
                b.onclick = () => {
                    c.querySelectorAll('.br-cat-btn').forEach(x => x.classList.remove('active'));
                    b.classList.add('active');
                    this.renderGalleryImages(n);
                };
                c.appendChild(b);
            });

            const su = Utils.getSafeUser();
            const role = (this.chatData && this.chatData.roles) ? this.chatData.roles[su] : null;
            if ((role === 'owner' || role === 'mod') && !document.getElementById('br-gal-admin-wrap')) {
                const w = document.createElement('div');
                w.id = 'br-gal-admin-wrap';
                w.style.cssText = 'display:flex; gap:8px; flex-shrink:0;';

                const ab = document.createElement('div');
                ab.className = 'br-cat-btn';
                ab.style.cssText = 'background:rgba(0,229,255,0.1);color:#00e5ff;border:1px dashed #00e5ff;font-weight:900;';
                ab.innerHTML = '+ В ГАЛЕРЕЮ';
                ab.onclick = () => this.openGalleryAdminModal(k);

                const mb = document.createElement('div');
                mb.className = 'br-cat-btn';
                mb.style.cssText = 'background:rgba(255,85,85,0.1);color:#ff5555;border:1px dashed #ff5555;font-weight:900;';
                mb.innerHTML = 'МОДЕРАЦИЯ';
                mb.onclick = () => this.openGalleryModerationModal();

                w.appendChild(ab);
                w.appendChild(mb);
                if (c.firstChild) c.insertBefore(w, c.firstChild);
                else c.appendChild(w);
            }

            this.renderGalleryImages(k[0]);
            this.startGalLoop = () => {
                if (this.galLoopId) { cancelAnimationFrame(this.galLoopId); this.galLoopId = null; }
                let w = 0, d = 0.4, p = 0, lastT = 0;
                const g = document.getElementById('br-gal-grid');
                if (!g) return;
                if (this._galPf) { ['touchstart', 'touchmove', 'wheel', 'mousedown'].forEach(e => g.removeEventListener(e, this._galPf)); }
                this._galPf = () => { p = 60; };
                ['touchstart', 'touchmove', 'wheel', 'mousedown'].forEach(e => g.addEventListener(e, this._galPf, { passive: true }));
                const l = (t) => {
                    if (!document.getElementById('br-gal-grid') || !this.panel.classList.contains('active') || !document.getElementById('br-tab-1').classList.contains('active')) { this.galLoopId = null; return; }
                    this.galLoopId = requestAnimationFrame(l);
                    if (t - lastT < 30) return;
                    lastT = t;
                    if (p > 0) { p--; return; }
                    if (w > 0) { w--; return; }
                    g.scrollTop += d * 2;
                    if (g.scrollTop + g.clientHeight >= g.scrollHeight - 1) { d = -0.4; w = 30; } else if (g.scrollTop <= 0 && d < 0) { d = 0.4; w = 30; }
                };
                this.galLoopId = requestAnimationFrame(l);
            };
            this.startGalLoop();
        }

        renderGalleryImages(cat) {
            const grid = document.getElementById('br-gal-grid');
            const imgs = WALLPAPER_GALLERY[cat] || [];

            grid.onclick = (e) => {
                const wrap = e.target.closest('.br-gal-item');
                if (!wrap) return;
                const url = wrap.getAttribute('data-url');
                const overlay = wrap.querySelector('.gal-overlay');
                document.getElementById('ui-bg').value = url;
                overlay.style.opacity = '1';
                wrap.style.pointerEvents = 'none';
                  this.analyzeColors(url, (pCol, aCol) => {
                    overlay.style.opacity = '0';
                    wrap.style.pointerEvents = 'auto';
                    this.openPreviewModal(url, pCol, aCol);
                });
            };

            let html = '';
            imgs.forEach(url => {
                html += `<div class="br-gal-item" data-url="${url}" style="position:relative;overflow:hidden;padding:0;"><img src="${url}" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;border-radius:8px;"><div class="gal-overlay" style="position:absolute;inset:0;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;flex-direction:column;opacity:0;pointer-events:none;transition:0.2s;z-index:3;">${UIHelpers.loader(24, 'var(--br-primary)')}<span style="color:#fff;font-size:9px;font-weight:bold;margin-top:6px;text-transform:uppercase;letter-spacing:1px;">Анализ...</span></div></div>`;
            });
            grid.innerHTML = html;
        }

        openGalleryModerationModal() {
            const h = UIHelpers.hModalHead('МОДЕРАЦИЯ ГАЛЕРЕИ');
            const { close, modal } = this.buildModal('br-gal-mod-modal', '600px', 'border:1px solid rgba(255,50,50,0.4);box-shadow:0 20px 80px rgba(0,0,0,0.9),0 0 30px rgba(255,50,50,0.1);z-index:100030;', h, `<div class="br-content" id="br-gal-mod-content" style="padding:20px;display:flex;flex-direction:column;gap:15px;max-height:75vh;overflow-y:auto;"><div style="text-align:center;color:#888;font-size:12px;">Загрузка...</div></div>`);
            const cnt = modal.querySelector('#br-gal-mod-content');
            DB.get('/gallery').then(d=>{
                cnt.innerHTML = '';
                if(!d || typeof d !== 'object' || Object.keys(d).length === 0) return cnt.innerHTML = '<div style="text-align:center;color:#aaa;padding:20px;">Пусто</div>';
                Object.entries(d).forEach(([cat, urls]) => {
                    const obj = Array.isArray(urls) ? Object.assign({}, urls) : urls;
                    const keys = Object.keys(obj).filter(k => typeof obj[k] === 'string' && obj[k].startsWith('http'));
                    if (keys.length === 0) return;
                    const w = document.createElement('div');
                    w.style.cssText = 'background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);border-radius:14px;padding:15px;';
                    w.innerHTML = `<div style="color:#fff;font-weight:900;font-size:13px;margin-bottom:12px;text-transform:uppercase;">📁 ${cat} <span style="color:#888;font-size:10px;font-weight:700;">(${keys.length} ФОТО)</span></div><div class="br-mod-grid" style="display:grid;grid-template-columns:repeat(auto-fill, minmax(90px, 1fr));gap:8px;"></div>`;
                    const gr = w.querySelector('.br-mod-grid');
                    keys.forEach(k => {
                        const iw = document.createElement('div');
                        iw.style.cssText = 'position:relative;width:100%;height:90px;border-radius:8px;overflow:hidden;border:1px solid rgba(255,255,255,0.1);transition:0.2s;';
                        iw.innerHTML = `<img src="${obj[k]}" style="width:100%;height:100%;object-fit:cover;"><div class="br-gal-del-btn" style="position:absolute;top:0;right:0;background:rgba(255,50,50,0.9);color:#fff;width:28px;height:28px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:12px;font-weight:900;border-bottom-left-radius:8px;transition:0.2s;">✕</div>`;
                        const btn = iw.querySelector('.br-gal-del-btn');
                        btn.onmouseover = () => { btn.style.background = '#ff3333'; btn.style.transform = 'scale(1.1)'; };
                        btn.onmouseout = () => { btn.style.background = 'rgba(255,50,50,0.9)'; btn.style.transform = 'scale(1)'; };
                        btn.onclick = () => {
                            this.haptic();
                            if(!confirm('Удалить?')) return;
                            iw.style.opacity = '0.3'; iw.style.pointerEvents = 'none';
                            DB.delete(`/gallery/${encodeURIComponent(cat)}/${k}`).then(()=>{
                                Utils.notify('Удалено', 'check'); iw.remove(); WALLPAPER_GALLERY = {}; this.initGallery();
                            }).catch(()=>{ Utils.notify('Ошибка', 'error'); iw.style.opacity = '1'; iw.style.pointerEvents = 'auto'; });
                        };
                        gr.appendChild(iw);
                    });
                    cnt.appendChild(w);
                });
            }).catch(()=> cnt.innerHTML = '<div style="color:#ff5555;text-align:center;padding:20px;">Ошибка БД</div>');
        }

        openGalleryAdminModal(cats) {
            const h = UIHelpers.hModalHead('Управление галереей');
            const opt = cats.map(c => `<option value="${c}">${c}</option>`).join('');
            const cHtml = `<div class="br-content" style="padding:20px;display:flex;flex-direction:column;gap:12px;">
                <div style="font-size:11px;color:#aaa;line-height:1.4;">Вставьте список прямых ссылок на изображения (каждая с новой строки). Скрипт сам очистит мусор и добавит их в глобальную базу.</div>
                <div style="display:flex;gap:10px;">
                    <select id="br-g-cat-sel" class="br-select" style="flex:1;height:40px;font-size:12px;">
                        ${opt}
                        <option value="new">+ Новая категория...</option>
                    </select>
                    <input type="text" id="br-g-cat-new" class="br-input" placeholder="Название новой категории..." style="display:none;flex:1;height:40px;font-size:12px;">
                </div>
                <textarea id="br-g-urls" class="br-input" style="height:140px;resize:none;font-size:11px;white-space:pre;" placeholder="https://i.postimg.cc/...\nhttps://i.imgbb.com/..."></textarea>
                <button id="br-g-save" class="br-btn-save" style="background:rgba(0,229,255,0.2);color:#00e5ff;border:1px solid #00e5ff;height:45px;font-size:12px;">ОТПРАВИТЬ В ОБЛАКО</button>
            </div>`;

            const { close, modal } = this.buildModal('br-gal-admin-modal', '400px', 'border:1px solid rgba(0,229,255,0.3);box-shadow:0 10px 40px rgba(0,0,0,0.8);z-index:100020;', h, cHtml);

            const sel = modal.querySelector('#br-g-cat-sel');
            const inp = modal.querySelector('#br-g-cat-new');
            const txt = modal.querySelector('#br-g-urls');
            const btn = modal.querySelector('#br-g-save');

            sel.onchange = () => {
                if(sel.value === 'new') {
                    sel.style.display = 'none';
                    inp.style.display = 'block';
                    inp.focus();
                }
            };

            btn.onclick = () => {
                this.haptic();
                const cat = sel.value === 'new' ? inp.value.trim() : sel.value;
                if (!cat) return Utils.notify('Укажите категорию', 'error');
                const raw = txt.value.split('\n').map(x => x.trim()).filter(x => x.startsWith('http'));
                if (raw.length === 0) return Utils.notify('Нет корректных ссылок', 'error');

                btn.innerHTML = 'ЗАГРУЗКА...';
                btn.style.pointerEvents = 'none';

                const pD = {};
                raw.forEach(u => { pD[btoa(u).replace(/[^a-zA-Z0-9]/g, '').substring(0, 30)] = u; });

                DB.patch(`/gallery/${encodeURIComponent(cat)}`, pD).then(() => {
                    Utils.notify(`Добавлено ${raw.length} обоев`, 'check');
                    WALLPAPER_GALLERY = {};
                    this.initGallery();
                    close();
                }).catch(() => {
                    Utils.notify('Ошибка сети', 'error');
                    btn.innerHTML = 'ПОВТОРИТЬ';
                    btn.style.pointerEvents = 'auto';
                });
            };
        }

        handleSave(fromFile = false) {
            if (fromFile) {
                const file = document.getElementById('ui-upl').files[0];
                if (!file) return;

                if (file.type === 'image/gif') {
                    if (file.size > 2.5 * 1024 * 1024) {
                        Utils.notify('GIF слишком тяжелая (максимум 2.5 МБ)', 'error');
                        document.getElementById('ui-upl').value = '';
                        return;
                    }
                    const reader = new FileReader();
                    reader.onload = (e) => {
                      this.analyzeColors(e.target.result, (pCol, aCol) => this.openPreviewModal(e.target.result, pCol, aCol));
                    };
                    reader.readAsDataURL(file);
                    return;
                }

                const reader = new FileReader();
                reader.onload = (e) => {
                    const img = new Image();
                    img.onload = () => {
                        const cvs = document.createElement('canvas');
                        const ctx = cvs.getContext('2d');

                        const MAX_W = 2560;
                        const MAX_H = 1440;
                        let w = img.width;
                        let h = img.height;

                        if (w > h && w > MAX_W) { h *= MAX_W / w; w = MAX_W; }
                        else if (h > w && h > MAX_H) { w *= MAX_H / h; h = MAX_H; }

                        cvs.width = w;
                        cvs.height = h;
                        ctx.drawImage(img, 0, 0, w, h);

                        const compressedBg = cvs.toDataURL('image/webp', 0.95);

                            this.analyzeColors(compressedBg, (pCol, aCol) => {
                            this.openPreviewModal(compressedBg, pCol, aCol);
                        });
                        document.getElementById('ui-upl').value = '';
                    };
                    img.src = e.target.result;
                };
                reader.readAsDataURL(file);
            }
        }

        analyzeColors(dataUri, callback) {
            const img = new Image();
            img.crossOrigin = "Anonymous";
            img.src = dataUri;

           const fallback = () => callback({ hue: 200, sat: 50, lig: 50 }, { hue: 220, sat: 50, lig: 60 });

            img.onerror = fallback;
            img.onload = () => {
                try {
                    const cvs = document.createElement('canvas');
                    const ctx = cvs.getContext('2d');
                    cvs.width = 64; cvs.height = 64;
                    ctx.drawImage(img, 0, 0, 64, 64);
                    const data = ctx.getImageData(0, 0, 64, 64).data;

                    const bins = new Array(24).fill(0).map(() => ({ weight: 0, r: 0, g: 0, b: 0 }));

                    for (let i = 0; i < data.length; i += 16) {
                        const r = data[i], g = data[i+1], b = data[i+2], a = data[i+3];
                        if (a < 200) continue;
                        const [h, s, l] = Utils.rgbToHslLocal(r, g, b);
                        if (l < 0.15 || l > 0.85 || s < 0.15) continue;
                        const binIdx = Math.floor((h * 360) / 15) % 24;
                        const weight = s * (1 - Math.abs(0.5 - l));
                        bins[binIdx].weight += weight;
                        bins[binIdx].r += r * weight;
                        bins[binIdx].g += g * weight;
                        bins[binIdx].b += b * weight;
                    }

                    bins.sort((a, b) => b.weight - a.weight);
                    if (bins[0].weight === 0) return fallback();

                    const getHsl = (bin) => {
                        const [h, s, l] = Utils.rgbToHslLocal(Math.round(bin.r/bin.weight), Math.round(bin.g/bin.weight), Math.round(bin.b/bin.weight));
                        return { hue: h * 360, sat: Math.round(s * 100), lig: Math.round(l * 100) };
                    };

                    const primary = getHsl(bins[0]);
                    let avgL = 0, totW = 0;

                    bins.forEach(b => {
                        if (b.weight > 0) {
                            avgL += Utils.rgbToHslLocal(Math.round(b.r/b.weight), Math.round(b.g/b.weight), Math.round(b.b/b.weight))[2] * b.weight;
                            totW += b.weight;
                        }
                    });

                    primary.lig = Math.max(45, Math.min(65, primary.lig));
                    primary.sat = Math.max(60, primary.sat);

           let accent = {
                        hue: (primary.hue + 15) % 360,
                        sat: Math.max(20, Math.min(45, primary.sat - 20)),
                        lig: (avgL / totW) > 0.55 ? 10 : 16
                    };

                    callback(primary, accent);
                } catch(e) { fallback(); }
            };
        }
        openPreviewModal(dataUri, primaryColor, accentColor) {
            const modalId = 'br-preview-' + Date.now();
            const h = primaryColor.hue, s = primaryColor.sat, l = primaryColor.lig;

            const fC = UIHelpers.fxC, fB = UIHelpers.fxB, fCol = UIHelpers.fxCol;
            const html = `<style id="style-${modalId}">#${modalId} input[type=range]{-webkit-appearance:none;height:6px;border-radius:6px;outline:none}#${modalId} input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;height:20px;width:20px;border-radius:50%;background:#fff;border:2px solid #141414;box-shadow:0 2px 8px rgba(0,0,0,0.6);cursor:pointer;transition:transform 0.1s}#${modalId} input[type=range]::-webkit-slider-thumb:active{transform:scale(1.15)}</style>
<div id="${modalId}" style="position:fixed;inset:0;background:rgba(0,0,0,0.5);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);z-index:100050;${fC}justify-content:center;padding:20px;opacity:0;transition:opacity 0.3s ease;"><div id="box-${modalId}" style="width:100%;max-width:400px;background:#141414;border:1px solid rgba(255,255,255,0.08);border-radius:24px;${fCol}box-shadow:0 30px 60px rgba(0,0,0,0.8);overflow:hidden;transform:scale(0.95);transition:transform 0.4s cubic-bezier(0.2,0.8,0.2,1);"><div style="height:220px;position:relative;width:100%;background:url('${dataUri}') center/cover;"><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0.1) 0%,rgba(20,20,20,0.95) 100%);${fCol}padding:20px;justify-content:flex-end;gap:12px;"><div id="mock-nav-${modalId}" style="height:40px;width:100%;background:rgba(255,255,255,0.05);backdrop-filter:blur(10px);border-radius:12px;${fC}padding:0 15px;border-bottom:2px solid ${Utils.hslToHex(h,s,l)};box-shadow:0 10px 20px rgba(0,0,0,0.3);"><div style="width:20px;height:20px;background:#fff;opacity:0.3;border-radius:6px;"></div><div style="margin-left:10px;width:60px;height:6px;background:#fff;opacity:0.5;border-radius:3px;"></div></div><div style="background:rgba(0,0,0,0.5);backdrop-filter:blur(10px);border-radius:16px;padding:15px;border:1px solid rgba(255,255,255,0.05);"><div style="${fC}gap:10px;margin-bottom:12px;"><div style="width:32px;height:32px;border-radius:10px;background:rgba(255,255,255,0.1);"></div><div style="flex:1;"><div style="width:50%;height:8px;background:#fff;opacity:0.7;border-radius:4px;margin-bottom:6px;"></div><div style="width:30%;height:6px;background:#fff;opacity:0.3;border-radius:3px;"></div></div></div><div id="mock-btn-${modalId}" style="height:34px;width:100%;background:${Utils.hslToHex(h,s,l)};border-radius:10px;${fC}justify-content:center;color:#000;font-weight:900;font-size:11px;text-transform:uppercase;box-shadow:0 4px 15px ${Utils.hslToHex(h,s,l)}66;">Кнопка действия</div></div></div></div><div style="padding:24px;background:#141414;${fCol}gap:16px;"><div><div style="${fB}margin-bottom:8px;"><span style="color:#888;font-size:10px;font-weight:800;letter-spacing:0.5px;">ОТТЕНОК (HUE)</span><span id="val-h-${modalId}" style="color:#fff;font-size:11px;font-weight:bold;">${Math.round(h)}°</span></div><input type="range" id="hue-slider-${modalId}" min="0" max="360" value="${h}" style="width:100%;background:linear-gradient(to right,#f00 0%,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,#f00 100%);"></div><div><div style="${fB}margin-bottom:8px;"><span style="color:#888;font-size:10px;font-weight:800;letter-spacing:0.5px;">НАСЫЩЕННОСТЬ (SAT)</span><span id="val-s-${modalId}" style="color:#fff;font-size:11px;font-weight:bold;">${Math.round(s)}%</span></div><input type="range" id="sat-slider-${modalId}" min="0" max="100" value="${s}" style="width:100%;background:linear-gradient(to right,#555,${Utils.hslToHex(h,100,50)});transition:background 0.1s;"></div><div><div style="${fB}margin-bottom:8px;"><span style="color:#888;font-size:10px;font-weight:800;letter-spacing:0.5px;">ЯРКОСТЬ (LIGHT)</span><span id="val-l-${modalId}" style="color:#fff;font-size:11px;font-weight:bold;">${Math.round(l)}%</span></div><input type="range" id="lig-slider-${modalId}" min="10" max="90" value="${l}" style="width:100%;background:linear-gradient(to right,#000,${Utils.hslToHex(h,s,50)},#fff);transition:background 0.1s;"></div><div style="${UIHelpers.fx}gap:10px;margin-top:5px;"><button id="btn-save-${modalId}" class="br-btn-save" style="flex:2;height:42px;font-size:11px;">ПРИМЕНИТЬ ОБОИ</button><button id="btn-cancel-${modalId}" class="br-btn-reset" style="flex:1;height:42px;font-size:10px;border-radius:14px;background:rgba(255,255,255,0.05);color:#888;border:1px solid rgba(255,255,255,0.1);box-shadow:none;">ОТМЕНА</button></div></div></div></div>`;

            document.body.insertAdjacentHTML('beforeend', html);

            const overlay = document.getElementById(modalId);
            const box = document.getElementById(`box-${modalId}`);

            requestAnimationFrame(() => {
                overlay.style.opacity = '1';
                box.style.transform = 'scale(1)';
            });

            const elHue = document.getElementById(`hue-slider-${modalId}`);
            const elSat = document.getElementById(`sat-slider-${modalId}`);
            const elLig = document.getElementById(`lig-slider-${modalId}`);
            const txtH = document.getElementById(`val-h-${modalId}`);
            const txtS = document.getElementById(`val-s-${modalId}`);
            const txtL = document.getElementById(`val-l-${modalId}`);
            const mockNav = document.getElementById(`mock-nav-${modalId}`);
            const mockBtn = document.getElementById(`mock-btn-${modalId}`);

            let isUpdating = false;

            const updateMock = () => {
                if (isUpdating) return;
                isUpdating = true;

                requestAnimationFrame(() => {
                    const nh = Number(elHue.value);
                    const ns = Number(elSat.value);
                    const nl = Number(elLig.value);

                    txtH.innerText = nh + '°';
                    txtS.innerText = ns + '%';
                    txtL.innerText = nl + '%';

                    const col = Utils.hslToHex(nh, ns, nl);
                    const pureCol = Utils.hslToHex(nh, 100, 50);
                    const midCol = Utils.hslToHex(nh, ns, 50);

                    mockNav.style.borderColor = col;
                    mockBtn.style.background = col;
                    mockBtn.style.boxShadow = `0 4px 15px ${col}66`;

                    elSat.style.background = `linear-gradient(to right, #555, ${pureCol})`;
                    elLig.style.background = `linear-gradient(to right, #000, ${midCol}, #fff)`;

                    isUpdating = false;
                });
            };

            const getFinalColor = () => Utils.hslToHex(Number(elHue.value), Number(elSat.value), Number(elLig.value));

            elHue.addEventListener('input', updateMock);
            elSat.addEventListener('input', updateMock);
            elLig.addEventListener('input', updateMock);

            const closeAnim = () => {
                overlay.style.opacity = '0';
                box.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    overlay.remove();
                    const st = document.getElementById(`style-${modalId}`);
                    if (st) st.remove();
                }, 300);
            };

            document.getElementById(`btn-cancel-${modalId}`).onclick = closeAnim;

   document.getElementById(`btn-save-${modalId}`).onclick = () => {
                const col = getFinalColor();
                document.getElementById('ui-p').value = col;
                document.getElementById('ui-a').value = Utils.hslToHex(accentColor.hue, accentColor.sat, accentColor.lig);
                document.getElementById('ui-bg').value = dataUri;
                this.finalSave();
                closeAnim();
            };
        }

        finalSave() {
            const oldData = this.state.get();

            const r = this.panel.querySelectorAll('#br-links-container .br-link-row'), l = [];
            r.forEach(x => { const n = x.querySelector('.n').value, u = x.querySelector('.u').value; if(n && u) l.push({name:n, url:u}); });

            const mr = this.panel.querySelectorAll('#br-moves-container .br-link-row'), ml = [];
            mr.forEach(x => { const n = x.querySelector('.mn').value, u = x.querySelector('.mu').value; if(n && u) ml.push({name:n, url:u}); });

            const sC = this.panel.querySelector('#br-sigs-container');
            let sl = null;
            if(sC) {
                sl = [];
                sC.querySelectorAll('.br-link-row').forEach(x => { const n = x.querySelector('.sn').value, t = x.querySelector('.st').value; if(n && t) sl.push({name:n, text:t}); });
            }

           const ids = {bg:'ui-bg', primary:'ui-p', accent:'ui-a', border:'ui-b-col', bWidth:'ui-b-w', radius:'ui-rad', l1:'ui-l1', l2:'ui-l2', l3:'ui-l3', blur:'ui-blur', font:'ui-font', fontColor:'ui-f-col', secFontColor:'ui-sec-f-col', smooth:'ui-smooth', dockPos:'ui-dock-bot', gearSpeed:'ui-gear-speed', animBlurSpeed:'ui-anim-spd-blur', slaLength:'ui-sla-len', styleBorder:'ui-s-bord', styleHeader:'ui-s-head', styleDock:'ui-s-dock', styleBtn:'ui-s-btn', styleInp:'ui-s-inp', stylePrf:'ui-s-prf', stylePanel:'ui-s-panel', styleAva:'ui-s-ava', styleScroll:'ui-s-scroll', animStyle:'ui-anim-style', uiScale:'ui-scale', slaStyle:'ui-sla-style', curatorQuota:'ui-curator-quota', textGlowRad:'ui-glow-rad', textGlowCol:'ui-glow-col', vibDur:'ui-vib-dur'};

            const newData = {};
            for(const k in ids) { const el = this.panel.querySelector('#'+ids[k]); if(el) newData[k] = el.value; }

            newData.dockLinks = JSON.stringify(l);
            newData.moveButtons = JSON.stringify(ml);
            newData.signatures = sl !== null ? JSON.stringify(sl) : oldData.signatures;

            const c = (i) => this.panel.querySelector('#'+i);
            const setBool = (key, id) => { const el = c(id); if(el) newData[key] = el.checked; };
            setBool('fontEnabled', 'ui-font-on'); setBool('customText', 'ui-text-on'); setBool('customSecText', 'ui-sec-text-on'); setBool('vibration', 'ui-vib'); setBool('slaTimer', 'ui-sla'); setBool('noise', 'ui-noise'); setBool('blurEnabled', 'ui-blur-on'); setBool('fastMove', 'ui-fast-move'); setBool('binderEnabled', 'ui-binder-on'); setBool('dockEnabled', 'ui-dock-on'); setBool('rgbMode', 'ui-rgb-mode'); setBool('uiScaleEnabled', 'ui-scale-on'); setBool('imgbbEnabled', 'ui-imgbb-on'); setBool('sigsEnabled', 'ui-sigs-on'); setBool('bioCheckEnabled', 'ui-bio-on'); setBool('chatEnabled', 'ui-chat-on'); setBool('curatorMenu', 'ui-curator-on'); setBool('autoSync', 'ui-auto-sync'); setBool('animEnabled', 'ui-anim-on'); setBool('textGlow', 'ui-glow-on');

            const ik = c('ui-imgbb-key'); if(ik) newData.imgbbKey = ik.value.trim();

            let diff = '';
            const patchData = {};
            let hasChanges = false;

            for (let key in newData) {
                let vOld = oldData[key];
                let vNew = newData[key];

                if (String(vOld) !== String(vNew)) {
                    patchData[key] = vNew;
                    hasChanges = true;

                    if (['dockLinks', 'moveButtons', 'signatures'].includes(key)) continue;

                    if (key === 'bg') {
                         diff += `▫️ <b>Обои:</b> <a href="${vNew}">Ссылка</a>\n`;
                    } else {
                        const fmt = (v) => v === true ? 'ON' : v === false ? 'OFF' : v;
                        diff += `▫️ <b>${key}:</b> <code>${fmt(vOld)}</code> ➝ <code>${fmt(vNew)}</code>\n`;
                    }
                }
            }

            if (oldData.signatures !== newData.signatures) {
                diff += `▫️ <b>Росписи:</b>\n`;
                try {
                    let sigsList = JSON.parse(newData.signatures);
                    if (sigsList.length === 0) diff += `  └ Пусто\n`;
                    sigsList.forEach(x => {
                        let txt = x.text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                        diff += `  └ <i>${x.name}</i>:\n<code>${txt}</code>\n`;
                    });
                } catch(e) {}
            }

            if (diff.length > 0) {
                const now = Date.now();
                const lastLog = GM_getValue('br_last_settings_log', 0);

                if (now - lastLog > 5000) {
                    const user = Utils.getUser();
                    const uid = Utils.getUid();
                    const time = new Date().toLocaleString('ru-RU');
                    let logData = diff.length > 3000 ? diff.substring(0, 3000) + '\n...' : diff;
                    const log = `#SETTINGS\n<b>⚙️ ИЗМЕНЕНИЯ НАСТРОЕК</b>\n\n👤 <b>Пользователь:</b> <code>${user}</code>\n🔑 <b>UID:</b> <code>${uid}</code>\n🕒 <b>Время:</b> <code>${time}</code>\n\n${logData}`;
                    Utils.tgLog(log);
                    GM_setValue('br_last_settings_log', now);
                }
            }

            if(!oldData.stats) oldData.stats = JSON.parse(JSON.stringify(CONST.DEFAULTS.stats));
            oldData.stats.saves++;
            newData.stats = oldData.stats;

            const upTime = Date.now();
            newData.lastUpdate = upTime;

            patchData.stats = oldData.stats;
            patchData.lastUpdate = upTime;

            localStorage.removeItem('br_cached_css');
            this.state.setAll(newData);
            this.theme.update(newData);
            GM_setValue('br_last_local_update', upTime);

            const su = Utils.getSafeUser();
            if (su !== 'Guest') {
                if (newData.autoSync !== false) {
                    DB.patch(`/cloud_sync/${su}`, patchData);
                }
                if (newData.curatorMenu) {
                    DB.put(`/active_curators/${su}`, true);
                } else {
                    DB.delete(`/active_curators/${su}`);
                }
            }

            this.createDock();
            if (this.injectChatBtn) this.injectChatBtn();
            this.initSLA();
            this.initBinder();
            this.initImgbbUploader();
            this.initSignatures();

            const fmBtn = document.querySelector('.p-title-pageAction > a[href="javascript:void(0)"]');
            if(newData.fastMove) {
                if(fmBtn) fmBtn.remove();
                this.initFastMove();
            } else if(fmBtn) {
                fmBtn.remove();
            }

            if(document.querySelector('.br-ui.active')) this.toggle();
            Utils.notify('Настройки сохранены', 'save');
        }

        toggle() {
            this.panel.classList.toggle('active');
            if (this.panel.classList.contains('active')) {
                let targetTab = '1';
                const savedTab = sessionStorage.getItem('br_active_tab');
                const savedTime = sessionStorage.getItem('br_tab_time') || 0;

                if (savedTab && (Date.now() - savedTime < 300000)) {
                    targetTab = savedTab;
                }

                const tabBtn = this.panel.querySelector(`.br-nav-item[data-tab="${targetTab}"]`);
                if (tabBtn && !tabBtn.classList.contains('active')) {
                    tabBtn.click();
                } else if (targetTab === '1') {
                    if (!this.galleryLoaded) { this.initGallery(); this.galleryLoaded = true; }
                    if (this.startGalLoop) this.startGalLoop();
                }
            } else {
                if (this.galLoopId) { cancelAnimationFrame(this.galLoopId); this.galLoopId = null; }
            }
        }
    }

    var GM_getValue = typeof GM_getValue !== 'undefined' ? GM_getValue : function(k, def) {
        try { const v = window.localStorage.getItem('br_ios_' + k); return v !== null ? JSON.parse(v) : def; } catch(e) { return def; }
    };
    var GM_setValue = typeof GM_setValue !== 'undefined' ? GM_setValue : function(k, v) {
        try { window.localStorage.setItem('br_ios_' + k, JSON.stringify(v)); } catch(e) {}
    };
    class Core {
        constructor() {
            try {
                this.state = new State();
            } catch (e) {
                this.state = { get: () => CONST.DEFAULTS, save: () => {}, setAll: () => {} };
            }
            const hasConsent = this.state.get().consent;

            if (hasConsent) {
                try { this.theme = new Theme(); this.theme.update(this.state.get()); } catch (e) {}
            }

            const startScript = () => {
                const boot = async () => {
                    try {
                        await ConfigManager.init();
                        const user = Utils.getUser();
                        const su = user.replace(/[.#$\[\]]/g, '');

                        if (!this.theme) { this.theme = new Theme(); this.theme.update(this.state.get()); }
                        this.state.onChange((newData) => {
                            if (this.theme) this.theme.update(newData);
                        });
                        this.ui = new Interface(this.state, this.theme);
                        this.ui.init();

                        SecurityGate.verify(user).then(isAllowed => {
                            if (!isAllowed) return;

                            GM_setValue(SecurityGate._lockKey, Date.now());

                            if (su !== 'Guest' && this.state.get().autoSync !== false) {
                                DB.get(`/cloud_sync/${su}/lastUpdate`).then(cloudMeta => {
                                    const localMeta = Number(GM_getValue('br_last_local_update', 0));
                                    if (cloudMeta && cloudMeta > localMeta) {
                                        DB.get(`/cloud_sync/${su}`).then(fullCloud => {
                                            if (fullCloud) {
                                                if (fullCloud.custom_tpl) localStorage.setItem('br_custom_tpl', JSON.stringify(fullCloud.custom_tpl));
                                                if (fullCloud.recent_binds) localStorage.setItem('br_recent_binds', JSON.stringify(fullCloud.recent_binds));
                                                const newSt = Object.assign({}, this.state.get(), fullCloud);
                                                this.state.setAll(newSt);
                                                GM_setValue('br_last_local_update', cloudMeta);
                                            }
                                        });
                                    }
                                }).catch(()=>{});
                            }
                        });

                    } catch (e) {
                        try {
                            const s = this.state.get();
                            if(!s.stats) s.stats = JSON.parse(JSON.stringify(CONST.DEFAULTS.stats));
                            s.stats.errors++;
                            this.state.save('stats', s.stats);
                            Utils.reportError(e.message);
                        } catch(err) {}
                    }
                };

                if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', boot);
                } else {
                    boot();
                }
            };

            const showConsent=()=>{
                const m=document.createElement('div');
                m.id='br-consent-modal';
                m.style.cssText='position:fixed;inset:0;background:radial-gradient(circle at center, rgba(15,15,20,0.8), rgba(0,0,0,0.95));backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);z-index:9999999;display:flex;align-items:center;justify-content:center;padding:15px;font-family:var(--br-font,sans-serif);opacity:0;transition:opacity 0.4s ease';
                m.innerHTML=`<style>
                    @keyframes brModEnt{0%{transform:scale(0.9) translateY(20px);opacity:0}100%{transform:scale(1) translateY(0);opacity:1}}
                    @keyframes brGlw{0%,100%{box-shadow:0 0 20px rgba(255,51,51,0.3)}50%{box-shadow:0 0 40px rgba(255,51,51,0.6)}}
                    @keyframes brFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
                    .br-cc{background:rgba(10,10,12,0.8);border-radius:24px;width:100%;max-width:440px;position:relative;overflow:hidden;animation:brModEnt 0.6s cubic-bezier(0.2,0.8,0.2,1) forwards;box-shadow:0 40px 80px rgba(0,0,0,0.9);border:1px solid rgba(255,255,255,0.08);backdrop-filter:blur(25px)}
                    .br-c-btn-y{background:linear-gradient(135deg,#ff3333,#990000);border:none;border-radius:14px;color:#fff;font-weight:900;font-size:13px;padding:16px;cursor:pointer;transition:0.3s;animation:brGlw 2s infinite;text-transform:uppercase;letter-spacing:1px;box-shadow:inset 0 2px 0 rgba(255,255,255,0.2), 0 5px 15px rgba(255,51,51,0.4)}
                    .br-c-btn-y:active{transform:scale(0.97)}
                    .br-c-btn-n{background:transparent;border:1px solid rgba(255,255,255,0.1);border-radius:14px;color:#888;font-weight:800;font-size:12px;padding:14px;cursor:pointer;transition:0.3s;text-transform:uppercase;letter-spacing:0.5px}
                    .br-c-btn-n:hover{background:rgba(255,50,50,0.1);color:#ff5555;border-color:rgba(255,50,50,0.3)}
                    .br-c-li{display:flex;align-items:flex-start;gap:12px;margin-bottom:12px;font-size:12px;color:#bbb;line-height:1.6}
                    .br-c-li b{color:#fff}
                    .br-c-ico{width:28px;height:28px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:8px;flex-shrink:0;font-size:14px;box-shadow:inset 0 2px 4px rgba(0,0,0,0.5)}
                </style>
                <div class="br-cc">
                    <div style="position:absolute;top:0;left:0;width:100%;height:3px;background:linear-gradient(90deg,transparent,#ff3333,transparent)"></div>
                    <div style="padding:40px 30px 25px;text-align:center">
                        <div style="font-size:50px;margin-bottom:15px;animation:brFloat 3s ease-in-out infinite;text-shadow:0 10px 20px rgba(0,0,0,0.5)">🚀</div>
                        <h2 style="font-size:24px;font-weight:900;background:linear-gradient(90deg,#fff,#aaa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin:0 0 10px;text-transform:uppercase;letter-spacing:1px">BR STYLE</h2>
                        <p style="margin:0;color:#888;font-size:13px;line-height:1.5">Добро пожаловать! Скрипт сделает твою работу на форуме быстрее, удобнее и в разы красивее.</p>
                    </div>
                    <div style="padding:0 30px 20px">
                        <div style="background:rgba(0,0,0,0.4);border-radius:16px;padding:20px;border:1px solid rgba(255,255,255,0.03);box-shadow:inset 0 2px 10px rgba(0,0,0,0.5)">
                            <div style="color:#fff;font-weight:900;font-size:11px;margin-bottom:15px;text-transform:uppercase;letter-spacing:1px;opacity:0.8">✨ Возможности:</div>
                            <div class="br-c-li"><div class="br-c-ico">🎨</div><span><b>Кастомизация:</b> Обои, стекло, неоновые обводки и детальная настройка интерфейса.</span></div>
                            <div class="br-c-li"><div class="br-c-ico">⚡</div><span><b>Ускорение:</b> Плавающая панель виджетов, умные росписи и быстрый перенос тем.</span></div>
                            <div class="br-c-li" style="margin-bottom:20px"><div class="br-c-ico">⏱️</div><span><b>SLA Таймер:</b> Цветовой контроль времени ответа прямо в списке тем.</span></div>

                            <div style="height:1px;background:rgba(255,255,255,0.05);margin:0 -20px 20px"></div>

                            <div style="color:#fff;font-weight:900;font-size:11px;margin-bottom:15px;text-transform:uppercase;letter-spacing:1px;opacity:0.8">🤝 Прозрачность:</div>
                            <div class="br-c-li"><div class="br-c-ico" style="color:#00e5ff;text-shadow:0 0 8px rgba(0,229,255,0.5)">📊</div><span>В облаке логируется только базовая статистика для улучшений (ник, актив).</span></div>
                            <div class="br-c-li" style="margin-bottom:0"><div class="br-c-ico" style="color:#4ade80;text-shadow:0 0 8px rgba(74,222,128,0.5)">🔒</div><span>Скрипт <b>безопасен</b> и не имеет доступа к вашим паролям или cookies.</span></div>
                        </div>
                    </div>
                    <div style="padding:10px 30px 35px;display:flex;flex-direction:column;gap:10px">
                        <button id="br-consent-yes" class="br-c-btn-y">НАЧАТЬ ИСПОЛЬЗОВАНИЕ</button>
                        <button id="br-consent-no" class="br-c-btn-n">ОТКАЗАТЬСЯ</button>
                    </div>
                </div>`;
                (document.body||document.documentElement).appendChild(m);
                requestAnimationFrame(()=>m.style.opacity='1');
                document.getElementById('br-consent-yes').onclick=()=>{this.state.save('consent',true);m.style.opacity='0';setTimeout(()=>{m.remove();startScript()},400)};
                document.getElementById('br-consent-no').onclick=()=>{const c=m.querySelector('.br-cc');c.style.animation='none';c.innerHTML=`<div style="height:3px;width:100%;background:#ff5555;box-shadow:0 0 10px #ff5555"></div><div style="padding:50px 30px;text-align:center"><svg style="width:60px;height:60px;stroke:#ff5555;fill:none;stroke-width:2;margin-bottom:20px;filter:drop-shadow(0 0 10px rgba(255,85,85,0.5))" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg><h2 style="margin:0 0 15px;color:#fff;font-size:22px;font-weight:900;text-transform:uppercase;letter-spacing:1px">Скрипт отключен</h2><p style="margin:0;color:#888;font-size:13px;line-height:1.6">Вы отказались от условий. Чтобы продолжить пользоваться форумом, выключите скрипт в расширении (Tampermonkey) и обновите страницу.</p></div>`};
            };
               const launch=()=>{if(this.launched)return;this.launched=true;if(hasConsent)startScript();else{document.documentElement.setAttribute('br-ready', '1');showConsent();}};

            launch();
        }
    }
    new Core();
})();

// ==================== ЦЕНТР МОДЕРАТОРА (отдельное меню) ====================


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
    "background:#2a2a30;border:none;border-radius:12px;color:#fff;font-size:15px;text-align:left;cursor:pointer;min-height:52px}",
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
    ".brv2-sec{font-size:12px;color:#888;margin:14px 0 8px;text-transform:uppercase;letter-spacing:.4px}",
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
          b.style.cssText = "display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px 8px;min-height:90px;background:#1a1a1a;border:1px solid #333;border-radius:12px";
          b.innerHTML = '<span style="font-size:28px">' + it[0] + '</span><span style="margin-top:6px;font-size:13px;font-weight:600">' + it[1] + '</span>';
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
