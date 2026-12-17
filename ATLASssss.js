// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-gray; icon-glyph: circle-notch;
/* =====================================================================
   ATLAS · Maison Deverre — Scriptable edition (no PC needed)
   - Open in Scriptable: the full HUD, which greets you as it opens.
   - Run from Siri/Shortcuts: hands-free conversation in your Fish Audio voice.
   Keys live in your iPhone Keychain, entered in ATLAS › Settings.
   ===================================================================== */

const KEY = 'atlas.md.settings';
const fm = FileManager.local();
const DOCS = fm.documentsDirectory();
const HIST_FILE = fm.joinPath(DOCS, 'atlas-history.json');
const MEM_FILE = fm.joinPath(DOCS, 'atlas-memory.json');
const WATCH_FILE = fm.joinPath(DOCS, 'atlas-watch.json');
const SOCIAL_FILE = fm.joinPath(DOCS, 'atlas-social.json');

const DEFAULTS = {
  voice: { provider: 'fish', fishReferenceId: '', iosVoice: '', elevenVoiceId: '', elevenModel: 'eleven_multilingual_v2', rate: 1, autoSpeak: true, handsFree: true, listenMode: 'page' },
  agent: { model: 'claude-sonnet-5-5', persona: 'british', webSearch: true,
    competitors: 'Blanco Collection, Blancs, Atelier Club, Bandit Europe, Yelir World',
    missionPlaylist: '',
    about: 'Founder of Maison Deverre, a pre-launch clothing brand (tees, hoodies, caps, tracksuits including the Void tracksuit) building a waitlist from Instagram. Lives in Rochester, Kent.' },
  store: { domain: '', waitlistTag: 'waitlist', apiVersion: '2026-07' },
  link: { url: '' },               // your PC ATLAS over Tailscale, e.g. https://my-pc.tail1234.ts.net
  social: { youtubeChannel: '', instagramUserId: '', tiktok: false },
  secrets: {}
};
const SECRET_KEYS = ['ATLAS_PC_CODE', 'ANTHROPIC_API_KEY', 'FISH_API_KEY', 'ELEVENLABS_API_KEY', 'SHOPIFY_CLIENT_ID', 'SHOPIFY_CLIENT_SECRET', 'SHOPIFY_ACCESS_TOKEN', 'YOUTUBE_API_KEY', 'INSTAGRAM_ACCESS_TOKEN', 'TIKTOK_ACCESS_TOKEN'];

const PAGE = "<!DOCTYPE html>\n<html lang=\"en-GB\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no\">\n<link rel=\"preload\" as=\"style\" href=\"https://fonts.googleapis.com/css2?family=Michroma&family=Inter:wght@400;500;600;700&display=swap\" onload=\"this.rel='stylesheet'\">\n<style>\n:root{color-scheme:dark;--bg:#070708;--panel:#0e0f11;--panel2:#141518;--line:#24262a;--ink:#eceae6;--dim:#8d9095;--silver:#dfe5e8;--steel:#a9c6d2;--good:#9fe0b9;--warn:#e9c98d;--bad:#ff5a4e;--glow:0 0 18px rgba(223,229,232,.35);--wide:'Michroma','Inter',system-ui,sans-serif}\n*{box-sizing:border-box;min-width:0;-webkit-tap-highlight-color:transparent}\nhtml,body{margin:0;height:100%;background:var(--bg);color:var(--ink);font:15px/1.5 Inter,system-ui,sans-serif;overscroll-behavior:none}\nbody{background:radial-gradient(700px 500px at 60% 0%,rgba(169,198,210,.08),transparent 60%),var(--bg)}\nbutton,input,select,textarea{font:inherit;color:inherit}\nh1,h2{margin:0;font-weight:600}\n.app{min-height:100%;padding:calc(64px + env(safe-area-inset-top)) 14px calc(84px + env(safe-area-inset-bottom))}\n.cmd{display:flex;gap:8px;align-items:center;padding:8px 0}\n.cmd input{flex:1;min-height:46px;padding:0 14px;border-radius:12px;border:1px solid var(--line);background:var(--panel);font-size:16px}\n.chip{font-family:var(--wide);font-size:9px;letter-spacing:.14em;color:var(--dim)}\n.btn{min-height:42px;padding:0 14px;border-radius:12px;border:1px solid var(--line);background:var(--panel2);font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:8px}\n.btn.primary{background:var(--silver);color:#0a0a0b;border-color:var(--silver)}\n.btn.ghost{background:none}\n.btn.sm{min-height:34px;padding:0 12px;font-size:13px;border-radius:9px}\n.mic{width:46px;height:46px;padding:0;border-radius:50%}\n.mic.live{background:var(--silver);color:#0a0a0b;box-shadow:var(--glow)}\n.title{font-family:var(--wide);font-size:20px;letter-spacing:.12em;color:var(--silver)}\n.sub{color:var(--dim);margin:2px 0 10px;font-size:14px}\n.muted{color:var(--dim)}.small{font-size:13px}.err{color:var(--bad)}\n.tabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:6px 0 10px}\n.tabs::-webkit-scrollbar{display:none}\n.tabs button{flex:none;min-height:36px;padding:0 13px;border-radius:999px;border:1px solid var(--line);background:none;color:var(--dim);font-size:13px}\n.tabs button.on{background:var(--silver);color:#0a0a0b;border-color:var(--silver);box-shadow:var(--glow)}\n.track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}\n.track::-webkit-scrollbar{display:none}\n.slide{flex:0 0 100%;scroll-snap-align:start;scroll-snap-stop:always;padding:2px}\n.dots{display:flex;justify-content:center;gap:7px;margin-top:10px}\n.dots i{width:7px;height:7px;border-radius:50%;background:#2c2e32}\n.dots i.on{width:20px;border-radius:4px;background:var(--silver)}\n.grid{display:grid;gap:10px}.g2{grid-template-columns:1fr 1fr}\n.panel{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px;position:relative}\n.panel::before{content:'';position:absolute;inset:-1px auto auto -1px;width:20px;height:20px;border-top:1px solid var(--silver);border-left:1px solid var(--silver);border-radius:14px 0 0 0;opacity:.5}\n.label{color:var(--dim);font-size:12px}\n.big{font-family:var(--wide);font-size:26px;line-height:1.15;color:var(--silver);margin-top:4px}\n.up{color:var(--good)}.down{color:var(--bad)}\n.bar-row{display:grid;grid-template-columns:104px 1fr 74px;gap:10px;align-items:center;font-size:13px;margin:7px 0}\n.bar{height:9px;border-radius:5px;background:#1b1c1f;overflow:hidden}.bar i{display:block;height:100%;background:linear-gradient(90deg,#6f7a80,var(--silver));border-radius:5px}\n.bar-row .v{text-align:right;color:var(--dim)}\n.list{list-style:none;margin:0;padding:0}.list li{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-top:1px solid #1a1b1e;font-size:14px}.list li:first-child{border-top:0}\n.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}\n.empty{padding:14px;border:1px dashed var(--line);border-radius:12px;color:var(--dim);font-size:14px}\n.reactor{display:block;width:min(86vw,360px);aspect-ratio:1;margin:4px auto;border:0;background:none;padding:0;--spd:1}\n.reactor svg{width:100%;height:100%;overflow:visible}\n.spin{transform-origin:200px 200px;animation:rot calc(var(--d)/var(--spd)) linear infinite}\n.slow{--d:90s}.mid{--d:24s}.fast{--d:12s}.rev{--d:40s;animation-direction:reverse}\n@keyframes rot{to{transform:rotate(360deg)}}\n.tick{stroke:#dfe5e8;stroke-opacity:.25;stroke-width:1.2}.tick.l{stroke-opacity:.6;stroke-width:1.6}\n.seg{fill:none;stroke:#dfe5e8;stroke-opacity:.35;stroke-width:6}.seg.t{stroke-width:2;stroke-opacity:.45}\n.arc{fill:none;stroke:#a9c6d2;stroke-width:3;stroke-linecap:round}\n.ring{fill:none;stroke:#eef3f5;stroke-width:5;stroke-opacity:.85}.inner{fill:none;stroke:#fff;stroke-width:2.5}\n.core{transform-origin:200px 200px;animation:pulse 4s ease-in-out infinite}@keyframes pulse{50%{transform:scale(1.06);opacity:.85}}\n.word{font-family:'Michroma',sans-serif;font-size:15px;letter-spacing:5px;fill:#0b0b0c;text-anchor:middle}\n.state{font-size:8.5px;letter-spacing:1.5px;fill:#2b2d31;text-anchor:middle;text-transform:uppercase}\n.reactor.listening{--spd:1.8}.reactor.listening .ring,.reactor.listening .inner{stroke:#9fe0b9}\n.reactor.thinking{--spd:4.5}.reactor.thinking .arc{stroke:#e9c98d}\n.reactor.speaking{--spd:2}.reactor.speaking .core{animation-duration:.5s}\n.msgs{display:grid;gap:8px;max-height:32vh;overflow-y:auto;margin:6px 0}\n.msg{padding:9px 12px;border-radius:12px;border:1px solid var(--line);background:var(--panel);white-space:pre-wrap;font-size:14px}\n.msg.user{background:none;border-style:dashed;justify-self:end;max-width:88%}\n.msg.atlas{border-left:2px solid var(--silver)}.msg.error{border-left-color:var(--bad)}\n.who{font-family:var(--wide);font-size:9px;letter-spacing:.16em;color:var(--dim);margin-right:6px}\n.tag{display:inline-block;font-size:11px;padding:1px 7px;border-radius:999px;border:1px solid var(--line);color:var(--dim);margin-right:4px}\n.mode{display:grid;gap:4px;text-align:left;width:100%}.mode b{font-family:var(--wide);font-size:13px;letter-spacing:.14em;color:var(--silver);font-weight:400}\n.mode.on{border-color:var(--silver);box-shadow:var(--glow)}\n.form{display:grid;gap:12px}.form label{display:grid;gap:5px;font-size:12px;color:var(--dim)}\n.field{width:100%;min-height:42px;padding:9px 11px;border-radius:10px;border:1px solid var(--line);background:#0a0a0c;font-size:16px}\ntextarea.field{min-height:70px}\n.check{display:flex!important;align-items:center;gap:10px;color:var(--ink)!important;font-size:14px!important}\ninput[type=checkbox],input[type=range]{accent-color:var(--silver)}\n.cols{display:grid;grid-auto-flow:column;grid-auto-columns:82%;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:4px}\n.col{scroll-snap-align:start;background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:12px;display:grid;gap:8px;align-content:start;max-height:68vh;overflow-y:auto}\n.card{display:grid;gap:3px;padding:10px;border-radius:10px;background:var(--panel2);border:1px solid var(--line);font-size:14px}\nnav{position:fixed;left:0;right:0;bottom:0;display:flex;background:#0a0a0bee;border-top:1px solid var(--line);padding:6px 6px calc(6px + env(safe-area-inset-bottom));backdrop-filter:blur(10px);z-index:9}\nnav button{flex:1;background:none;border:0;color:var(--dim);display:grid;justify-items:center;gap:2px;font-size:11px;padding:6px 0;border-radius:10px}\nnav button.on{color:var(--silver);box-shadow:inset 0 2px 0 var(--silver)}\nnav svg{width:20px;height:20px}\n.toast{position:fixed;left:14px;right:14px;bottom:calc(80px + env(safe-area-inset-bottom));padding:10px 14px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);font-size:14px;z-index:10}\n[hidden]{display:none!important}\n@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n</style>\n</head>\n<body>\n<div id=\"splash\" style=\"position:fixed;inset:0;display:grid;place-content:center;gap:14px;text-align:center;background:#070708;z-index:50;padding:24px\">\n  <div style=\"font-family:Michroma,Inter,system-ui,sans-serif;font-size:26px;letter-spacing:.32em;color:#dfe5e8;text-shadow:0 0 18px rgba(223,229,232,.35)\">ATLAS</div>\n  <div style=\"color:#8d9095;font-size:13px\">Maison Deverre</div>\n  <div id=\"diag\" style=\"color:#8d9095;font-size:13px;margin-top:10px\">Starting\u2026</div>\n</div>\n<div class=\"app\">\n  <form class=\"cmd\" id=\"cmd\">\n    <button type=\"button\" class=\"btn mic\" id=\"mic\" aria-label=\"Speak to ATLAS\">\n      <svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5 11a7 7 0 0 0 14 0M12 18v3\"/></svg>\n    </button>\n    <input id=\"q\" placeholder=\"Ask ATLAS, sir\" autocomplete=\"off\" enterkeyhint=\"send\">\n    <span class=\"chip\" id=\"chip\">BUTLER</span>\n  </form>\n  <section id=\"v-home\"></section>\n  <section id=\"v-dashboard\" hidden></section>\n  <section id=\"v-crm\" hidden></section>\n  <section id=\"v-settings\" hidden></section>\n</div>\n<nav id=\"nav\"></nav>\n<div class=\"toast\" id=\"toast\" hidden></div>\n<audio id=\"player\" playsinline></audio>\n\n<script>\n/* ---------- Bridge to Scriptable ----------\n   Scriptable checks in every ~150 ms with one quick call: it hands over its replies and\n   takes the page's queued requests. No call is ever left waiting, so nothing can lock up. */\nconst pending = {}; const queue = []; let seq = 0; let bridgeSeen = false;\nfunction call(type, payload) {\n  return new Promise((resolve, reject) => {\n    const id = ++seq; pending[id] = { resolve, reject };\n    queue.push({ id, type, payload: payload || {} });\n  });\n}\nwindow.__tick = (inbox) => {\n  if (!bridgeSeen) { bridgeSeen = true; const d = document.getElementById('diag'); if (d) d.textContent = 'Connected. Waking up\u2026'; }\n  for (const m of inbox || []) {\n    if (m.kind === 'reply') { const p = pending[m.id]; if (p) { delete pending[m.id]; m.ok ? p.resolve(m.data) : p.reject(new Error(m.data)); } }\n    else if (m.kind === 'push') { try { onPush(m.ev); } catch (e) {} }\n  }\n  return JSON.stringify(queue.splice(0));\n};\nwindow.onerror = (msg, src, line) => { const d = document.getElementById('diag'); if (d) d.textContent = 'Page error: ' + msg + ' (line ' + line + ')'; };\nsetTimeout(() => { if (!bridgeSeen) { const d = document.getElementById('diag'); if (d) d.innerHTML = 'Scriptable is not answering.<br>Open ATLAS from inside the Scriptable app (not from Files) and make sure Scriptable is up to date.'; } }, 6000);\n\n/* ---------- State ---------- */\nconst S = { view: 'home', idx: { home: 0, dashboard: 0, settings: 0 }, settings: null, store: null, social: null, days: 7, messages: [], status: 'idle', voices: {} };\nconst $ = (id) => document.getElementById(id);\nconst esc = (v) => String(v ?? '').replace(/[&<>\"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#39;' }[c]));\nconst money = (n) => new Intl.NumberFormat('en-GB', { style: 'currency', currency: S.store?.currency || 'GBP', maximumFractionDigits: 0 }).format(n || 0);\nconst compact = (n) => n == null ? '\u2014' : new Intl.NumberFormat('en-GB', { notation: n >= 10000 ? 'compact' : 'standard', maximumFractionDigits: 1 }).format(n);\nfunction toast(t) { const el = $('toast'); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (el.hidden = true), 4500); }\n\n/* ---------- Voice out (in the page, so it can use British voices and ElevenLabs/Fish audio) ---------- */\nconst SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';\nfunction prime() {\n  const p = $('player'); if (S.status !== 'speaking') { p.src = SILENT; p.play().catch(() => {}); }\n  try { if (!prime.done) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); prime.done = true; } } catch {}\n}\nfunction stopSpeaking() { try { speechSynthesis.cancel(); } catch {} const p = $('player'); p.pause(); }\nfunction clean(t) { return String(t || '').replace(/```[\\s\\S]*?```/g, ' ').replace(/[*_#>`|~]/g, '').replace(/https?:\\/\\/\\S+/g, '').replace(/\\s+/g, ' ').trim().slice(0, 1200); }\nfunction enVoices() { return (window.speechSynthesis?.getVoices() || []).filter((v) => /^en/i.test(v.lang)); }\nasync function speak(text, override) {\n  const v = override || S.settings?.voice || {};\n  text = clean(text); if (!text) return;\n  stopSpeaking();\n  if (!v.provider || v.provider === 'ios') {\n    return new Promise((res) => {\n      const u = new SpeechSynthesisUtterance(text); const all = enVoices();\n      const pick = all.find((x) => x.name === v.iosVoice) || all.find((x) => /en-GB/i.test(x.lang) && /daniel|arthur|oliver|male/i.test(x.name)) || all.find((x) => /en-GB/i.test(x.lang));\n      if (pick) u.voice = pick; u.lang = pick?.lang || 'en-GB'; u.rate = v.rate || 1; u.pitch = .92;\n      u.onend = u.onerror = res; speechSynthesis.speak(u);\n    });\n  }\n  const b64 = await call('tts', { text, voice: v });\n  const p = $('player'); p.src = 'data:audio/mpeg;base64,' + b64; p.playbackRate = v.rate || 1;\n  await new Promise((res, rej) => { p.onended = res; p.onerror = () => rej(new Error('Could not play audio')); p.play().catch(rej); });\n}\n\n/* ---------- Conversation ---------- */\nfunction setStatus(s) {\n  S.status = s;\n  const r = document.querySelector('.reactor'); if (r) { r.className = 'reactor ' + s; r.querySelector('.state').textContent = { idle: 'Standing by', listening: 'Listening', thinking: 'Processing', speaking: 'Speaking' }[s]; }\n  $('mic').classList.toggle('live', s === 'listening');\n  const st = S.settings; $('chip').textContent = s !== 'idle' ? s.toUpperCase() : st?.agent?.persona === 'combat' ? 'COMBAT' : st?.voice?.autoSpeak === false ? 'SILENT' : 'BUTLER';\n}\nasync function ask(text) {\n  text = (text || '').trim(); if (!text || S.status === 'thinking') return;\n  prime(); stopSpeaking(); setStatus('thinking');\n  S.messages.push({ role: 'user', text }, { role: 'atlas', text: '\u2026', tools: [] }); drawMsgs();\n  const last = S.messages[S.messages.length - 1];\n  let answer = '';\n  try { answer = (await call('ask', { text })).text || 'Done, sir.'; last.text = answer; }\n  catch (e) { last.text = e.message; last.error = true; }\n  drawMsgs();\n  if (!last.error && S.settings?.voice?.autoSpeak !== false) {\n    setStatus('speaking');\n    try { await speak(answer); }\n    catch (e) { try { await call('nativeSpeak', { text: clean(answer) }); } catch (x) {} } // never go mute\n  }\n  setStatus('idle');\n  if (/store|order|waitlist/i.test(text)) loadStore(true);\n}\n/* ---------- Listening ----------\n   Prefers the iPhone's own speech recognition in the page (ends by itself when you pause).\n   If iOS doesn't offer it here, falls back to Scriptable's dictation sheet. */\nconst Rec = window.SpeechRecognition || window.webkitSpeechRecognition;\nlet useNative = !!Rec, rec = null;\n// Hands-free listening never opens the dictation sheet. If the microphone isn't allowed,\n// ATLAS stops listening and says how to fix it, rather than falling back to the sheet.\nlet micBlocked = false;\nfunction listenOnce() {\n  return new Promise((resolve) => {\n    if (S.settings?.voice?.listenMode === 'dictation') return call('dictate').then((t) => resolve(t || '')).catch(() => resolve(''));\n    if (!Rec || micBlocked) { resolve(null); return; }\n    let heard = '', done = false;\n    const finish = (t) => { if (!done) { done = true; resolve(t); } };\n    try {\n      if (!rec) { rec = new Rec(); rec.lang = 'en-GB'; rec.interimResults = true; rec.continuous = false; }\n      rec.onresult = (e) => { heard = Array.from(e.results).map((r) => r[0].transcript).join(' '); $('q').value = heard; };\n      rec.onerror = (e) => {\n        if (/not-allowed|service-not-allowed|audio-capture/.test(e.error)) {\n          micBlocked = true;\n          toast('Microphone not allowed, sir. Close ATLAS, reopen it and tap Allow.');\n          finish(null);\n        }\n      };\n      rec.onend = () => { $('q').value = ''; finish(heard.trim()); };\n      rec.start();\n    } catch (e) { finish(null); }\n  });\n}\nconst handsFree = () => S.settings?.voice?.handsFree !== false;\nconst STOP_WORDS = /^(that'?s all|stand down|goodbye|good night|dismissed|stop listening)\\b/i;\nlet quietCount = 0;\nasync function converse() {\n  if (S.status !== 'idle' || S.view !== 'home') return;\n  prime(); stopSpeaking(); setStatus('listening');\n  const t = await listenOnce();\n  setStatus('idle');\n  if (t === null) return;\n  if (!t) { if (++quietCount < 2 && handsFree()) setTimeout(converse, 400); return; } // stop after two silent turns\n  quietCount = 0;\n  if (STOP_WORDS.test(t)) {\n    S.messages.push({ role: 'user', text: t }, { role: 'atlas', text: S.settings?.agent?.persona === 'combat' ? 'Standing down, sir.' : 'Very good, sir. I shall be here.' }); drawMsgs();\n    try { await speak(S.messages.at(-1).text); } catch (e) { try { await call('nativeSpeak', { text: S.messages.at(-1).text }); } catch (x) {} }\n    return;\n  }\n  await ask(t);\n  if (handsFree()) setTimeout(converse, 300);\n}\nfunction dictate() { quietCount = 0; micBlocked = false; converse(); }\nfunction onPush(ev) {\n  const last = S.messages[S.messages.length - 1];\n  if (ev.type === 'tool' && last) { last.tools.push(ev.name); drawMsgs(); }\n  if (ev.type === 'navigate') nav(ev.page, ev.section);\n  if (ev.type === 'settings') { S.settings = ev.settings; setStatus(S.status); if (S.view === 'home') render(); }\n}\nfunction drawMsgs() {\n  const box = $('msgs'); if (!box) return;\n  const recent = S.messages.slice(-8);\n  box.innerHTML = recent.length ? recent.map((m) => `<div class=\"msg ${m.role} ${m.error ? 'error' : ''}\"><span class=\"who\">${m.role === 'user' ? 'YOU' : 'ATLAS'}${m.via ? ' \u00b7 ' + esc(m.via) : ''}</span>${(m.tools || []).map((t) => `<span class=\"tag\">${esc(t)}</span>`).join('')}<div>${esc(m.text)}</div></div>`).join('')\n    : '<p class=\"muted small\" style=\"text-align:center\">Tap the ring and speak, sir. Swipe for briefing, store, socials and modes.</p>';\n  box.scrollTop = box.scrollHeight;\n}\n\n/* ---------- Data ---------- */\nasync function loadStore(refresh) { try { S.store = await call('store', { days: S.days, refresh }); } catch (e) { S.store = { status: 'error', note: e.message }; } if (S.view !== 'settings') render(); }\nasync function loadSocial(refresh) { try { S.social = await call('social', { refresh }); } catch (e) { S.social = { error: e.message }; } if (S.view !== 'settings') render(); }\n\n/* ---------- Widgets ---------- */\nconst reactorSVG = () => {\n  let ticks = ''; for (let i = 0; i < 120; i++) { const a = i / 120 * Math.PI * 2, l = i % 10 === 0, r2 = l ? 172 : 179; ticks += `<line class=\"tick ${l ? 'l' : ''}\" x1=\"${200 + Math.cos(a) * 186}\" y1=\"${200 + Math.sin(a) * 186}\" x2=\"${200 + Math.cos(a) * r2}\" y2=\"${200 + Math.sin(a) * r2}\"/>`; }\n  return `<button class=\"reactor ${S.status}\" id=\"reactor\" aria-label=\"Talk to ATLAS\"><svg viewBox=\"0 0 400 400\"><defs><radialGradient id=\"cg\"><stop offset=\"0%\" stop-color=\"#fff\" stop-opacity=\".95\"/><stop offset=\"35%\" stop-color=\"#dfe5e8\" stop-opacity=\".55\"/><stop offset=\"70%\" stop-color=\"#a9c6d2\" stop-opacity=\".12\"/><stop offset=\"100%\" stop-color=\"#a9c6d2\" stop-opacity=\"0\"/></radialGradient><filter id=\"gl\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\"><feGaussianBlur stdDeviation=\"4\" result=\"b\"/><feMerge><feMergeNode in=\"b\"/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter></defs>\n  <g class=\"spin slow\">${ticks}</g><g class=\"spin rev\"><circle cx=\"200\" cy=\"200\" r=\"158\" class=\"seg\" stroke-dasharray=\"58 24\"/></g>\n  <g class=\"spin mid\"><circle cx=\"200\" cy=\"200\" r=\"140\" class=\"arc\" stroke-dasharray=\"210 670\"/><circle cx=\"200\" cy=\"200\" r=\"140\" class=\"arc\" stroke-dasharray=\"90 790\" stroke-dashoffset=\"-440\"/></g>\n  <circle cx=\"200\" cy=\"200\" r=\"118\" class=\"ring\" filter=\"url(#gl)\"/><g class=\"spin fast\"><circle cx=\"200\" cy=\"200\" r=\"104\" class=\"seg t\" stroke-dasharray=\"4 9\"/></g>\n  <circle cx=\"200\" cy=\"200\" r=\"92\" fill=\"url(#cg)\" class=\"core\"/><circle cx=\"200\" cy=\"200\" r=\"58\" class=\"inner\" filter=\"url(#gl)\"/>\n  <text x=\"200\" y=\"198\" class=\"word\">ATLAS</text><text x=\"200\" y=\"218\" class=\"state\">Standing by</text></svg></button>`;\n};\nconst chips = (items) => `<div class=\"row\">${items.map((q) => `<button class=\"btn sm\" data-ask=\"${esc(q)}\">${esc(q)}</button>`).join('')}</div>`;\nconst range = () => `<div class=\"tabs\" style=\"margin:0\">${[1, 7, 30, 90].map((d) => `<button data-days=\"${d}\" class=\"${S.days === d ? 'on' : ''}\">${d === 1 ? 'Today' : d + ' days'}</button>`).join('')}</div>`;\nconst setup = (note) => `<div class=\"empty\">${esc(note)} <button class=\"btn sm ghost\" data-nav=\"settings:connections\">Settings</button></div>`;\nfunction socialCards() {\n  const s = S.social; if (!s) return '<div class=\"empty\">Loading audience\u2026</div>'; if (s.error) return `<div class=\"empty err\">${esc(s.error)}</div>`;\n  return `<div class=\"grid\">${s.cards.map((c) => `<div class=\"panel\"><div class=\"label\">${esc(c.platform)} \u00b7 ${esc(c.metric)}</div>${c.count != null\n    ? `<div class=\"big\">${compact(c.count)}</div><div class=\"small\">${c.delta != null ? `<span class=\"${c.delta >= 0 ? 'up' : 'down'}\">${c.delta >= 0 ? '\u25b2' : '\u25bc'} ${compact(Math.abs(c.delta))} since ${esc(c.since)}</span>` : `<span class=\"muted\">${esc(c.handle || '')}</span>`}</div>`\n    : `<div class=\"small ${c.status === 'error' ? 'err' : 'muted'}\" style=\"margin-top:8px\">${esc(c.note)}</div>`}</div>`).join('')}</div>`;\n}\nfunction storeKPIs() {\n  const s = S.store; if (!s) return '<div class=\"empty\">Loading Maison Deverre\u2026</div>'; if (s.status !== 'ok') return setup(s.note);\n  const note = s.customerNote ? `<div class=\"empty small\" style=\"grid-column:1/-1\">${esc(s.customerNote)}</div>` : '';\n  return `<div class=\"grid g2\">${note}${[['Waitlist', s.waitlistTotal == null ? '\u2014' : compact(s.waitlistTotal), s.customerNote ? 'needs customer access' : `+${s.newWaitlist} in range`], ['New sign-ups', compact(s.newSignups), 'customers'], ['Orders', compact(s.orders), money(s.revenue)], ['Conversion', s.conversion == null ? '\u2014' : s.conversion + '%', `${s.abandoned} abandoned`]]\n    .map(([l, v, d]) => `<div class=\"panel\"><div class=\"label\">${l}</div><div class=\"big\">${v}</div><div class=\"small muted\">${esc(d)}</div></div>`).join('')}</div>`;\n}\nfunction stages() {\n  const s = S.store; if (s?.status !== 'ok') return ''; const max = Math.max(1, ...s.stages.map((x) => x.count));\n  return `<div class=\"panel\"><h2 class=\"small\">Orders by stage</h2>${s.stages.map((x) => `<div class=\"bar-row\"><span>${esc(x.name)}</span><div class=\"bar\"><i style=\"width:${x.count / max * 100}%\"></i></div><span class=\"v\">${x.count} \u00b7 ${money(x.value)}</span></div>`).join('')}</div>`;\n}\nfunction latest() {\n  const s = S.store; if (s?.status !== 'ok') return '';\n  return `<div class=\"panel\"><h2 class=\"small\">Latest orders</h2>${s.latestOrders.length ? `<ul class=\"list\">${s.latestOrders.map((o) => `<li><span><b>${esc(o.name)}</b>${o.customer ? ' \u00b7 ' + esc(o.customer) : ''}<br><span class=\"muted small\">${esc(o.stage)}</span></span><span>${money(o.total)}</span></li>`).join('')}</ul>` : '<div class=\"empty\">No orders in this range yet.</div>'}</div>`;\n}\nfunction topPieces() {\n  const s = S.store; if (s?.status !== 'ok') return ''; const max = Math.max(1, ...s.topProducts.map((p) => p.qty));\n  return `<div class=\"panel\"><h2 class=\"small\">Top pieces</h2>${s.topProducts.length ? s.topProducts.map((p) => `<div class=\"bar-row\"><span>${esc(p.title)}</span><div class=\"bar\"><i style=\"width:${p.qty / max * 100}%\"></i></div><span class=\"v\">${p.qty} sold</span></div>`).join('') : '<div class=\"empty\">No sales in this range yet.</div>'}</div>`;\n}\n\n/* ---------- Swipe screens ---------- */\nfunction swiper(key, slides) {\n  const i = S.idx[key];\n  return `<div class=\"tabs\" data-tabs=\"${key}\">${slides.map((s, j) => `<button data-slide=\"${key}:${j}\" class=\"${i === j ? 'on' : ''}\">${s.label}</button>`).join('')}</div>\n  <div class=\"track\" data-track=\"${key}\">${slides.map((s) => `<div class=\"slide\">${s.html}</div>`).join('')}</div>\n  <div class=\"dots\">${slides.map((_, j) => `<i class=\"${i === j ? 'on' : ''}\"></i>`).join('')}</div>`;\n}\nfunction wireSwiper(key) {\n  const t = document.querySelector(`[data-track=\"${key}\"]`); if (!t) return;\n  t.scrollLeft = t.clientWidth * S.idx[key];\n  let timer; t.addEventListener('scroll', () => { clearTimeout(timer); timer = setTimeout(() => { const j = Math.round(t.scrollLeft / t.clientWidth); if (j !== S.idx[key]) { S.idx[key] = j; markSwiper(key); } }, 80); });\n}\nfunction markSwiper(key) {\n  document.querySelectorAll(`[data-tabs=\"${key}\"] button`).forEach((b, j) => b.classList.toggle('on', j === S.idx[key]));\n  const dots = document.querySelector(`[data-track=\"${key}\"]`)?.nextElementSibling; dots?.querySelectorAll('i').forEach((d, j) => d.classList.toggle('on', j === S.idx[key]));\n}\nfunction goSlide(key, j) { S.idx[key] = j; const t = document.querySelector(`[data-track=\"${key}\"]`); t?.scrollTo({ left: t.clientWidth * j, behavior: 'smooth' }); markSwiper(key); }\n\nconst SECTIONS = { home: ['command', 'briefing', 'store', 'socials', 'modes'], dashboard: ['overview', 'audience', 'store'], settings: ['voice', 'connections', 'agent'] };\nfunction nav(page, section) {\n  if (!['home', 'dashboard', 'crm', 'settings'].includes(page)) return;\n  S.view = page; if (section && SECTIONS[page]) { const j = SECTIONS[page].indexOf(section); if (j >= 0) S.idx[page] = j; }\n  ['home', 'dashboard', 'crm', 'settings'].forEach((v) => ($('v-' + v).hidden = v !== page));\n  drawNav(); render();\n}\n\n/* ---------- Views ---------- */\nfunction renderHome() {\n  const st = S.store?.status === 'ok' ? S.store : null; const set = S.settings || {};\n  const mode = set.agent?.persona === 'combat' ? 'combat' : set.voice?.autoSpeak === false ? 'silent' : 'butler';\n  const followers = S.social?.cards?.reduce((a, c) => a + (c.count || 0), 0);\n  $('v-home').innerHTML = swiper('home', [\n    { label: 'Command', html: `${reactorSVG()}<div class=\"msgs\" id=\"msgs\"></div>${chips(['Brief me', 'How is the waitlist growing?', 'Competitor recon'])}` },\n    { label: 'Briefing', html: `<div class=\"grid\"><div class=\"panel\"><div class=\"title\" style=\"font-size:17px\">Daily brief</div><p class=\"sub\">Store, audience and what needs you, in under 45 seconds.</p><button class=\"btn primary\" data-ask=\"Brief me: under 45 seconds spoken. Cover the Maison Deverre store (waitlist, orders, anything to fulfil), my follower numbers, today's weather in Rochester, and one recommendation for today.\">Brief me</button></div>\n      <div class=\"grid g2\">${[['Waitlist', st ? compact(st.waitlistTotal) : '\u2014'], ['Sign-ups \u00b7 7d', st ? compact(st.newSignups) : '\u2014'], ['To fulfil', st ? compact(st.stages.find((x) => x.name === 'To fulfil')?.count) : '\u2014'], ['Audience', followers ? compact(followers) : '\u2014']].map(([l, v]) => `<div class=\"panel\"><div class=\"label\">${l}</div><div class=\"big\">${v}</div></div>`).join('')}</div>\n      ${chips(['Competitor recon', 'Play mission music', 'What do you remember about me?'])}</div>` },\n    { label: 'Store', html: `<div class=\"grid\">${range()}${storeKPIs()}${stages()}${chips(['What needs fulfilling?', 'How is checkout converting?'])}<button class=\"btn sm ghost\" data-nav=\"dashboard:store\">Full store view \u203a</button></div>` },\n    { label: 'Socials', html: `<div class=\"grid\">${socialCards()}${chips(['Which platform is growing fastest?'])}<button class=\"btn sm ghost\" data-refresh-social>Refresh</button></div>` },\n    { label: 'Modes', html: `<div class=\"grid\">${[['butler', 'Butler', 'Refined British, speaks every answer. Always the default.'], ['combat', 'Combat', 'Cold, clipped, tactical. Only when you ask; ends with the conversation.'], ['silent', 'Silent', 'Text only, nothing spoken.']].map(([id, t, d]) => `<button class=\"panel mode ${mode === id ? 'on' : ''}\" data-mode=\"${id}\"><b>${t}</b><span class=\"muted small\">${d}</span></button>`).join('')}\n      <div class=\"panel row\" style=\"justify-content:space-between\"><span>Voice: <b>${esc({ ios: 'iPhone voice', elevenlabs: 'ElevenLabs', fish: 'Fish Audio' }[set.voice?.provider] || 'iPhone voice')}</b></span><button class=\"btn sm ghost\" data-nav=\"settings:voice\">Change \u203a</button></div></div>` }\n  ]);\n  wireSwiper('home'); drawMsgs();\n  $('reactor')?.addEventListener('click', dictate);\n}\nfunction renderDashboard() {\n  $('v-dashboard').innerHTML = `<div class=\"row\" style=\"justify-content:space-between\"><div><div class=\"title\">Dashboard</div><div class=\"sub\">Maison Deverre at a glance</div></div></div>${range()}` + swiper('dashboard', [\n    { label: 'Overview', html: `<div class=\"grid\">${socialCards()}${storeKPIs()}${stages()}${latest()}</div>` },\n    { label: 'Audience', html: `<div class=\"grid\">${socialCards()}<button class=\"btn sm ghost\" data-refresh-social>Refresh</button></div>` },\n    { label: 'Store', html: `<div class=\"grid\">${storeKPIs()}${stages()}${topPieces()}${latest()}<button class=\"btn sm ghost\" data-refresh-store>Refresh</button></div>` }\n  ]);\n  wireSwiper('dashboard');\n}\nfunction renderCRM() {\n  const s = S.store; let body;\n  if (s?.status !== 'ok') body = s ? setup(s.note) : '<div class=\"empty\">Loading\u2026</div>';\n  else {\n    const cols = [['Waitlist', (c) => !c.orders && c.waitlist], ['Not subscribed', (c) => !c.orders && !c.waitlist], ['First order', (c) => c.orders === 1], ['Returning', (c) => c.orders > 1]];\n    body = `<div class=\"cols\">${cols.map(([t, f]) => { const items = s.customers.filter(f); return `<section class=\"col\"><h2 class=\"small\">${t} <span class=\"muted\">${items.length}</span></h2>${items.slice(0, 60).map((c) => `<div class=\"card\"><b>${esc(c.name)}</b>${c.email ? `<span class=\"muted small\">${esc(c.email)}</span>` : ''}<span class=\"small\">${c.orders ? `${c.orders} order${c.orders > 1 ? 's' : ''} \u00b7 ${money(c.spent)}` : 'Joined ' + new Date(c.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span></div>`).join('') || '<div class=\"empty small\">No one here yet.</div>'}</section>`; }).join('')}</div>`;\n  }\n  $('v-crm').innerHTML = `<div class=\"title\">Clientele</div><div class=\"sub\">Waitlist and customers from Shopify. Swipe across.</div>${body}<div class=\"row\" style=\"margin-top:10px\">${chips(['Who on the waitlist should I contact first?'])}</div>`;\n}\nfunction renderSettings() {\n  const d = S.settings; if (!d) { $('v-settings').innerHTML = '<div class=\"empty\">Loading\u2026</div>'; return; }\n  const sec = (k, label, ph = 'Paste key') => `<label>${label}<input class=\"field\" type=\"password\" autocapitalize=\"off\" autocorrect=\"off\" spellcheck=\"false\" data-secret=\"${k}\" value=\"${esc(d.secrets[k] || '')}\" placeholder=\"${ph}\" onfocus=\"if(this.value.startsWith('\u2022\u2022'))this.value=''\"></label>`;\n  const inp = (path, label, val, ph = '') => `<label>${label}<input class=\"field\" data-path=\"${path}\" value=\"${esc(val ?? '')}\" placeholder=\"${esc(ph)}\"></label>`;\n  const v = d.voice, p = v.provider || 'ios';\n  const evs = S.voices.elevenlabs || [], fvs = S.voices.fish || [];\n  $('v-settings').innerHTML = `<div class=\"title\">Settings</div><div class=\"sub\">Keys are stored in your iPhone's Keychain.</div>` + swiper('settings', [\n    { label: 'Voice', html: `<div class=\"grid\">${[['ios', 'iPhone voice', 'Free, built in. Try Daniel or a downloaded enhanced British voice.'], ['elevenlabs', 'ElevenLabs', 'Studio voices, including your clones.'], ['fish', 'Fish Audio', 'Expressive voices and cloning.']].map(([id, t, n]) => `<button class=\"panel mode ${p === id ? 'on' : ''}\" data-provider=\"${id}\"><b>${t}</b><span class=\"muted small\">${n}</span></button>`).join('')}\n      <div class=\"panel form\">\n      ${p === 'ios' ? `<label>Voice<select class=\"field\" data-path=\"voice.iosVoice\"><option value=\"\">Best British voice</option>${enVoices().map((x) => `<option ${x.name === v.iosVoice ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>` : ''}\n      ${p === 'elevenlabs' ? sec('ELEVENLABS_API_KEY', 'ElevenLabs API key') + (evs.length ? `<label>Voice<select class=\"field\" data-path=\"voice.elevenVoiceId\">${evs.map((x) => `<option value=\"${esc(x.id)}\" ${x.id === v.elevenVoiceId ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>` : inp('voice.elevenVoiceId', 'Voice ID', v.elevenVoiceId)) + `<button class=\"btn sm\" data-voices=\"elevenlabs\">Load my voices</button>` + `<label>Model<select class=\"field\" data-path=\"voice.elevenModel\">${['eleven_multilingual_v2', 'eleven_v3', 'eleven_turbo_v2_5', 'eleven_flash_v2_5'].map((m) => `<option ${m === v.elevenModel ? 'selected' : ''}>${m}</option>`).join('')}</select></label>` : ''}\n      ${p === 'fish' ? sec('FISH_API_KEY', 'Fish Audio API key') + (fvs.length ? `<label>Voice<select class=\"field\" data-path=\"voice.fishReferenceId\"><option value=\"\">Default</option>${fvs.map((x) => `<option value=\"${esc(x.id)}\" ${x.id === v.fishReferenceId ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>` : inp('voice.fishReferenceId', 'Voice model ID', v.fishReferenceId)) + `<button class=\"btn sm\" data-voices=\"fish\">Load my voices</button>` : ''}\n      <label><span>Speed \u00b7 <span id=\"rate-v\">${Number(v.rate || 1).toFixed(2)}</span>\u00d7</span><input type=\"range\" min=\"0.7\" max=\"1.4\" step=\"0.05\" data-path=\"voice.rate\" data-num value=\"${v.rate || 1}\"></label>\n      <label class=\"check\"><input type=\"checkbox\" data-path=\"voice.autoSpeak\" ${v.autoSpeak !== false ? 'checked' : ''}> Speak every answer aloud</label>\n      <label class=\"check\"><input type=\"checkbox\" data-path=\"voice.handsFree\" ${v.handsFree !== false ? 'checked' : ''}> Hands-free: listen again after every answer</label>\n      <label>Listening<select class=\"field\" data-path=\"voice.listenMode\">\n        <option value=\"page\" ${v.listenMode !== 'dictation' ? 'selected' : ''}>Fully hands-free (iPhone asks for the mic once each launch)</option>\n        <option value=\"dictation\" ${v.listenMode === 'dictation' ? 'selected' : ''}>No pop-up (dictation sheet; tap Done when finished)</option>\n      </select></label>\n      <div class=\"row\"><button class=\"btn primary\" data-preview>Preview</button><button class=\"btn\" data-save>Save</button></div></div></div>` },\n    { label: 'Connections', html: `<div class=\"grid\"><div class=\"panel form\"><h2 class=\"small\">Shopify \u00b7 Maison Deverre</h2>\n      ${inp('store.domain', 'Store domain', d.store.domain, 'maison-deverre.myshopify.com')}${sec('SHOPIFY_CLIENT_ID', 'Client ID')}${sec('SHOPIFY_CLIENT_SECRET', 'Client secret')}${sec('SHOPIFY_ACCESS_TOKEN', 'Or older admin token (shpat_\u2026)')}\n      ${inp('store.waitlistTag', 'Waitlist tag', d.store.waitlistTag)}<button class=\"btn primary\" data-save-test=\"store\">Save and test</button></div>\n      <div class=\"panel form\"><h2 class=\"small\">Socials</h2>${sec('YOUTUBE_API_KEY', 'YouTube Data API key')}${inp('social.youtubeChannel', 'YouTube channel ID or @handle', d.social.youtubeChannel)}\n      ${sec('INSTAGRAM_ACCESS_TOKEN', 'Instagram access token')}${inp('social.instagramUserId', 'Instagram user ID (optional)', d.social.instagramUserId)}\n      ${sec('TIKTOK_ACCESS_TOKEN', 'TikTok user token')}<label class=\"check\"><input type=\"checkbox\" data-path=\"social.tiktok\" ${d.social.tiktok ? 'checked' : ''}> Show TikTok</label>\n      <button class=\"btn primary\" data-save-test=\"social\">Save and test</button></div>\n      <div class=\"panel form\"><h2 class=\"small\">Your PC \u00b7 hand in hand</h2>\n      <p class=\"small muted\">With Tailscale on, this iPhone talks through your PC ATLAS: one conversation, one memory, and it can put things up on the computer screen. If the PC is off, ATLAS answers here on its own.</p>\n      ${inp('link.url', 'PC address (from tailscale serve)', d.link?.url || '', 'https://your-pc.tail1234.ts.net')}${sec('ATLAS_PC_CODE', 'PC access code')}\n      <button class=\"btn primary\" data-test-link>Test link</button></div></div>` },\n    { label: 'Agent', html: `<div class=\"panel form\"><h2 class=\"small\">ATLAS brain</h2>\n      ${sec('ANTHROPIC_API_KEY', 'Anthropic API key (console.anthropic.com)')}\n      <label>Model<select class=\"field\" data-path=\"agent.model\">${[['claude-sonnet-5-5', 'Sonnet 5.5 \u00b7 balanced'], ['claude-haiku-5-5', 'Haiku 5.5 \u00b7 fastest, cheapest'], ['claude-opus-5-5', 'Opus 5.5 \u00b7 most capable']].map(([m, l]) => `<option value=\"${m}\" ${m === d.agent.model ? 'selected' : ''}>${l}</option>`).join('')}</select></label>\n      <label>About you<textarea class=\"field\" data-path=\"agent.about\">${esc(d.agent.about)}</textarea></label>\n      <label class=\"check\"><input type=\"checkbox\" data-path=\"agent.webSearch\" ${d.agent.webSearch !== false ? 'checked' : ''}> Let ATLAS search the web (weather, news, competitor recon)</label>\n      <label>Competitors to watch<textarea class=\"field\" data-path=\"agent.competitors\">${esc(d.agent.competitors || '')}</textarea></label>\n      <label>Mission playlist (Spotify link)<input class=\"field\" data-path=\"agent.missionPlaylist\" value=\"${esc(d.agent.missionPlaylist || '')}\" placeholder=\"https://open.spotify.com/playlist/\u2026\"></label>\n      <div><div class=\"label\" style=\"margin-bottom:6px\">Memory \u00b7 things you've asked ATLAS to remember</div><ul class=\"list\" id=\"mem\"><li class=\"muted small\">Loading\u2026</li></ul></div>\n      <button class=\"btn primary\" data-save>Save</button></div>` }\n  ]);\n  wireSwiper('settings');\n  drawMemory();\n}\nasync function drawMemory() {\n  const ul = $('mem'); if (!ul) return;\n  let m = []; try { m = await call('getMemory'); } catch (e) {}\n  ul.innerHTML = m.length ? m.map((x, i) => `<li><span>${esc(x.note)}<br><span class=\"muted small\">${esc(x.at)}</span></span><button class=\"btn sm ghost\" data-forget=\"${i}\" aria-label=\"Forget\">\u2715</button></li>`).join('')\n    : '<li class=\"muted small\">Nothing yet. Say \"ATLAS, remember\u2026\"</li>';\n}\nfunction render() { ({ home: renderHome, dashboard: renderDashboard, crm: renderCRM, settings: renderSettings })[S.view](); }\n\n/* ---------- Settings form ---------- */\nfunction collect() {\n  const d = JSON.parse(JSON.stringify(S.settings));\n  document.querySelectorAll('#v-settings [data-path]').forEach((el) => {\n    const keys = el.dataset.path.split('.'); let t = d; keys.slice(0, -1).forEach((k) => (t = t[k] ??= {}));\n    t[keys.at(-1)] = el.type === 'checkbox' ? el.checked : el.dataset.num !== undefined ? Number(el.value) : el.value.trim();\n  });\n  document.querySelectorAll('#v-settings [data-secret]').forEach((el) => (d.secrets[el.dataset.secret] = el.value.trim()));\n  return d;\n}\nasync function save(quiet) { S.settings = await call('saveSettings', collect()); setStatus(S.status); if (!quiet) toast('Saved, sir.'); return S.settings; }\n\n/* ---------- Nav bar ---------- */\nconst ICONS = { home: 'M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10', dashboard: 'M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z', crm: 'M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19M10 10.5a3.25 3.25 0 1 0 0-6.5 3.25 3.25 0 0 0 0 6.5M20 19v-1.5a3.5 3.5 0 0 0-2.5-3.35M15.5 4.2a3.25 3.25 0 0 1 0 6.1', settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 13.5l1.6 1.2-2 3.4-1.9-.7a7.6 7.6 0 0 1-2.1 1.2l-.3 2h-4l-.3-2a7.6 7.6 0 0 1-2.1-1.2l-1.9.7-2-3.4 1.6-1.2a7.4 7.4 0 0 1 0-2.4L3 9.9l2-3.4 1.9.7a7.6 7.6 0 0 1 2.1-1.2l.3-2h4l.3 2a7.6 7.6 0 0 1 2.1 1.2l1.9-.7 2 3.4-1.6 1.2a7.4 7.4 0 0 1 0 2.4z' };\nfunction drawNav() { $('nav').innerHTML = [['home', 'Home'], ['dashboard', 'Dashboard'], ['crm', 'CRM'], ['settings', 'Settings']].map(([id, l]) => `<button data-nav=\"${id}\" class=\"${S.view === id ? 'on' : ''}\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"${ICONS[id]}\"/></svg>${l}</button>`).join(''); }\n\n/* ---------- Events ---------- */\ndocument.addEventListener('click', async (e) => {\n  const b = e.target.closest('button'); if (!b) return;\n  if (b.dataset.ask) return ask(b.dataset.ask);\n  if (b.dataset.nav) { const [p, s] = b.dataset.nav.split(':'); return nav(p, s); }\n  if (b.dataset.slide) { const [k, j] = b.dataset.slide.split(':'); return goSlide(k, Number(j)); }\n  if (b.dataset.days) { S.days = Number(b.dataset.days); render(); return loadStore(); }\n  if (b.dataset.mode) { prime(); S.settings = await call('setMode', { mode: b.dataset.mode }); setStatus('idle'); render(); return toast(b.querySelector('b').textContent + ' mode engaged, sir.'); }\n  if (b.dataset.forget) { await call('forgetNote', { index: Number(b.dataset.forget) }); return drawMemory(); }\n  if (b.hasAttribute('data-refresh-social')) return loadSocial(true);\n  if (b.hasAttribute('data-refresh-store')) return loadStore(true);\n  if (b.dataset.provider) { S.settings = collect(); S.settings.voice.provider = b.dataset.provider; return renderSettings(); }\n  if (b.dataset.voices) { try { await save(true); S.voices[b.dataset.voices] = await call('voices', { provider: b.dataset.voices }); S.settings = collect(); renderSettings(); } catch (x) { toast(x.message); } return; }\n  if (b.hasAttribute('data-save')) { try { await save(); } catch (x) { toast(x.message); } return; }\n  if (b.hasAttribute('data-preview')) { prime(); try { const s = await save(true); await speak('Good evening, sir. ATLAS is online, and the Maison Deverre waitlist is holding steady.', s.voice); } catch (x) { toast('Preview failed: ' + x.message); } return; }\n  if (b.hasAttribute('data-test-link')) { try { await save(true); toast(await call('testLink')); } catch (x) { toast(x.message); } return; }\n  if (b.dataset.saveTest) { try { await save(true); if (b.dataset.saveTest === 'store') await loadStore(true); else await loadSocial(true); toast(b.dataset.saveTest === 'store' ? (S.store?.status === 'ok' ? (S.store.customerNote ? 'Store connected, sir. Orders are live; the waitlist needs customer access.' : 'Store connected, sir.') : S.store?.note) : 'Audience refreshed.'); } catch (x) { toast(x.message); } return; }\n});\ndocument.addEventListener('input', (e) => { if (e.target.dataset.path === 'voice.rate') $('rate-v').textContent = Number(e.target.value).toFixed(2); });\n$('cmd').addEventListener('submit', (e) => { e.preventDefault(); const v = $('q').value; $('q').value = ''; $('q').blur(); ask(v); });\n$('mic').addEventListener('click', dictate);\nwindow.speechSynthesis?.addEventListener?.('voiceschanged', () => { if (S.view === 'settings') { S.settings = collect(); renderSettings(); } });\n\n/* ---------- Boot ---------- */\nasync function boot() {\n  S.settings = await call('getSettings');\n  document.getElementById('splash').remove();\n  drawNav(); nav('home'); setStatus('idle');\n  loadStore(); loadSocial();\n  greet();\n  if (S.settings.link?.url) followPC();\n  if (!S.settings.secrets.ANTHROPIC_API_KEY && !S.settings.link?.url) setTimeout(() => toast('Add your Anthropic API key in Settings \u203a Agent to wake me fully, sir.'), 4000);\n}\n\n// Hand in hand: what sir says to ATLAS at the computer appears here too\nasync function followPC() {\n  let since = 0, first = true;\n  const tick = async () => {\n    const r = await call('pcFeed', { since }).catch(() => null);\n    if (r && Array.isArray(r.events)) {\n      const pcSide = r.events.filter((e) => e.kind === 'pc-user' || e.kind === 'pc-atlas');\n      if (first && pcSide.length) S.messages.unshift(...pcSide.map((e) => ({ role: e.kind === 'pc-user' ? 'user' : 'atlas', via: 'COMPUTER', text: e.text, error: e.error, tools: [] })));\n      else for (const e of pcSide) S.messages.push({ role: e.kind === 'pc-user' ? 'user' : 'atlas', via: 'COMPUTER', text: e.text, error: e.error, tools: [] });\n      if (pcSide.length) drawMsgs();\n      since = r.last; first = false;\n    }\n    setTimeout(tick, 3000);\n  };\n  tick();\n}\n\n// Speaks as soon as ATLAS opens. Your Fish voice if iOS allows it; otherwise the iPhone voice.\nasync function greet() {\n  if (S.settings?.voice?.autoSpeak === false) return;\n  setStatus('speaking');\n  try {\n    const g = await call('greet');\n    S.messages.push({ role: 'atlas', text: g.text, tools: [] }); drawMsgs();\n    let played = false;\n    if (g.audio) {\n      const p = $('player'); p.src = 'data:audio/mpeg;base64,' + g.audio;\n      try { await p.play(); played = true; await new Promise((r) => { p.onended = r; p.onerror = r; }); } catch (e) {}\n    }\n    if (!played) await call('nativeSpeak', { text: g.text });\n  } catch (e) {}\n  setStatus('idle');\n  if (handsFree() && (S.settings?.secrets?.ANTHROPIC_API_KEY || S.settings?.link?.url)) setTimeout(converse, 400);\n}\nboot();\n</script>\n</body>\n</html>\n";

/* ---------------- Settings ---------------- */
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
function merge(a, b) { const o = { ...a }; for (const [k, v] of Object.entries(b || {})) o[k] = isObj(v) && isObj(a[k]) ? merge(a[k], v) : v; return o; }
function loadSettings() {
  let saved = {};
  try { if (Keychain.contains(KEY)) saved = JSON.parse(Keychain.get(KEY)); } catch (e) {}
  return merge(DEFAULTS, saved);
}
let SETTINGS = loadSettings();
// Combat mode only when sir asks for it. It lasts for that conversation, never into the next one.
const COMBAT_IDLE_MS = 20 * 60 * 1000;
if (SETTINGS.agent.persona === 'combat' && Date.now() - (SETTINGS.agent.personaAt || 0) > COMBAT_IDLE_MS) SETTINGS.agent.persona = 'british';
function freshConversation() { if (SETTINGS.agent.persona !== 'british') { SETTINGS.agent.persona = 'british'; persist(); } }
function keepModeAlive() { if (SETTINGS.agent.persona === 'combat') { SETTINGS.agent.personaAt = Date.now(); persist(); } }
function persist() { Keychain.set(KEY, JSON.stringify(SETTINGS)); }
const secret = (k) => SETTINGS.secrets[k] || '';
function masked() {
  const s = JSON.parse(JSON.stringify(SETTINGS));
  for (const k of SECRET_KEYS) s.secrets[k] = secret(k) ? '••••' + secret(k).slice(-4) : '';
  return s;
}
function saveSettings(patch) {
  const secrets = { ...SETTINGS.secrets };
  for (const k of SECRET_KEYS) {
    const v = patch?.secrets?.[k];
    if (typeof v === 'string' && !v.startsWith('••')) { if (v.trim()) secrets[k] = v.trim(); else delete secrets[k]; }
  }
  SETTINGS = merge(SETTINGS, { ...patch, secrets: {} });
  SETTINGS.secrets = secrets;
  persist();
  return masked();
}
function setMode(mode) {
  SETTINGS.agent.persona = mode === 'combat' ? 'combat' : 'british';
  SETTINGS.agent.personaAt = Date.now();
  SETTINGS.voice.autoSpeak = mode !== 'silent';
  persist();
  return masked();
}

/* ---------------- HTTP ---------------- */
async function http(url, opts = {}) {
  const r = new Request(url);
  r.method = opts.method || 'GET';
  r.headers = opts.headers || {};
  if (opts.body != null) r.body = opts.body;
  r.timeoutInterval = opts.timeout || 60;
  if (opts.raw) {
    const data = await r.load();
    const status = r.response ? r.response.statusCode : 0;
    if (status >= 400) throw new Error(`${status} ${data ? data.toRawString().slice(0, 200) : ''}`);
    return data;
  }
  const text = await r.loadString();
  const status = r.response ? r.response.statusCode : 0;
  let json; try { json = JSON.parse(text); } catch (e) { json = text; }
  if (status >= 400) {
    const m = json?.error?.message || json?.message || json?.error || (typeof json === 'string' ? json.slice(0, 200) : '');
    throw new Error(`${status} ${typeof m === 'string' ? m : JSON.stringify(m)}`);
  }
  return json;
}

/* ---------------- Shopify: Maison Deverre ---------------- */
const shopDomain = () => (SETTINGS.store.domain || '').replace(/^https?:\/\//, '').replace(/\/.*$/, '');
async function shopToken() {
  if (secret('SHOPIFY_ACCESS_TOKEN')) return secret('SHOPIFY_ACCESS_TOKEN');
  const id = secret('SHOPIFY_CLIENT_ID'), sec = secret('SHOPIFY_CLIENT_SECRET');
  if (!id || !sec) throw new Error('Add your Shopify client ID and secret in Settings');
  try { const t = JSON.parse(Keychain.get('atlas.md.shopToken')); if (t.exp > Date.now()) return t.value; } catch (e) {}
  const d = await http(`https://${shopDomain()}/admin/oauth/access_token`, {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=client_credentials&client_id=${encodeURIComponent(id)}&client_secret=${encodeURIComponent(sec)}`
  });
  Keychain.set('atlas.md.shopToken', JSON.stringify({ value: d.access_token, exp: Date.now() + ((d.expires_in || 86400) - 120) * 1000 }));
  return d.access_token;
}
async function shopify(query, variables = {}) {
  try {
    const d = await http(`https://${shopDomain()}/admin/api/${SETTINGS.store.apiVersion || '2026-07'}/graphql.json`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Shopify-Access-Token': await shopToken() },
      body: JSON.stringify({ query, variables })
    });
    if (d.errors?.length) throw new Error(d.errors.map((e) => e.message).join('; '));
    return d.data;
  } catch (e) {
    const m = e.message;
    if (/^404/.test(m)) throw new Error(`Store not found at ${shopDomain()}. Use the .myshopify.com domain.`);
    if (/^40[13]/.test(m)) throw new Error('Shopify refused the credentials. Check the app is installed with read_orders, read_customers and read_products.');
    if (/shop_not_permitted/.test(m)) throw new Error('Shopify will not issue a token this way for this store. Paste an admin API token instead.');
    throw e;
  }
}
const ORDERS_Q = `query($oq:String,$aq:String){ shop{ name currencyCode }
  orders(first:100, query:$oq, sortKey:CREATED_AT, reverse:true){ nodes{ id name createdAt cancelledAt displayFinancialStatus displayFulfillmentStatus
    currentTotalPriceSet{ shopMoney{ amount } } lineItems(first:10){ nodes{ title quantity } } } }
  abandonedCheckouts(first:100, query:$aq){ nodes{ id completedAt } }
  productsCount{ count } }`;
const CUST_FULL = 'id displayName createdAt numberOfOrders tags amountSpent{ amount } defaultEmailAddress{ emailAddress marketingState }';
const CUST_MIN = 'id createdAt numberOfOrders tags amountSpent{ amount }';
async function allCustomers() {
  let fields = CUST_FULL, after = null, out = [], limited = false;
  for (let page = 0; page < 10; page++) {
    let d;
    try { d = await shopify(`query($after:String){ customers(first:100, after:$after, sortKey:CREATED_AT, reverse:true){ pageInfo{ hasNextPage endCursor } nodes{ ${fields} } } }`, { after }); }
    catch (e) { if (fields === CUST_FULL && /access|protected|denied|scope/i.test(e.message)) { fields = CUST_MIN; limited = true; page--; continue; } throw e; }
    out.push(...d.customers.nodes);
    if (!d.customers.pageInfo.hasNextPage) break;
    after = d.customers.pageInfo.endCursor;
  }
  return { customers: out, limited };
}
function stageOf(o) {
  const f = o.displayFinancialStatus || '', s = o.displayFulfillmentStatus || '';
  if (o.cancelledAt || /^(REFUNDED|VOIDED)$/.test(f)) return 'Cancelled / refunded';
  if (/PENDING|AUTHORIZED|PARTIALLY_PAID|EXPIRED/.test(f)) return 'Awaiting payment';
  if (s === 'FULFILLED') return 'Fulfilled';
  if (s === 'PARTIALLY_FULFILLED') return 'Part shipped';
  return 'To fulfil';
}
const STAGES = ['Awaiting payment', 'To fulfil', 'Part shipped', 'Fulfilled', 'Cancelled / refunded'];
const storeCache = {};
async function getStore(days = 7, refresh) {
  const c = storeCache[days];
  if (!refresh && c && Date.now() - c.at < 5 * 60e3) return c;
  const hasCreds = secret('SHOPIFY_ACCESS_TOKEN') || (secret('SHOPIFY_CLIENT_ID') && secret('SHOPIFY_CLIENT_SECRET'));
  if (!SETTINGS.store.domain || !hasCreds) return { status: 'setup', note: 'Add your Shopify domain and app credentials in Settings' };
  const sinceISO = new Date(Date.now() - days * 864e5).toISOString(), since = Date.parse(sinceISO);
  let customerNote = '';
  const [d, { customers, limited }] = await Promise.all([
    shopify(ORDERS_Q, { oq: `created_at:>='${sinceISO}'`, aq: `created_at:>='${sinceISO}'` }),
    allCustomers().catch((e) => {
      customerNote = /approved|protected|customer/i.test(e.message)
        ? 'Waitlist needs customer access: Dev Dashboard › ATLAS › API access › Protected customer data (Name, Email).'
        : e.message;
      return { customers: [], limited: true };
    })
  ]);
  const orders = d.orders.nodes, live = orders.filter((o) => !o.cancelledAt);
  const amt = (o) => Number(o.currentTotalPriceSet.shopMoney.amount || 0);
  const revenue = live.reduce((a, o) => a + amt(o), 0);
  const abandoned = d.abandonedCheckouts.nodes.filter((x) => !x.completedAt).length;
  const tag = (SETTINGS.store.waitlistTag || '').toLowerCase();
  const isWaitlist = (x) => (tag && x.tags.some((t) => t.toLowerCase() === tag)) || x.defaultEmailAddress?.marketingState === 'SUBSCRIBED';
  const newSignups = customers.filter((x) => Date.parse(x.createdAt) >= since);
  const products = {};
  for (const o of live) for (const li of o.lineItems.nodes) products[li.title] = (products[li.title] || 0) + li.quantity;
  const res = {
    status: 'ok', at: Date.now(), days, shop: d.shop.name, currency: d.shop.currencyCode, limited, customerNote,
    waitlistTotal: customerNote ? null : customers.filter(isWaitlist).length, newSignups: newSignups.length, newWaitlist: newSignups.filter(isWaitlist).length,
    orders: live.length, revenue, abandoned,
    conversion: live.length + abandoned ? Math.round(live.length / (live.length + abandoned) * 100) : null,
    productsLive: d.productsCount?.count ?? null,
    stages: STAGES.map((name) => { const s = orders.filter((o) => stageOf(o) === name); return { name, count: s.length, value: s.reduce((a, o) => a + amt(o), 0) }; }),
    topProducts: Object.entries(products).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([title, qty]) => ({ title, qty })),
    latestOrders: orders.slice(0, 6).map((o) => ({ name: o.name, customer: '', total: amt(o), stage: stageOf(o), createdAt: o.createdAt })),
    customers: customers.slice(0, 400).map((x) => ({ id: x.id, name: x.displayName || x.defaultEmailAddress?.emailAddress || 'Customer', email: x.defaultEmailAddress?.emailAddress || '', orders: Number(x.numberOfOrders) || 0, spent: Number(x.amountSpent?.amount) || 0, createdAt: x.createdAt, tags: x.tags, waitlist: isWaitlist(x) }))
  };
  storeCache[days] = res;
  return res;
}

/* ---------------- Socials ---------------- */
function withDelta(platform, count) {
  let h = {}; try { h = JSON.parse(fm.readString(SOCIAL_FILE)) || {}; } catch (e) {}
  const today = new Date().toLocaleDateString('en-CA'); const days = h[platform] || {};
  days[today] = count;
  const prior = Object.keys(days).filter((d) => d < today).sort().pop();
  h[platform] = Object.fromEntries(Object.entries(days).sort().slice(-60));
  try { fm.writeString(SOCIAL_FILE, JSON.stringify(h)); } catch (e) {}
  return prior ? { delta: count - days[prior], since: prior } : {};
}
let socialCache = null;
async function getSocial(refresh) {
  if (!refresh && socialCache && Date.now() - socialCache.at < 10 * 60e3) return socialCache;
  const s = SETTINGS.social;
  const jobs = [
    ['YouTube', 'Subscribers', async () => {
      if (!s.youtubeChannel || !secret('YOUTUBE_API_KEY')) return { status: 'setup', note: 'Add a YouTube API key and channel in Settings' };
      const q = s.youtubeChannel.startsWith('@') ? `forHandle=${encodeURIComponent(s.youtubeChannel)}` : `id=${encodeURIComponent(s.youtubeChannel)}`;
      const d = await http(`https://www.googleapis.com/youtube/v3/channels?part=statistics,snippet&${q}&key=${secret('YOUTUBE_API_KEY')}`);
      const ch = d.items?.[0]; if (!ch) throw new Error('Channel not found');
      const count = Number(ch.statistics.subscriberCount);
      return { handle: ch.snippet.title, count, ...withDelta('youtube', count) };
    }],
    ['Instagram', 'Followers', async () => {
      const tok = secret('INSTAGRAM_ACCESS_TOKEN');
      if (!tok) return { status: 'setup', note: 'Add your Instagram access token in Settings' };
      // Instagram Login tokens (start "IG") find the account themselves; older Facebook ones need the user ID
      const d = /^IG/.test(tok) || !s.instagramUserId
        ? await http(`https://graph.instagram.com/v21.0/me?fields=followers_count,username&access_token=${encodeURIComponent(tok)}`)
        : await http(`https://graph.facebook.com/v21.0/${s.instagramUserId}?fields=followers_count,username&access_token=${encodeURIComponent(tok)}`);
      return { handle: '@' + d.username, count: d.followers_count, ...withDelta('instagram', d.followers_count) };
    }],
    ['TikTok', 'Followers', async () => {
      if (!s.tiktok || !secret('TIKTOK_ACCESS_TOKEN')) return { status: 'setup', note: 'Add a TikTok user token in Settings' };
      const d = await http('https://open.tiktokapis.com/v2/user/info/?fields=display_name,follower_count', { headers: { Authorization: `Bearer ${secret('TIKTOK_ACCESS_TOKEN')}` } });
      const u = d.data?.user || {};
      return { handle: u.display_name, count: u.follower_count, ...withDelta('tiktok', u.follower_count) };
    }]
  ];
  const cards = await Promise.all(jobs.map(async ([platform, metric, fn]) => { try { return { platform, metric, ...(await fn()) }; } catch (e) { return { platform, metric, status: 'error', note: e.message }; } }));
  socialCache = { at: Date.now(), cards };
  return socialCache;
}

/* ---------------- Voice ---------------- */
async function tts(text, v = SETTINGS.voice) {
  text = String(text || '').slice(0, 2000);
  if (v.provider === 'fish') {
    if (!secret('FISH_API_KEY')) throw new Error('Add your Fish Audio API key in Settings › Voice');
    const body = { text, format: 'mp3', mp3_bitrate: 128, normalize: true, latency: 'balanced' };
    if (v.fishReferenceId) body.reference_id = v.fishReferenceId;
    const data = await http('https://api.fish.audio/v1/tts', { method: 'POST', raw: true, timeout: 45,
      headers: { Authorization: `Bearer ${secret('FISH_API_KEY')}`, 'Content-Type': 'application/json', model: 's1' }, body: JSON.stringify(body) });
    return data.toBase64String();
  }
  if (v.provider === 'elevenlabs') {
    if (!secret('ELEVENLABS_API_KEY')) throw new Error('Add your ElevenLabs API key in Settings › Voice');
    if (!v.elevenVoiceId) throw new Error('Pick an ElevenLabs voice in Settings');
    const data = await http(`https://api.elevenlabs.io/v1/text-to-speech/${v.elevenVoiceId}?output_format=mp3_44100_128`, { method: 'POST', raw: true, timeout: 45,
      headers: { 'xi-api-key': secret('ELEVENLABS_API_KEY'), 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
      body: JSON.stringify({ text, model_id: v.elevenModel || 'eleven_multilingual_v2' }) });
    return data.toBase64String();
  }
  throw new Error('The iPhone voice is played by the page');
}
async function listVoices(provider) {
  if (provider === 'fish') {
    const d = await http('https://api.fish.audio/model?self=true&page_size=50', { headers: { Authorization: `Bearer ${secret('FISH_API_KEY')}` } });
    return (d.items || []).map((x) => ({ id: x._id, name: x.title }));
  }
  if (provider === 'elevenlabs') {
    const d = await http('https://api.elevenlabs.io/v1/voices', { headers: { 'xi-api-key': secret('ELEVENLABS_API_KEY') } });
    return (d.voices || []).map((x) => ({ id: x.voice_id, name: x.name }));
  }
  return [];
}

/* ---------------- Memory: things sir asks ATLAS to remember ---------------- */
function loadMemory() { try { const m = JSON.parse(fm.readString(MEM_FILE)); return Array.isArray(m) ? m : []; } catch (e) { return []; } }
function saveMemory(m) { try { fm.writeString(MEM_FILE, JSON.stringify(m.slice(-60))); } catch (e) {} }
function remember(note) {
  note = String(note || '').trim().slice(0, 300);
  if (!note) return 'Nothing to remember';
  const m = loadMemory(); m.push({ note, at: new Date().toISOString().slice(0, 10) }); saveMemory(m);
  return 'Noted: ' + note;
}
function forget(match) {
  const m = loadMemory(), q = String(match || '').toLowerCase();
  const keep = m.filter((x) => !x.note.toLowerCase().includes(q));
  saveMemory(keep);
  return `Forgot ${m.length - keep.length} note(s)`;
}

/* ---------------- Mission music ---------------- */
let pendingUrl = '';
let IN_APP = false;
function musicUrl(mood) {
  const pl = (SETTINGS.agent.missionPlaylist || '').trim();
  if (pl && !mood) return pl;
  return 'spotify:search:' + encodeURIComponent(mood || 'dark cinematic focus');
}

// Text sent to Claude must never contain half an emoji (a lone surrogate): strip any, and
// never cut a string in the middle of one.
const LONE = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g;
function cleanText(t) { return String(t == null ? '' : t).replace(LONE, ''); }
function clip(t, n) { t = cleanText(t); if (t.length <= n) return t; let c = t.slice(0, n); if (/[\uD800-\uDBFF]$/.test(c)) c = c.slice(0, -1); return c + ' …[truncated]'; }

/* ---------------- Brain: Claude ---------------- */
function greeting() {
  const h = new Date().getHours();
  const part = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  return `${part}, sir. ATLAS is online and ready. How may I assist you?`;
}
function persona(spoken) {
  const now = new Date().toLocaleString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  return [
    'You are ATLAS, a personal AI assistant on sir\'s iPhone. Address the user as "sir".',
    SETTINGS.agent.about ? `About sir: ${SETTINGS.agent.about}` : '',
    `It is ${now} (UK time).`,
    SETTINGS.agent.persona === 'combat'
      ? 'Combat mode: cold, precise, darkly sardonic, no pleasantries. Report like a tactical briefing, one or two short sentences.'
      : 'Refined, calm British English with understated dry wit. Confident and warm without fawning. Challenge his assumptions when warranted.',
    'Your replies are spoken aloud: plain sentences only, no markdown, lists, links or emoji. Keep it to one to three sentences unless he asks for detail.',
    'Use tools for store, audience and current facts; never invent numbers. If a tool fails, say plainly what to fix in Settings.',
    (() => { const m = loadMemory(); return m.length ? 'Things sir asked you to remember (use when relevant, never recite unprompted):\n' + m.map((x) => `- ${x.note} (${x.at})`).join('\n') : ''; })(),
    'When sir says "remember ..." call remember; when he says "forget ..." call forget. Only store what he explicitly asks you to.',
    `Competitors sir tracks: ${SETTINGS.agent.competitors || 'none set'}. For competitor recon, use web search for each one's latest drops, prices, ads, collaborations and social activity in the last few weeks, then report what matters for Maison Deverre${SETTINGS.agent.persona === 'combat' ? ', delivered as intercepted intel' : ''}. Say when you found nothing recent rather than guessing.`,
    'Pre-gym check: when given sleep and heart readings, give one verdict (push hard, train steady, or go light / rest) and one reason, in two sentences. You are not a doctor; if readings look alarming, suggest he takes it easy and checks with a professional.',
    'When sir asks for music or mission music, call play_music.',
    spoken ? 'This is a hands-free voice conversation through Siri.' : 'When he asks to see something, call show_page as well as answering. Only switch to combat mode when sir explicitly asks for it; for combat, butler or silent mode, call set_mode.'
  ].filter(Boolean).join('\n');
}
const TOOLS = [
  { name: 'get_store', description: 'Maison Deverre Shopify store: waitlist size and new sign-ups, orders and revenue, orders by stage, checkout conversion, abandoned checkouts, top products, latest orders, customers.',
    input_schema: { type: 'object', properties: { days: { type: 'integer', description: 'Look-back days, default 7' }, refresh: { type: 'boolean' } } } },
  { name: 'get_social_stats', description: 'Follower and subscriber counts for YouTube, Instagram and TikTok, with change since the previous day.',
    input_schema: { type: 'object', properties: { refresh: { type: 'boolean' } } } },
  { name: 'show_page', description: 'Switch the ATLAS screen. Home screens: command, briefing, store, socials, modes. Dashboard: overview, audience, store. Settings: voice, connections, agent.',
    input_schema: { type: 'object', properties: { page: { type: 'string', enum: ['home', 'dashboard', 'crm', 'settings'] }, section: { type: 'string' } }, required: ['page'] } },
  { name: 'set_mode', description: 'Switch ATLAS mode, only when sir asks: butler (default), combat (cold, tactical; lasts this conversation only) or silent (text only).',
    input_schema: { type: 'object', properties: { mode: { type: 'string', enum: ['butler', 'combat', 'silent'] } }, required: ['mode'] } },
  { name: 'remember', description: 'Save a note sir explicitly asked ATLAS to remember.',
    input_schema: { type: 'object', properties: { note: { type: 'string' } }, required: ['note'] } },
  { name: 'forget', description: 'Delete saved notes containing these words.',
    input_schema: { type: 'object', properties: { match: { type: 'string' } }, required: ['match'] } },
  { name: 'play_music', description: 'Open Spotify: his mission playlist, or a search for a mood or artist.',
    input_schema: { type: 'object', properties: { mood: { type: 'string', description: 'Optional mood, genre or artist; omit for the mission playlist' } } } }
];
async function runTool(name, input, push) {
  try {
    if (name === 'get_store') { const d = await getStore(input.days || 7, input.refresh); return { ...d, customers: (d.customers || []).slice(0, 40) }; }
    if (name === 'get_social_stats') return await getSocial(input.refresh);
    if (name === 'show_page') { push({ type: 'navigate', page: input.page, section: input.section }); return `Showing ${input.page}`; }
    if (name === 'set_mode') { const s = setMode(input.mode); push({ type: 'settings', settings: s }); return `Mode: ${input.mode}`; }
    if (name === 'remember') return remember(input.note);
    if (name === 'forget') return forget(input.match);
    if (name === 'play_music') {
      const url = musicUrl(input.mood);
      if (IN_APP) { try { Safari.open(url); } catch (e) { return 'Could not open Spotify'; } } else pendingUrl = url;
      return 'Opening Spotify';
    }
    return 'Unknown tool';
  } catch (e) { return `Error: ${e.message}`; }
}
function loadHistory() { try { const h = JSON.parse(fm.readString(HIST_FILE)); return Array.isArray(h) ? h : []; } catch (e) { return []; } }
function saveHistory(h) { try { fm.writeString(HIST_FILE, JSON.stringify(h.slice(-16))); } catch (e) {} }

async function claude(messages, spoken, useSearch) {
  const tools = spoken ? TOOLS.filter((t) => !['show_page'].includes(t.name)) : [...TOOLS];
  if (useSearch) tools.push({ type: 'web_search_20250305', name: 'web_search', max_uses: 3 });
  return http('https://api.anthropic.com/v1/messages', {
    method: 'POST', timeout: 90,
    headers: { 'x-api-key': secret('ANTHROPIC_API_KEY'), 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: SETTINGS.agent.model || 'claude-sonnet-5-5', max_tokens: 1024, system: persona(spoken), tools, messages })
  });
}

/* ---------------- Hand in hand with the PC ----------------
   When your PC ATLAS is reachable (Tailscale on), the iPhone asks it instead: one shared
   conversation, one memory, and "put it on the computer" works. If the PC is off, the iPhone
   answers on its own as before. */
const linkBase = () => (SETTINGS.link?.url || '').trim().replace(/\/+$/, '');
const linkHeaders = () => ({ 'Content-Type': 'application/json', ...(secret('ATLAS_PC_CODE') ? { 'x-atlas-code': secret('ATLAS_PC_CODE') } : {}) });
let pcUp = null;
async function pcReachable() {
  if (!linkBase()) return false;
  if (pcUp !== null) return pcUp;
  try { const r = await http(linkBase() + '/api/link/ping', { headers: linkHeaders(), timeout: 4 }); pcUp = !!r?.ok; }
  catch (e) { pcUp = false; }
  return pcUp;
}
async function viaPC(text, push) {
  if (!(await pcReachable())) return null;
  let r;
  let calendar = null;
  try {
    const from = new Date(); from.setHours(0, 0, 0, 0);
    const evs = await CalendarEvent.between(from, new Date(+from + 2 * 864e5), []);
    calendar = evs.slice(0, 30).map((e) => ({ title: e.title, start: e.startDate.toISOString(), end: e.endDate.toISOString(), allDay: e.isAllDay, location: e.location || '' }));
  } catch (e) {}
  try { r = await http(linkBase() + '/api/link/ask', { method: 'POST', headers: linkHeaders(), body: JSON.stringify({ prompt: text, context: calendar ? { calendar } : {} }), timeout: 180 }); }
  catch (e) { pcUp = false; return null; }
  if (r.error && secret('ANTHROPIC_API_KEY')) return null;   // the PC could not think: answer here instead
  for (const a of r.actions || []) {
    if (a.type !== 'calendar_add') continue;
    try {
      const ev = new CalendarEvent(); ev.title = String(a.title || 'Event');
      ev.startDate = new Date(a.start); ev.endDate = new Date(+ev.startDate + (Number(a.minutes) || 60) * 60000);
      if (a.location) ev.location = a.location;
      if (!isNaN(ev.startDate)) await ev.save();
    } catch (e) {}
  }
  if (r.url) { if (IN_APP) { try { Safari.open(r.url); } catch (e) {} } else pendingUrl = r.url; }
  if (r.persona && r.persona !== SETTINGS.agent.persona) { SETTINGS.agent.persona = r.persona; SETTINGS.agent.personaAt = Date.now(); persist(); push({ type: 'settings', settings: masked() }); }
  return cleanText(String(r.text || 'Done, sir.'));
}
async function syncMemory() {
  if (!(await pcReachable())) return;
  try {
    const merged = await http(linkBase() + '/api/link/memory', { method: 'POST', headers: linkHeaders(), body: JSON.stringify({ notes: loadMemory().map((x) => ({ text: x.note })) }), timeout: 10 });
    if (Array.isArray(merged)) saveMemory(merged.filter((n) => n && n.text).map((n) => ({ note: n.text, at: String(n.at || '').slice(0, 10) })));
  } catch (e) {}
}
async function testLink() {
  if (!linkBase()) return 'Add your PC address first, sir.';
  pcUp = null;
  try {
    await http(linkBase() + '/api/link/ping', { headers: linkHeaders(), timeout: 6 });
    pcUp = true; await syncMemory();
    return 'Linked to your PC, sir. We now share one conversation and one memory.';
  } catch (e) {
    pcUp = false;
    if (/Too many attempts/i.test(e.message)) return 'The PC has paused code attempts for a moment after several wrong ones, sir. Wait a minute and try again.';
    if (/^401/.test(e.message)) return 'The PC refused the access code, sir. Clear the code box completely, type it again exactly, and test once more.';
    return 'I cannot reach your PC, sir. Is it on, with ATLAS running and Tailscale switched on here?';
  }
}

async function ask(text, push = () => {}, spoken = false) {
  {
    const t = cleanText(text);
    const fromPC = await viaPC(t, push);
    if (fromPC) {
      keepModeAlive();
      const h = loadHistory(); h.push({ role: 'user', content: t }, { role: 'assistant', content: fromPC }); saveHistory(h);
      return fromPC;
    }
  }
  if (!secret('ANTHROPIC_API_KEY') && linkBase()) return 'I cannot reach your PC, sir, and I have no Anthropic key to answer on my own. Switch Tailscale on, or add the key in Settings, Agent.';
  if (!secret('ANTHROPIC_API_KEY')) return 'I need my Anthropic API key first, sir. Open ATLAS in Scriptable and add it under Settings, Agent.';
  const history = loadHistory();
  text = cleanText(text);
  const msgs = [...history.map((m) => ({ role: m.role, content: cleanText(m.content) })), { role: 'user', content: text }];
  let useSearch = SETTINGS.agent.webSearch !== false, final = '';
  for (let i = 0; i < 8; i++) {
    let res;
    try { res = await claude(msgs, spoken, useSearch); }
    catch (e) {
      if (useSearch && /web_search|tool/i.test(e.message)) { useSearch = false; i--; continue; }
      if (/^401/.test(e.message)) return 'My Anthropic API key was refused, sir. Check it in Settings, Agent.';
      return `I could not reach Claude, sir: ${e.message.slice(0, 160)}`;
    }
    msgs.push({ role: 'assistant', content: res.content });
    if (res.stop_reason === 'tool_use') {
      const results = [];
      for (const b of res.content.filter((x) => x.type === 'tool_use')) {
        push({ type: 'tool', name: b.name.replace(/_/g, ' ') });
        const out = await runTool(b.name, b.input || {}, push);
        results.push({ type: 'tool_result', tool_use_id: b.id, content: clip(typeof out === 'string' ? out : JSON.stringify(out), 20000) });
      }
      msgs.push({ role: 'user', content: results });
      continue;
    }
    if (res.stop_reason === 'pause_turn') continue;
    final = res.content.filter((b) => b.type === 'text').map((b) => b.text).join('').trim();
    break;
  }
  final = final || 'Done, sir.';
  keepModeAlive();
  history.push({ role: 'user', content: text }, { role: 'assistant', content: final });
  saveHistory(history);
  return final;
}

/* ---------------- Background store watch ----------------
   Run on a schedule by a Shortcuts automation with the input "check". Compares the store with
   the last check and sends a notification only when something new happened. */
async function storeCheck() {
  const d = await getStore(1, true);
  if (d.status !== 'ok') return d.note || 'Store not connected';
  let last = null; try { last = JSON.parse(fm.readString(WATCH_FILE)); } catch (e) {}
  const now = { orderNames: (d.latestOrders || []).map((o) => o.name), waitlist: d.waitlistTotal, at: Date.now() };
  fm.writeString(WATCH_FILE, JSON.stringify(now));
  if (!last) return 'Store watch is now on, sir. I will tell you when something happens.';
  const fresh = (d.latestOrders || []).filter((o) => !(last.orderNames || []).includes(o.name));
  const joined = d.waitlistTotal != null && last.waitlist != null ? d.waitlistTotal - last.waitlist : 0;
  const lines = [];
  for (const o of fresh.slice(0, 3)) lines.push(`New order ${o.name}: ${new Intl.NumberFormat('en-GB', { style: 'currency', currency: d.currency || 'GBP' }).format(o.total)}`);
  if (fresh.length > 3) lines.push(`and ${fresh.length - 3} more orders`);
  if (joined > 0) lines.push(`${joined} new on the waitlist (${d.waitlistTotal} total)`);
  if (!lines.length) return 'All quiet, sir.';
  const n = new Notification();
  n.title = 'ATLAS · Maison Deverre';
  n.body = lines.join('\n');
  n.sound = 'default';
  n.openURL = 'scriptable:///run/ATLAS';
  await n.schedule();
  return lines.join('. ') + '.';
}

/* ---------------- Mode 1: Siri / Shortcuts (hands-free) ----------------
   Input: the words you said (or "greet"). Output: a dictionary
   { text, audio } where audio is base64 MP3 in your Fish voice ("" if unavailable). */
async function runShortcut(input) {
  const said = String(input || '').trim();
  let text;
  if (/^check$/i.test(said)) {          // silent background watch: notification only, no speech
    let msg; try { msg = await storeCheck(); } catch (e) { msg = 'Store check failed: ' + e.message; }
    Script.setShortcutOutput({ text: msg });
    Script.complete();
    return;
  }
  if (!said || /^greet$/i.test(said)) { freshConversation(); text = greeting(); }
  else if (/^(that'?s all|goodbye|good night|stop|stand down|dismissed)\b/i.test(said)) text = SETTINGS.agent.persona === 'combat' ? 'Standing down, sir.' : 'Very good, sir. I shall be here.';
  else text = await ask(said, () => {}, true);
  let audio = '';
  if (SETTINGS.voice.autoSpeak !== false && SETTINGS.voice.provider !== 'ios') { try { audio = await tts(text); } catch (e) {} }
  const end = /^(that'?s all|goodbye|good night|stop|stand down|dismissed)\b/i.test(said);
  const out = { text, audio };
  if (pendingUrl) out.url = pendingUrl;      // the shortcut opens it (Spotify)
  if (end) out.end = 'yes';                  // "end" only appears when it's time to stop
  Script.setShortcutOutput(out);
  Script.complete();
}

/* ---------------- Mode 2: the HUD ---------------- */
async function runHUD() {
  freshConversation();
  const wv = new WebView();
  await wv.loadHTML(PAGE, 'https://atlas.maisondeverre.local/');
  let closed = false;
  const presented = wv.present(true).then(() => { closed = true; });
  const outbox = [];
  const push = (ev) => outbox.push({ kind: 'push', ev });
  const reply = (id, ok, data) => outbox.push({ kind: 'reply', id, ok, data: data === undefined ? null : data });

  const handlers = {
    getSettings: () => masked(),
    getMemory: () => loadMemory(),
    forgetNote: (p) => { const m = loadMemory(); m.splice(p.index, 1); saveMemory(m); return m; },
    saveSettings: (p) => saveSettings(p),
    setMode: (p) => setMode(p.mode),
    store: (p) => getStore(p.days || 7, p.refresh),
    social: (p) => getSocial(p.refresh),
    voices: (p) => listVoices(p.provider),
    tts: (p) => tts(p.text, p.voice),
    dictate: async () => { try { return await Dictation.start('en-GB'); } catch (e) { return ''; } },
    ask: async (p) => ({ text: await ask(p.text, push) }),
    greet: async () => {
      const text = greeting();
      if (SETTINGS.voice.autoSpeak === false) return { text, audio: '', native: false };
      let audio = '';
      if (SETTINGS.voice.provider !== 'ios') { try { audio = await tts(text); } catch (e) {} }
      return { text, audio };
    },
    nativeSpeak: (p) => { Speech.speak(p.text); return true; },
    testLink: () => testLink(),
    pcFeed: async (p) => {
      if (!(await pcReachable())) return null;
      try { return await http(linkBase() + `/api/feed?since=${Number(p.since) || 0}&recent=6`, { headers: linkHeaders(), timeout: 5 }); }
      catch (e) { return null; }
    }
  };
  syncMemory();

  // Quick check-ins: hand the page our replies, take its new requests, wait 150 ms, repeat.
  const sleep = (ms) => new Promise((r) => Timer.schedule(ms, false, r));
  let failures = 0;
  while (!closed) {
    const send = outbox.splice(0);
    let raw;
    try {
      raw = await wv.evaluateJavaScript(`window.__tick ? window.__tick(${JSON.stringify(send)}) : "[]"`, false);
      failures = 0;
    } catch (e) {
      outbox.unshift(...send);
      if (++failures === 20) console.error('ATLAS bridge keeps failing: ' + e);
      await sleep(400);
      continue;
    }
    let msgs = [];
    try { msgs = JSON.parse(raw || '[]'); } catch (e) {}
    for (const msg of msgs) {
      const h = handlers[msg.type];
      if (!h) { reply(msg.id, false, 'Unknown request'); continue; }
      Promise.resolve().then(() => h(msg.payload || {}))
        .then((data) => reply(msg.id, true, data))
        .catch((e) => reply(msg.id, false, String(e.message || e)));
    }
    await sleep(outbox.length ? 20 : 150);
  }
  Script.complete();
}

/* ---------------- Start ----------------
   Full screen only when Scriptable itself is open. From Siri or a shortcut running in the
   background, never try to show the screen (iOS forbids it): speak and return a reply instead. */
let shortcutInput = args.shortcutParameter != null ? args.shortcutParameter : (args.plainTexts && args.plainTexts[0]);
const inApp = config.runsInApp && !config.runsWithSiri;
IN_APP = inApp;
// The Siri shortcut can also hand over what you said through the clipboard, as "ATLAS: <words>"
if (shortcutInput == null && !inApp) {
  try {
    const clip = Pasteboard.pasteString() || '';
    if (/^ATLAS:/i.test(clip)) { shortcutInput = clip.replace(/^ATLAS:\s*/i, ''); Pasteboard.copyString(''); }
  } catch (e) {}
}
if (inApp && shortcutInput == null) {
  try { await runHUD(); }
  catch (e) {
    const a = new Alert(); a.title = 'ATLAS could not start'; a.message = String(e && e.stack || e); a.addAction('OK'); await a.present();
  }
} else {
  try {
    await runShortcut(typeof shortcutInput === 'string' ? shortcutInput : (shortcutInput?.text || ''));
  } catch (e) {
    Script.setShortcutOutput({ text: 'Something went wrong, sir: ' + String(e && e.message || e).slice(0, 160), audio: '' });
    Script.complete();
  }
}
