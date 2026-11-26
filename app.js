'use strict';
/* ===== utilidades ===== */
const $ = s => document.querySelector(s);
const ICONS = {
  mic: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/>',
  micoff: '<line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/>',
  head: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
  headoff: '<line x1="1" y1="1" x2="23" y2="23"/><path d="M3 18v-6a9 9 0 0 1 14.5-7.1M21 12v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
  screen: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
  cam: '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
  hang: '<path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="23" y1="1" x2="1" y2="23"/>',
  hash: '<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',
  vol: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
  send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
  menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
  full: '<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
};
const ico = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const EMO = { sorriso: '😄', rindo: '😂', coracao: '❤️', fogo: '🔥', joia: '👍', palmas: '👏', pensando: '🤔', choro: '😭', festa: '🎉', cool: '😎', susto: '😱', rip: '💀' };
const EMOJIS = '😀😂🤣😊😍😘😎🤩🥳😭😡😱🤔🙄😴🤯👍👎👏🙌🙏💪🔥⭐✨🎉🎮🎧🍕🍔🍺☕❤️💔💯✅❌👀💀🤝🫡🥲😅🤗😏🫠🤌🐱🐶🦄🌈⚡🚀🏆'.match(/\p{Extended_Pictographic}️?/gu);
const QUICK = ['👍', '😂', '❤️', '🔥', '😮', '🎉'];
const CMDS = [['/roll', 'Rola dados — /roll 2d6'], ['/flip', 'Cara ou coroa'], ['/8ball', 'Pergunte à bola 8'], ['/poll', '/poll "Pergunta" A | B | C'], ['/me', 'Ação em terceira pessoa'], ['/shrug', '¯\\_(ツ)_/¯'], ['/tableflip', '(╯°□°）╯︵ ┻━┻']];
const SWATCH = ['#ff7a3d', '#3de0b0', '#6ea8ff', '#c78bff', '#ff6b9a', '#f5c542', '#52d6e8', '#9be564'];

const S = {
  ws: null, me: null, ready: false, servers: {}, users: {}, online: new Set(), voice: {}, ice: [],
  cur: { server: null, channel: null }, lastCh: {}, msgs: {}, unread: {}, mention: {}, typing: {},
  voiceCh: null, muted: false, deaf: false, localStream: null, screenStream: null, camStream: null,
  peers: new Map(), tiles: new Map(), analysers: new Map(), speaking: new Set(), pinned: null, sbOpen: false,
  ac: null, stick: true, name: null,
};
const send = o => { if (S.ws?.readyState === 1) S.ws.send(JSON.stringify(o)); };
const curServer = () => S.servers[S.cur.server];
const curChan = () => curServer()?.channels.find(c => c.id === S.cur.channel);
const user = id => S.users[id] || { id, name: 'Alguém', color: '#6b7490', level: 1, xp: 0 };
const initial = n => (n || '?').trim().charAt(0).toUpperCase();
const avatar = (u, cls = '', presence = false) => `<span class="av ${cls}" style="background:${u.color}">${esc(initial(u.name))}${presence ? `<span class="presence ${S.online.has(u.id) ? 'on' : ''}"></span>` : ''}</span>`;
const fmtTime = ts => { const d = new Date(ts), t = d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); return d.toDateString() === new Date().toDateString() ? t : d.toLocaleDateString('pt-BR') + ' ' + t; };

function toast(text, kind = '') {
  const el = document.createElement('div'); el.className = 'toast ' + kind; el.textContent = text; $('#toasts').append(el);
  setTimeout(() => el.remove(), 4200);
}

/* ===== áudio (efeitos + soundboard) ===== */
function ac() { if (!S.ac) S.ac = new (window.AudioContext || window.webkitAudioContext)(); if (S.ac.state === 'suspended') S.ac.resume(); return S.ac; }
function tone(f, t, d, type = 'sine', g = .2, to) {
  const c = ac(), o = c.createOscillator(), v = c.createGain(), s = c.currentTime + t;
  o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + d);
  v.gain.setValueAtTime(0, s); v.gain.linearRampToValueAtTime(g, s + .02); v.gain.exponentialRampToValueAtTime(.001, s + d);
  o.connect(v).connect(c.destination); o.start(s); o.stop(s + d + .05);
}
function noise(t, d, g = .25) {
  const c = ac(), n = c.sampleRate * d, b = c.createBuffer(1, n, c.sampleRate), x = b.getChannelData(0);
  for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = c.createBufferSource(), v = c.createGain(); s.buffer = b; v.gain.value = g; s.connect(v).connect(c.destination); s.start(c.currentTime + t);
}
const SOUNDS = {
  'Tcharam': () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .11, i === 3 ? .6 : .15, 'triangle', .22)),
  'Buzina': () => [0, .3, .6].forEach(t => { tone(466, t, .22, 'sawtooth', .16); tone(622, t, .22, 'sawtooth', .1); }),
  'Triste': () => [392, 370, 349, 311].forEach((f, i) => tone(f, i * .3, .45, 'triangle', .2, f * .96)),
  'Boing': () => tone(180, 0, .5, 'sine', .3, 720),
  'Palmas': () => { for (let i = 0; i < 14; i++) noise(i * .09 + Math.random() * .04, .06, .3); },
  'Rimshot': () => { tone(160, 0, .1, 'square', .2); tone(130, .14, .1, 'square', .2); noise(.32, .5, .22); },
};
function beep(kind = 'msg') { try { if (kind === 'mention') { tone(880, 0, .12, 'sine', .12); tone(1175, .1, .18, 'sine', .12); } else tone(660, 0, .1, 'sine', .08); } catch {} }
function chime(up) { try { (up ? [523, 659] : [659, 523]).forEach((f, i) => tone(f, i * .1, .15, 'sine', .12)); } catch {} }

/* ===== conexão ===== */
function connect() {
  const ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws`); S.ws = ws;
  ws.onopen = () => send({ t: 'auth', token: store.get('resenha.token'), name: S.name });
  ws.onmessage = e => { try { handle(JSON.parse(e.data)); } catch (err) { console.error(err); } };
  ws.onclose = () => { if (S.ws !== ws) return; if (S.ready) toast('Conexão perdida. Reconectando…', 'bad'); S.ready = false; cleanupVoice(false); setTimeout(connect, 1500); };
}

function handle(m) {
  switch (m.t) {
    case 'ready': {
      S.me = m.me; S.ice = m.ice; store.set('resenha.token', m.token); S.users = {}; S.servers = {}; S.msgs = {};
      m.servers.forEach(addServer); S.users[m.me.id] = m.me; S.online = new Set(m.online); S.voice = m.voice; S.ready = true;
      $('#onboard').hidden = true;
      const want = S.cur.server && S.servers[S.cur.server] ? S.cur.server : (store.get('resenha.server') in S.servers ? store.get('resenha.server') : Object.keys(S.servers)[0]);
      S.cur.server = null; selectServer(want);
      const inv = /#convite=([A-Z0-9]+)/i.exec(location.hash); if (inv) { send({ t: 'join_server', code: inv[1] }); history.replaceState(null, '', location.pathname); }
      break;
    }
    case 'server_update': {
      const had = !!S.servers[m.server.id]; addServer(m.server);
      if (m.focus === true || (m.focus === S.me.id && !had)) selectServer(m.server.id);
      else { if (S.cur.channel && !curChan() && m.server.id === S.cur.server) selectServer(m.server.id); renderAll(); }
      break;
    }
    case 'server_removed': delete S.servers[m.id]; if (S.cur.server === m.id) selectServer(Object.keys(S.servers)[0]); else renderAll(); break;
    case 'user_update': S.users[m.user.id] = m.user; if (m.user.id === S.me.id) { S.me = m.user; } renderAll(true); break;
    case 'presence': m.online ? S.online.add(m.id) : S.online.delete(m.id); renderMembers(); renderSide(); break;
    case 'history': S.msgs[m.channelId] = m.messages; if (m.channelId === S.cur.channel) renderMsgs(true); break;
    case 'message': onMessage(m); break;
    case 'message_update': { const l = S.msgs[m.channelId]; const i = l?.findIndex(x => x.id === m.message.id); if (l && i >= 0) { l[i] = m.message; if (m.channelId === S.cur.channel) renderMsgs(); } break; }
    case 'message_delete': { const l = S.msgs[m.channelId]; if (l) { S.msgs[m.channelId] = l.filter(x => x.id !== m.id); if (m.channelId === S.cur.channel) renderMsgs(); } break; }
    case 'typing': onTyping(m); break;
    case 'level_up': toast(`Você subiu para o nível ${m.level}! 🎉`, 'lvl'); chime(true); break;
    case 'error': toast(m.text, 'bad'); break;
    case 'voice_peers': onVoicePeers(m); break;
    case 'voice_update': onVoiceUpdate(m); break;
    case 'signal': onSignal(m.from, m.data); break;
    case 'sound': if (!S.deaf) { try { SOUNDS[m.name]?.(); } catch {} } break;
  }
}
function addServer(s) { S.servers[s.id] = s; s.members.forEach(u => { S.users[u.id] = u; }); }

function onMessage({ channelId, message }) {
  const l = S.msgs[channelId]; if (l) l.push(message);
  const mine = message.author === S.me.id;
  const hereNow = channelId === S.cur.channel && !document.hidden;
  const mention = !mine && isMention(message);
  if (!hereNow && !mine) {
    S.unread[channelId] = (S.unread[channelId] || 0) + 1; if (mention) S.mention[channelId] = (S.mention[channelId] || 0) + 1;
    beep(mention ? 'mention' : 'msg'); updateTitle(); renderRail(); renderSide();
  }
  if (channelId === S.cur.channel) renderMsgs(mine);
  if (S.typing[channelId]?.[message.author]) { clearTimeout(S.typing[channelId][message.author]); delete S.typing[channelId][message.author]; renderTyping(); }
}
function isMention(m) { const t = (m.text || '').toLowerCase(); return t.includes('@' + S.me.name.toLowerCase()) || t.includes('@everyone'); }
function updateTitle() { const n = Object.values(S.unread).reduce((a, b) => a + b, 0); document.title = (n ? `(${n}) ` : '') + 'Resenha'; }

function onTyping({ channelId, userId }) {
  const t = S.typing[channelId] || (S.typing[channelId] = {}); clearTimeout(t[userId]);
  t[userId] = setTimeout(() => { delete t[userId]; renderTyping(); }, 4000); renderTyping();
}
function renderTyping() {
  const names = Object.keys(S.typing[S.cur.channel] || {}).map(id => user(id).name);
  $('#typing').textContent = !names.length ? '' : names.length === 1 ? `${names[0]} está digitando…` : names.length < 4 ? `${names.join(', ')} estão digitando…` : 'Várias pessoas estão digitando…';
}

/* ===== seleção ===== */
function selectServer(id) {
  if (!id || !S.servers[id]) { S.cur = { server: null, channel: null }; renderAll(); return; }
  S.cur.server = id; store.set('resenha.server', id);
  const s = S.servers[id]; const ch = s.channels.find(c => c.id === S.lastCh[id]) || s.channels.find(c => c.type === 'text') || s.channels[0];
  selectChannel(ch.id);
}
function selectChannel(id) {
  S.cur.channel = id; S.lastCh[S.cur.server] = id; S.unread[id] = 0; S.mention[id] = 0; updateTitle();
  if (!S.msgs[id]) send({ t: 'history', channelId: id });
  document.body.classList.remove('nav'); $('#scrim').hidden = true; closePops(); renderAll(true);
  if (matchMedia('(min-width:721px)').matches) $('#input').focus();
}

/* ===== renderização ===== */
function renderAll(force) { renderRail(); renderSide(); renderHead(); renderStage(); renderMsgs(force); renderMembers(); renderTyping(); $('#composer').hidden = !curChan(); $('#input').placeholder = curChan() ? (curChan().type === 'text' ? `Mensagem em #${curChan().name}` : `Mensagem na sala ${curChan().name}`) : ''; }

function renderRail() {
  const r = $('#rail');
  r.innerHTML = Object.values(S.servers).map(s => {
    const men = s.channels.reduce((a, c) => a + (S.mention[c.id] || 0), 0), unr = s.channels.some(c => S.unread[c.id]);
    return `<button class="srv ${s.id === S.cur.server ? 'on' : ''}" data-srv="${s.id}" style="background:${s.color}" title="${esc(s.name)}">${esc(initial(s.name))}${unr && s.id !== S.cur.server ? '<span class="dot-unread"></span>' : ''}${men ? `<span class="badge">${men}</span>` : ''}</button>`;
  }).join('') + '<span class="sep"></span><button class="srv add" data-act="addServer" title="Criar ou entrar em um servidor">+</button>';
}

function renderSide() {
  const s = curServer();
  $('#srvHead').innerHTML = s ? `<span>${esc(s.name)}</span><button class="ibtn" data-act="srvInfo" title="Convite e opções">${ico('sliders')}</button>` : '<span>Resenha</span>';
  const list = $('#chanList');
  if (!s) { list.innerHTML = '<div class="empty"><div><h2>Sem servidores</h2>Crie um servidor ou entre com um código de convite.</div></div>'; }
  else {
    const owner = s.owner === S.me.id;
    const chRow = c => {
      const men = S.mention[c.id] || 0, unr = S.unread[c.id] || 0;
      const vu = c.type === 'voice' ? (S.voice[c.id] || []) : [];
      return `<button class="ch ${c.id === S.cur.channel ? 'on' : ''} ${unr ? 'unread' : ''}" data-ch="${c.id}">${ico(c.type === 'text' ? 'hash' : 'vol')}<span class="nm">${esc(c.name)}</span>${men ? `<span class="badge">${men}</span>` : ''}${owner ? `<span class="x" data-act="delCh" data-id="${c.id}" title="Excluir canal">${ico('x')}</span>` : ''}</button>` +
        (vu.length ? `<div class="vusers">${vu.map(v => { const u = user(v.id); return `<div class="vu" data-uid="${u.id}">${avatar(u, 'sm')}<span class="nm">${esc(u.name)}</span>${v.sharing ? '<span class="tag">AO VIVO</span>' : ''}${v.cam ? ico('cam') : ''}${v.muted || v.deafened ? ico(v.deafened ? 'headoff' : 'micoff') : ''}</div>`; }).join('')}</div>` : '');
    };
    const grp = (label, type) => `<div class="grp"><span>${label}</span>${owner ? `<button data-act="newCh" data-type="${type}" title="Criar canal">${ico('plus')}</button>` : ''}</div>` + s.channels.filter(c => c.type === type).map(chRow).join('');
    list.innerHTML = grp('Canais de texto', 'text') + grp('Canais de voz', 'voice');
  }
  const d = $('#voiceDock'); d.hidden = !S.voiceCh;
  if (S.voiceCh) {
    const info = findChan(S.voiceCh);
    d.innerHTML = `<div class="st">${ico('vol')}<div>Voz conectada<small>${esc(info?.c.name || '')} · ${esc(info?.s.name || '')}</small></div></div>`;
  }
  const me = S.me; if (!me) return;
  $('#userPanel').innerHTML = `<button class="me" data-act="settings" title="Seu perfil">${avatar(me, '', true)}<span style="min-width:0"><b>${esc(me.name)}</b><small>Nível ${me.level}</small></span></button>
    <button class="ibtn ${S.muted || S.deaf ? 'off' : ''}" data-act="mute" title="Mutar">${ico(S.muted || S.deaf ? 'micoff' : 'mic')}</button>
    <button class="ibtn ${S.deaf ? 'off' : ''}" data-act="deaf" title="Ensurdecer">${ico(S.deaf ? 'headoff' : 'head')}</button>`;
}
function findChan(id) { for (const s of Object.values(S.servers)) { const c = s.channels.find(c => c.id === id); if (c) return { s, c }; } return null; }

function renderHead() {
  const c = curChan(); const h = $('#chHead');
  if (!c) { h.innerHTML = `<button class="ibtn menu" data-act="nav">${ico('menu')}</button><span>Bem-vindo</span>`; return; }
  const n = (S.voice[c.id] || []).length;
  h.innerHTML = `<button class="ibtn menu" data-act="nav" title="Menu">${ico('menu')}</button>${ico(c.type === 'text' ? 'hash' : 'vol')}<span>${esc(c.name)}</span><span class="sub">${c.type === 'voice' ? (n ? `${n} na sala` : 'Sala vazia') : esc(curServer().name)}</span><span class="grow"></span>`;
}

function renderMembers() {
  const s = curServer(); const el = $('#members'); if (!s) { el.innerHTML = ''; return; }
  const ms = s.members.map(m => user(m.id)).sort((a, b) => a.name.localeCompare(b.name));
  const on = ms.filter(u => S.online.has(u.id)), off = ms.filter(u => !S.online.has(u.id));
  const row = (u, o) => `<div class="mem ${o ? '' : 'off'}">${avatar(u, '', true)}<span class="nm" style="color:${o ? u.color : ''}">${esc(u.name)}</span>${u.id === s.owner ? '<span class="owner" title="Dono">★</span>' : ''}<span class="lvl">Nv ${u.level}</span></div>`;
  el.innerHTML = `<div class="grp"><span>Online — ${on.length}</span></div>${on.map(u => row(u, true)).join('')}${off.length ? `<div class="grp"><span>Offline — ${off.length}</span></div>${off.map(u => row(u, false)).join('')}` : ''}`;
}

/* texto formatado */
function fmt(t) {
  return esc(t).split(/(`[^`]+`)/g).map(p => /^`[^`]+`$/.test(p) ? `<code>${p.slice(1, -1)}</code>` : inline(p)).join('');
}
function inline(s) {
  s = s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<i>$2</i>').replace(/~~(.+?)~~/g, '<s>$1</s>');
  s = s.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
  const names = Object.values(S.users).map(u => reEsc(esc(u.name))).sort((a, b) => b.length - a.length); names.push('everyone');
  s = s.replace(new RegExp('@(' + names.join('|') + ')(?![\\w])', 'gi'), m => `<span class="mention">${m}</span>`);
  return s.replace(/:(\w+):/g, (m, k) => EMO[k] || m);
}

function msgHtml(m, prev) {
  if (m.kind === 'system') return `<div class="sys">${fmt(m.text)}</div>`;
  const u = user(m.author), compact = prev && prev.author === m.author && prev.kind !== 'system' && m.ts - prev.ts < 300000 && m.kind !== 'poll' && prev.kind !== 'poll';
  let body;
  if (m.kind === 'poll') {
    const tot = m.poll.options.reduce((a, o) => a + o.votes.length, 0);
    body = `<div class="poll"><h4>📊 ${esc(m.poll.q)}</h4>${m.poll.options.map((o, i) => { const p = tot ? Math.round(o.votes.length / tot * 100) : 0; return `<button class="opt ${o.votes.includes(S.me.id) ? 'mine' : ''}" data-act="vote" data-i="${i}"><i style="width:${p}%"></i><span>${esc(o.t)}</span><span>${o.votes.length} · ${p}%</span></button>`; }).join('')}<small>${tot} voto${tot === 1 ? '' : 's'} · clique para votar ou trocar</small></div>`;
  } else if (m.kind === 'game') body = `<div class="game-box txt">${fmt(m.text)}</div>`;
  else if (m.kind === 'me') body = `<div class="txt me-line">${fmt(m.text)}</div>`;
  else body = m.text ? `<div class="txt">${fmt(m.text)}${m.edited ? ' <span class="edited">(editada)</span>' : ''}</div>` : '';
  if (m.image) body += `<img class="img" src="${m.image}" alt="imagem enviada" data-act="zoom">`;
  const rx = Object.entries(m.reactions || {}).map(([e, ids]) => `<button class="${ids.includes(S.me.id) ? 'mine' : ''}" data-act="react" data-e="${e}">${e} ${ids.length}</button>`).join('');
  const mine = m.author === S.me.id, owner = curServer()?.owner === S.me.id;
  const tools = `<div class="tools"><button data-act="reactPick" title="Reagir">${ico('smile')}</button>${mine && !m.kind && m.text ? `<button data-act="edit" title="Editar">${ico('pen')}</button>` : ''}${mine || owner ? `<button data-act="delMsg" title="Apagar">${ico('trash')}</button>` : ''}</div>`;
  const hl = isMention(m) ? ' hl' : '';
  const head = compact ? `<span class="gut">${new Date(m.ts).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>` : avatar(u);
  const meta = compact ? '' : `<div class="meta"><b style="color:${u.color}">${esc(u.name)}</b><span class="lvl">Nv ${u.level}</span><time>${fmtTime(m.ts)}</time></div>`;
  return `<div class="m ${compact ? '' : 'first'}${hl}" data-id="${m.id}">${head}<div style="min-width:0">${meta}${body}${rx ? `<div class="rx">${rx}</div>` : ''}</div>${tools}</div>`;
}
function renderMsgs(force) {
  const box = $('#msgs'), c = curChan();
  if (!c) { box.innerHTML = '<div class="empty"><div><h2>Bem-vindo à Resenha</h2>Crie um servidor ou entre com um convite para começar.</div></div>'; return; }
  const list = S.msgs[c.id]; if (!list) { box.innerHTML = ''; return; }
  const keep = box.scrollTop;
  box.innerHTML = list.length ? list.map((m, i) => msgHtml(m, list[i - 1])).join('') : `<div class="empty"><div><h2>${c.type === 'text' ? '#' + esc(c.name) : esc(c.name)}</h2>Ainda não tem mensagens aqui. Diga oi!</div></div>`;
  if (force || S.stick) box.scrollTop = box.scrollHeight; else box.scrollTop = keep;
}

/* ===== palco de voz ===== */
function voiceTile(u, st) {
  const muted = st?.muted || st?.deafened;
  return `<div class="tile" data-uid="${u.id}">${avatar(u, 'lg')}<span class="nm">${muted ? ico(st.deafened ? 'headoff' : 'micoff') : ''}${esc(u.name)}</span></div>`;
}
function controls() {
  const sharing = !!S.screenStream, cam = !!S.camStream, mu = S.muted || S.deaf;
  return `<div class="ctrl">
    <button class="cbtn ${mu ? 'off' : ''}" data-act="mute" title="Mutar microfone">${ico(mu ? 'micoff' : 'mic')}</button>
    <button class="cbtn ${S.deaf ? 'off' : ''}" data-act="deaf" title="Ensurdecer">${ico(S.deaf ? 'headoff' : 'head')}</button>
    <button class="cbtn ${cam ? 'live' : ''}" data-act="cam">${ico('cam')}<span>${cam ? 'Parar câmera' : 'Câmera'}</span></button>
    <button class="cbtn ${sharing ? 'live' : ''}" data-act="screen">${ico('screen')}<span>${sharing ? 'Parar tela' : 'Compartilhar tela'}</span></button>
    <button class="cbtn" data-act="sb" title="Soundboard">${ico('music')}<span>Sons</span></button>
    <button class="cbtn hang" data-act="leaveVoice" title="Sair da sala">${ico('hang')}</button>
  </div>${S.sbOpen ? `<div class="sbpop">${Object.keys(SOUNDS).map(n => `<button data-act="sound" data-n="${n}">${n}</button>`).join('')}</div>` : ''}`;
}
function renderStage() {
  const st = $('#stage'), c = curChan(), isVoice = c?.type === 'voice';
  st.hidden = !isVoice; if (!isVoice) { document.body.classList.remove('has-spot'); return; }
  const users = S.voice[c.id] || [];
  if (S.voiceCh !== c.id) {
    document.body.classList.remove('has-spot');
    st.innerHTML = `<div class="join-big"><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">${users.map(v => avatar(user(v.id), '', false)).join('')}</div><h3>${esc(c.name)}</h3><p>${users.length ? `${users.length} pessoa${users.length > 1 ? 's' : ''} na sala agora` : 'Ninguém aqui ainda. Entre e chame a galera.'}</p><button class="btn accent" data-act="joinVoice" data-id="${c.id}">Entrar na sala</button></div>`;
    return;
  }
  const vids = [...S.tiles.values()].filter(t => t.stream.getVideoTracks().length);
  document.body.classList.toggle('has-spot', vids.length > 0);
  st.innerHTML = '';
  const people = users.map(v => voiceTile(user(v.id), v)).join('');
  if (!vids.length) {
    st.insertAdjacentHTML('beforeend', `<div class="tiles stage">${people}</div>`);
  } else {
    let spot = vids.find(t => t.key === S.pinned) || vids[0]; S.pinned = spot.key;
    const wrap = document.createElement('div'); wrap.className = 'spotwrap';
    wrap.innerHTML = '<div class="tiles"></div><div class="strip"></div>';
    wrap.firstChild.append(spot.wrap); spot.wrap.className = 'tile vid'; spot.wrap.style.cursor = '';
    const strip = wrap.lastChild;
    vids.filter(t => t !== spot).forEach(t => { t.wrap.className = 'tile vid'; strip.append(t.wrap); });
    strip.insertAdjacentHTML('beforeend', people);
    st.append(wrap);
  }
  st.insertAdjacentHTML('beforeend', controls());
  st.querySelectorAll('video').forEach(v => v.play().catch(() => {}));
  S.speaking.forEach(id => st.querySelectorAll(`[data-uid="${id}"]`).forEach(e => e.classList.add('speaking')));
}

/* ===== ações de UI ===== */
function closePops() { S.sbOpen = false; $('#emojiPop').hidden = true; $('#cmdMenu').hidden = true; }
function openModal(html, mount) {
  const m = $('#modal'); m.innerHTML = `<div class="card" role="dialog" aria-modal="true">${html}</div>`; m.hidden = false; mount?.(m);
  m.querySelector('input')?.focus();
}
const closeModal = () => { $('#modal').hidden = true; $('#modal').innerHTML = ''; };

function modalAddServer() {
  openModal(`<h2>Seu espaço, sua galera</h2><p>Crie um servidor novo ou entre com um convite.</p>
    <div class="seg"><button class="on" data-tab="c">Criar</button><button data-tab="j">Tenho um convite</button></div>
    <form id="fSrv"><label for="sn">Nome do servidor</label><input id="sn" maxlength="30" placeholder="Ex.: Os Parças" required>
    <div class="acts"><button type="button" class="btn" data-close>Cancelar</button><button class="btn accent">Criar</button></div></form>
    <form id="fJoin" hidden><label for="jc">Código do convite</label><input id="jc" maxlength="12" placeholder="RESENHA" required style="text-transform:uppercase">
    <div class="acts"><button type="button" class="btn" data-close>Cancelar</button><button class="btn accent">Entrar</button></div></form>`, m => {
    m.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { m.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x === b)); $('#fSrv').hidden = b.dataset.tab !== 'c'; $('#fJoin').hidden = b.dataset.tab !== 'j'; m.querySelector(b.dataset.tab === 'c' ? '#sn' : '#jc').focus(); });
    $('#fSrv').onsubmit = e => { e.preventDefault(); send({ t: 'create_server', name: $('#sn').value }); closeModal(); };
    $('#fJoin').onsubmit = e => { e.preventDefault(); send({ t: 'join_server', code: $('#jc').value }); closeModal(); };
  });
}
function modalChannel(type) {
  openModal(`<h2>Novo canal</h2><p>Só o dono do servidor pode criar canais.</p><form id="fCh"><div class="seg"><button type="button" data-ty="text" class="${type === 'text' ? 'on' : ''}">Texto</button><button type="button" data-ty="voice" class="${type === 'voice' ? 'on' : ''}">Voz</button></div>
    <label for="cn">Nome</label><input id="cn" maxlength="24" required placeholder="${type === 'text' ? 'jogos' : 'Sala 3'}"><div class="acts"><button type="button" class="btn" data-close>Cancelar</button><button class="btn accent">Criar canal</button></div></form>`, m => {
    let ty = type; m.querySelectorAll('[data-ty]').forEach(b => b.onclick = () => { ty = b.dataset.ty; m.querySelectorAll('[data-ty]').forEach(x => x.classList.toggle('on', x === b)); });
    $('#fCh').onsubmit = e => { e.preventDefault(); send({ t: 'create_channel', serverId: S.cur.server, name: $('#cn').value, type: ty }); closeModal(); };
  });
}
function modalServer() {
  const s = curServer(); if (!s) return; const link = `${location.origin}/#convite=${s.code}`;
  openModal(`<h2>${esc(s.name)}</h2><p>Mande o código ou o link para os amigos entrarem.</p>
    <label>Código de convite</label><div class="code"><span>${s.code}</span><button class="btn" data-copy="${s.code}">${ico('copy')}</button></div>
    <label>Link</label><div class="code" style="font-size:13px;letter-spacing:0;font-weight:500"><span style="overflow:hidden;text-overflow:ellipsis">${esc(link)}</span><button class="btn" data-copy="${esc(link)}">${ico('copy')}</button></div>
    <div class="acts">${s.owner !== S.me.id ? '<button class="btn danger" id="leaveSrv">Sair do servidor</button>' : ''}<button class="btn accent" data-close>Fechar</button></div>`, m => {
    $('#leaveSrv') && ($('#leaveSrv').onclick = () => { send({ t: 'leave_server', serverId: s.id }); closeModal(); });
  });
}
function modalSettings() {
  const me = S.me, lo = 40 * (me.level - 1) ** 2, hi = 40 * me.level ** 2, pct = Math.min(100, Math.round((me.xp - lo) / (hi - lo) * 100));
  openModal(`<h2>Seu perfil</h2><p>Nível ${me.level} · ${me.xp} XP. Converse para ganhar XP e subir de nível.</p>
    <div class="xpbar"><i style="width:${pct}%"></i></div>
    <form id="fProf"><label for="pn">Apelido</label><input id="pn" maxlength="20" minlength="2" required value="${esc(me.name)}">
    <label>Cor</label><div class="swatches">${SWATCH.map(c => `<button type="button" data-c="${c}" class="${c === me.color ? 'on' : ''}" style="background:${c}" aria-label="cor ${c}"></button>`).join('')}</div>
    <div class="acts"><button type="button" class="btn" data-close>Cancelar</button><button class="btn accent">Salvar</button></div></form>`, m => {
    let col = me.color; m.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { col = b.dataset.c; m.querySelectorAll('[data-c]').forEach(x => x.classList.toggle('on', x === b)); });
    $('#fProf').onsubmit = e => { e.preventDefault(); send({ t: 'profile', name: $('#pn').value, color: col }); closeModal(); };
  });
}

function pickEmoji(cb) {
  const p = $('#emojiPop'); if (!p.hidden) { p.hidden = true; return; }
  p.innerHTML = EMOJIS.map(e => `<button type="button">${e}</button>`).join(''); p.hidden = false;
  p.onclick = ev => { const b = ev.target.closest('button'); if (b) { cb(b.textContent); p.hidden = true; } };
}

document.addEventListener('click', async e => {
  const t = e.target.closest('[data-act],[data-srv],[data-ch],[data-close],[data-copy]');
  if (!e.target.closest('#emojiPop,[data-act=emoji],[data-act=reactPick]')) $('#emojiPop').hidden = true;
  if (!e.target.closest('.sbpop,[data-act=sb]') && S.sbOpen) { S.sbOpen = false; renderStage(); }
  if (e.target.id === 'modal') return closeModal();
  if (e.target.id === 'scrim') { document.body.classList.remove('nav'); $('#scrim').hidden = true; return; }
  if (!t) return;
  if (t.dataset.close !== undefined) return closeModal();
  if (t.dataset.copy) { try { await navigator.clipboard.writeText(t.dataset.copy); toast('Copiado!', 'good'); } catch { toast('Selecione e copie manualmente.'); } return; }
  if (t.dataset.srv) return selectServer(t.dataset.srv);
  if (t.dataset.ch && !e.target.closest('[data-act=delCh]')) return selectChannel(t.dataset.ch);
  const id = t.closest('.m')?.dataset.id, ch = S.cur.channel;
  switch (t.dataset.act) {
    case 'addServer': return modalAddServer();
    case 'srvInfo': return modalServer();
    case 'settings': return modalSettings();
    case 'newCh': return modalChannel(t.dataset.type);
    case 'delCh': { e.stopPropagation(); const c = findChan(t.dataset.id)?.c; if (c && confirmInline(`Excluir ${c.name}?`)) send({ t: 'delete_channel', channelId: c.id }); return; }
    case 'nav': document.body.classList.add('nav'); $('#scrim').hidden = false; return;
    case 'mute': return toggleMute();
    case 'deaf': return toggleDeaf();
    case 'joinVoice': return joinVoice(t.dataset.id);
    case 'leaveVoice': return leaveVoice();
    case 'screen': return toggleScreen();
    case 'cam': return toggleCam();
    case 'sb': S.sbOpen = !S.sbOpen; return renderStage();
    case 'sound': S.sbOpen = false; renderStage(); send({ t: 'sound', name: t.dataset.n }); return;
    case 'react': return send({ t: 'react', channelId: ch, id, emoji: t.dataset.e });
    case 'reactPick': { const mid = id; const p = $('#emojiPop'); if (!p.hidden) { p.hidden = true; return; } p.innerHTML = QUICK.concat(EMOJIS.slice(0, 18)).map(x => `<button type="button">${x}</button>`).join(''); p.hidden = false; p.onclick = ev => { const b = ev.target.closest('button'); if (b) { send({ t: 'react', channelId: ch, id: mid, emoji: b.textContent }); p.hidden = true; } }; return; }
    case 'vote': return send({ t: 'vote', channelId: ch, id, opt: +t.dataset.i });
    case 'delMsg': return send({ t: 'del', channelId: ch, id });
    case 'edit': return startEdit(id);
    case 'zoom': return openModal(`<img src="${t.src}" style="max-width:100%;border-radius:8px" alt=""><div class="acts"><button class="btn accent" data-close>Fechar</button></div>`);
    case 'emoji': return pickEmoji(x => { const i = $('#input'); i.value += x; i.focus(); autosize(); });
  }
});
let confirmArmed = null;
function confirmInline(msg) { if (confirmArmed === msg) { confirmArmed = null; return true; } confirmArmed = msg; toast(msg + ' Clique de novo para confirmar.'); setTimeout(() => { if (confirmArmed === msg) confirmArmed = null; }, 3000); return false; }
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closePops(); } });

function startEdit(id) {
  const el = document.querySelector(`.m[data-id="${id}"] .txt`), m = S.msgs[S.cur.channel].find(x => x.id === id); if (!el || !m) return;
  const ta = document.createElement('textarea'); ta.className = 'edit'; ta.value = m.text; ta.rows = Math.min(6, m.text.split('\n').length + 1); el.replaceWith(ta); ta.focus();
  ta.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); const v = ta.value.trim(); if (v && v !== m.text) send({ t: 'edit', channelId: S.cur.channel, id, text: v }); else renderMsgs(); } if (e.key === 'Escape') renderMsgs(); };
}

/* ===== compositor ===== */
const input = $('#input');
function autosize() { input.style.height = 'auto'; input.style.height = Math.min(160, input.scrollHeight) + 'px'; }
let lastTyping = 0;
input.addEventListener('input', () => {
  autosize(); const v = input.value;
  if (v && Date.now() - lastTyping > 3000 && !v.startsWith('/')) { lastTyping = Date.now(); send({ t: 'typing', channelId: S.cur.channel }); }
  const menu = $('#cmdMenu');
  if (/^\/\w*$/.test(v)) {
    const m = CMDS.filter(c => c[0].startsWith(v.toLowerCase())); menu.hidden = !m.length;
    menu.innerHTML = m.map((c, i) => `<button type="button" class="${i ? '' : 'sel'}" data-cmd="${c[0]}"><b>${c[0]}</b><span>${esc(c[1])}</span></button>`).join('');
  } else menu.hidden = true;
});
$('#cmdMenu').addEventListener('click', e => { const b = e.target.closest('[data-cmd]'); if (b) { input.value = b.dataset.cmd + ' '; $('#cmdMenu').hidden = true; input.focus(); autosize(); } });
input.addEventListener('keydown', e => {
  if (e.key === 'Tab' && !$('#cmdMenu').hidden) { e.preventDefault(); const b = $('#cmdMenu .sel'); if (b) { input.value = b.dataset.cmd + ' '; $('#cmdMenu').hidden = true; } }
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#composer').requestSubmit(); }
});
let pendingImg = null;
$('#composer').addEventListener('submit', e => {
  e.preventDefault(); const text = input.value.trim(); if ((!text && !pendingImg) || !S.cur.channel) return;
  send({ t: 'send', channelId: S.cur.channel, text, image: pendingImg }); input.value = ''; pendingImg = null; $('#btnImg').classList.remove('live'); autosize(); $('#cmdMenu').hidden = true; S.stick = true;
});
$('#btnImg').onclick = () => $('#fileIn').click();
$('#btnEmoji').dataset.act = 'emoji';
$('#fileIn').onchange = e => { const f = e.target.files[0]; if (f) readImage(f); e.target.value = ''; };
input.addEventListener('paste', e => { const f = [...(e.clipboardData?.files || [])].find(f => f.type.startsWith('image/')); if (f) { e.preventDefault(); readImage(f); } });
function readImage(file) {
  const img = new Image(), url = URL.createObjectURL(file);
  img.onload = () => {
    const k = Math.min(1, 1280 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = img.width * k; c.height = img.height * k;
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); pendingImg = c.toDataURL('image/jpeg', .82); URL.revokeObjectURL(url);
    $('#btnImg').classList.add('live'); toast('Imagem pronta. Aperte enviar.', 'good'); input.focus();
  }; img.src = url;
}
$('#msgs').addEventListener('scroll', e => { const b = e.target; S.stick = b.scrollHeight - b.scrollTop - b.clientHeight < 80; });
$('#msgs').addEventListener('load', () => { if (S.stick) $('#msgs').scrollTop = $('#msgs').scrollHeight; }, true);
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.cur.channel) { S.unread[S.cur.channel] = 0; S.mention[S.cur.channel] = 0; updateTitle(); renderRail(); renderSide(); } });
$('#btnImg').innerHTML = ico('image'); $('#btnEmoji').innerHTML = ico('smile'); $('#btnSend').innerHTML = ico('send');

/* ===== voz: mídia local ===== */
function applyMute() {
  S.localStream?.getAudioTracks().forEach(t => { t.enabled = !(S.muted || S.deaf); });
  document.querySelectorAll('#audioSink audio, .tile video').forEach(el => { if (!el.dataset.local) el.muted = S.deaf; });
  if (S.voiceCh) send({ t: 'voice_state', muted: S.muted || S.deaf, deafened: S.deaf });
  renderSide(); renderStage();
}
function toggleMute() { if (S.deaf) { S.deaf = false; S.muted = false; } else S.muted = !S.muted; applyMute(); }
function toggleDeaf() { S.deaf = !S.deaf; applyMute(); }

async function joinVoice(chId) {
  if (S.voiceCh === chId) return; if (S.voiceCh) leaveVoice();
  ac();
  if (!navigator.mediaDevices?.getUserMedia) toast('Microfone indisponível. Abra via HTTPS ou localhost. Você entra só ouvindo.', 'bad');
  else try { S.localStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
  catch { toast('Sem acesso ao microfone. Você entra só ouvindo.', 'bad'); S.localStream = null; }
  if (S.localStream) watchAudio('local', S.localStream, S.me.id, true);
  S.voiceCh = chId; send({ t: 'voice_join', channelId: chId, muted: S.muted || S.deaf }); applyMuteQuiet(); chime(true);
  S.cur.channel !== chId && false; renderAll();
}
function applyMuteQuiet() { S.localStream?.getAudioTracks().forEach(t => { t.enabled = !(S.muted || S.deaf); }); }
function leaveVoice() { if (!S.voiceCh) return; send({ t: 'voice_leave' }); cleanupVoice(true); chime(false); }
function cleanupVoice(render) {
  S.peers.forEach(p => { try { p.pc.close(); } catch {} }); S.peers.clear();
  [S.localStream, S.screenStream, S.camStream].forEach(s => s?.getTracks().forEach(t => t.stop()));
  S.localStream = S.screenStream = S.camStream = null; S.tiles.clear(); S.analysers.clear(); S.speaking.clear(); S.pinned = null; S.sbOpen = false;
  $('#audioSink').innerHTML = ''; const was = S.voiceCh; S.voiceCh = null; if (render && was) renderAll();
}
function watchAudio(key, stream, userId, local) {
  try {
    const src = ac().createMediaStreamSource(stream), an = S.ac.createAnalyser(); an.fftSize = 512; src.connect(an);
    S.analysers.set(key, { an, data: new Uint8Array(an.fftSize), userId, local });
  } catch {}
}
setInterval(() => {
  if (!S.analysers.size) { if (S.speaking.size) { S.speaking.clear(); paintSpeaking(); } return; }
  const sp = new Set();
  S.analysers.forEach(a => {
    if (a.local && (S.muted || S.deaf)) return; a.an.getByteTimeDomainData(a.data); let mx = 0; for (const v of a.data) mx = Math.max(mx, Math.abs(v - 128));
    if (mx > 14) sp.add(a.userId);
  });
  if (sp.size !== S.speaking.size || [...sp].some(x => !S.speaking.has(x))) { S.speaking = sp; paintSpeaking(); }
}, 120);
function paintSpeaking() { document.querySelectorAll('[data-uid]').forEach(el => el.classList.toggle('speaking', S.speaking.has(el.dataset.uid))); }

async function toggleScreen() {
  if (S.screenStream) return stopShare('screen');
  if (!navigator.mediaDevices?.getDisplayMedia) return toast('Seu navegador não compartilha tela aqui (precisa de HTTPS/localhost e desktop).', 'bad');
  try {
    const st = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 30 }, audio: true });
    S.screenStream = st; st.getVideoTracks()[0].onended = () => stopShare('screen');
    addLocalTile('screen', st); S.peers.forEach(p => addStream(p, st, 'screen'));
    send({ t: 'voice_state', sharing: true }); renderStage();
  } catch (e) { if (e.name !== 'NotAllowedError') toast('Não foi possível compartilhar a tela.', 'bad'); }
}
async function toggleCam() {
  if (S.camStream) return stopShare('cam');
  try {
    const st = await navigator.mediaDevices.getUserMedia({ video: { width: 1280, height: 720 } });
    S.camStream = st; addLocalTile('cam', st); S.peers.forEach(p => addStream(p, st, 'cam'));
    send({ t: 'voice_state', cam: true }); renderStage();
  } catch { toast('Não consegui abrir a câmera.', 'bad'); }
}
function stopShare(kind) {
  const key = kind === 'screen' ? 'screenStream' : 'camStream', st = S[key]; if (!st) return;
  st.getTracks().forEach(t => t.stop()); S[key] = null;
  S.peers.forEach(p => { (p.senders[kind] || []).forEach(s => { try { p.pc.removeTrack(s); } catch {} }); p.senders[kind] = []; });
  S.tiles.delete('local-' + kind); send({ t: 'voice_state', [kind === 'screen' ? 'sharing' : 'cam']: false }); renderStage();
}
function makeTile(key, userId, kind, stream, local) {
  const wrap = document.createElement('div'); wrap.className = 'tile vid'; wrap.dataset.uid = userId; wrap.dataset.key = key;
  const v = document.createElement('video'); v.autoplay = true; v.playsInline = true; v.srcObject = stream; v.muted = local || S.deaf; if (local) v.dataset.local = '1';
  const u = user(userId); const label = (kind === 'screen' ? 'Tela de ' : kind === 'cam' ? 'Câmera de ' : '') + (local ? 'você' : u.name);
  wrap.append(v); wrap.insertAdjacentHTML('beforeend', `<span class="nm">${esc(label)}</span><button class="fs" data-fs title="Tela cheia">${ico('full')}</button>`);
  wrap.querySelector('[data-fs]').onclick = ev => { ev.stopPropagation(); wrap.requestFullscreen?.(); };
  wrap.onclick = () => { if (S.pinned !== key) { S.pinned = key; renderStage(); } };
  S.tiles.set(key, { key, userId, kind, stream, wrap }); if (!S.pinned || local) S.pinned = key;
}
const addLocalTile = (kind, stream) => makeTile('local-' + kind, S.me.id, kind, stream, true);

/* ===== voz: WebRTC (negociação perfeita) ===== */
function onVoicePeers({ channelId, peers }) { if (S.voiceCh !== channelId) return; peers.forEach(id => { if (!S.peers.has(id)) makePeer(id); }); }
function onVoiceUpdate({ channelId, users }) {
  S.voice[channelId] = users;
  if (channelId === S.voiceCh) {
    if (!users.some(u => u.id === S.me.id) && S.ready) { cleanupVoice(false); }
    else {
      const ids = new Set(users.map(u => u.id));
      [...S.peers.keys()].filter(id => !ids.has(id)).forEach(dropPeer);
      users.forEach(u => {
        if (u.id === S.me.id) return;
        if (!u.sharing) dropTiles(u.id, 'screen'); if (!u.cam) dropTiles(u.id, 'cam');
      });
    }
  }
  renderSide(); renderHead(); renderStage();
}
function dropTiles(uid, kind) { [...S.tiles.values()].filter(t => t.userId === uid && t.kind === kind).forEach(t => S.tiles.delete(t.key)); }
function dropPeer(id) {
  const p = S.peers.get(id); if (!p) return; try { p.pc.close(); } catch {} S.peers.delete(id);
  [...S.tiles.values()].filter(t => t.userId === id).forEach(t => S.tiles.delete(t.key));
  S.analysers.forEach((a, k) => { if (a.userId === id) S.analysers.delete(k); });
  document.querySelectorAll(`#audioSink audio[data-peer="${id}"]`).forEach(e => e.remove());
}
function makePeer(id) {
  const pc = new RTCPeerConnection({ iceServers: S.ice });
  const p = { id, pc, polite: S.me.id < id, making: false, ignore: false, meta: new Map(), senders: { mic: [], screen: [], cam: [] } };
  S.peers.set(id, p);
  pc.onicecandidate = e => e.candidate && send({ t: 'signal', to: id, data: { candidate: e.candidate } });
  pc.onnegotiationneeded = async () => {
    try { p.making = true; await pc.setLocalDescription(); send({ t: 'signal', to: id, data: { description: pc.localDescription } }); }
    catch (e) { console.warn(e); } finally { p.making = false; }
  };
  pc.ontrack = e => onRemoteTrack(p, e);
  pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed') pc.restartIce?.(); };
  if (S.localStream) addStream(p, S.localStream, 'mic'); else pc.addTransceiver('audio', { direction: 'recvonly' });
  if (S.screenStream) addStream(p, S.screenStream, 'screen');
  if (S.camStream) addStream(p, S.camStream, 'cam');
  return p;
}
function addStream(p, stream, kind) {
  send({ t: 'signal', to: p.id, data: { meta: { id: stream.id, kind } } });
  stream.getTracks().forEach(t => p.senders[kind].push(p.pc.addTrack(t, stream)));
}
async function onSignal(from, d) {
  if (!S.voiceCh) return;
  const p = S.peers.get(from) || makePeer(from), pc = p.pc;
  try {
    if (d.meta) { p.meta.set(d.meta.id, d.meta.kind); return; }
    if (d.description) {
      const collision = d.description.type === 'offer' && (p.making || pc.signalingState !== 'stable');
      p.ignore = !p.polite && collision; if (p.ignore) return;
      await pc.setRemoteDescription(d.description);
      if (d.description.type === 'offer') { await pc.setLocalDescription(); send({ t: 'signal', to: from, data: { description: pc.localDescription } }); }
    } else if (d.candidate) {
      try { await pc.addIceCandidate(d.candidate); } catch (e) { if (!p.ignore) throw e; }
    }
  } catch (e) { console.warn('signal', e); }
}
function onRemoteTrack(p, { track, streams }) {
  const st = streams[0]; if (!st) return;
  const kind = p.meta.get(st.id) || (st.getVideoTracks().length || track.kind === 'video' ? 'screen' : 'mic');
  if (kind === 'mic') {
    if (track.kind !== 'audio' || document.querySelector(`#audioSink audio[data-sid="${st.id}"]`)) return;
    const a = document.createElement('audio'); a.autoplay = true; a.srcObject = st; a.muted = S.deaf; a.dataset.sid = st.id; a.dataset.peer = p.id; $('#audioSink').append(a);
    a.play().catch(() => {}); watchAudio('r-' + st.id, st, p.id, false); return;
  }
  const key = p.id + '-' + st.id;
  if (!S.tiles.has(key)) makeTile(key, p.id, kind, st, false);
  if (track.kind === 'audio' && !S.analysers.has('r-' + st.id)) watchAudio('r-' + st.id, st, p.id, false);
  const gone = () => { if (!st.getVideoTracks().length) { S.tiles.delete(key); renderStage(); } };
  st.onremovetrack = gone; track.onended = gone; renderStage();
}

/* ===== início ===== */
$('#onForm').addEventListener('submit', e => { e.preventDefault(); S.name = $('#onName').value.trim(); connect(); });
if (store.get('resenha.token')) connect(); else $('#onName').focus();

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('/sw.js').catch(() => {});
