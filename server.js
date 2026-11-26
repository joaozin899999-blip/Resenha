'use strict';
// Resenha — servidor sem dependências (HTTP + WebSocket RFC 6455 feito à mão).
const http = require('http'), https = require('https'), fs = require('fs'), path = require('path'), crypto = require('crypto');

const PORT = +process.env.PORT || 3000;
const DATA = path.join(__dirname, 'data.json');
const PUB = __dirname;
const PUBLIC_FILES = new Set(['index.html', 'style.css', 'app.js', 'sw.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png']);
const MAX_PAYLOAD = 4 * 1024 * 1024;
const ICE = process.env.ICE_SERVERS
  ? JSON.parse(process.env.ICE_SERVERS)
  : [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun1.l.google.com:19302' }];
const COLORS = ['#ff7a3d', '#3de0b0', '#6ea8ff', '#c78bff', '#ff6b9a', '#f5c542', '#52d6e8', '#9be564'];

/* ---------- dados ---------- */
let db = { users: {}, servers: {}, messages: {} };
try { db = JSON.parse(fs.readFileSync(DATA, 'utf8')); } catch {}
let saveTimer;
const save = () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => fs.writeFile(DATA, JSON.stringify(db), () => {}), 400); };
const uid = (n = 8) => crypto.randomBytes(n).toString('hex').slice(0, n);
const code = () => Array.from({ length: 6 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[crypto.randomInt(32)]).join('');
const levelOf = xp => Math.floor(Math.sqrt(xp / 40)) + 1;

function newServer(name, owner, extra = {}) {
  const s = { id: uid(), name, owner, code: code(), color: COLORS[crypto.randomInt(COLORS.length)], members: [owner],
    channels: [{ id: uid(), name: 'geral', type: 'text' }, { id: uid(), name: 'memes', type: 'text' },
               { id: uid(), name: 'Sala 1', type: 'voice' }, { id: uid(), name: 'Sala 2', type: 'voice' }], ...extra };
  db.servers[s.id] = s;
  s.channels.filter(c => c.type === 'text').forEach(c => { db.messages[c.id] = []; });
  return s;
}
if (!Object.values(db.servers).some(s => s.public)) {
  const s = newServer('Resenha Geral', null, { public: true, code: 'RESENHA' });
  s.members = [];
  db.messages[s.channels[0].id].push({ id: uid(), author: null, ts: Date.now(), kind: 'system', text: 'Bem-vindo à Resenha! Use /roll, /flip, /8ball e /poll. Entre numa sala de voz para conversar e compartilhar tela.', reactions: {} });
  save();
}

const pub = u => ({ id: u.id, name: u.name, color: u.color, level: levelOf(u.xp || 0), xp: u.xp || 0 });
const chanInfo = id => { for (const s of Object.values(db.servers)) { const c = s.channels.find(c => c.id === id); if (c) return { s, c }; } return null; };
const isMember = (s, id) => s.members.includes(id);
const serverView = s => ({ id: s.id, name: s.name, color: s.color, code: s.code, owner: s.owner, channels: s.channels,
  members: s.members.map(id => db.users[id]).filter(Boolean).map(pub) });

/* ---------- conexões ---------- */
const conns = new Set();            // todas as conexões autenticadas
const byUser = id => [...conns].filter(c => c.userId === id);
const online = () => [...new Set([...conns].map(c => c.userId))];
const toUser = (id, o) => byUser(id).forEach(c => c.send(o));
const toAll = o => conns.forEach(c => c.send(o));
const toServer = (s, o) => s.members.forEach(id => toUser(id, o));

/* ---------- voz ---------- */
const voice = new Map();            // channelId -> Map(userId -> estado)
const voiceOf = new Map();          // userId -> channelId
const voiceWs = new Map();          // userId -> conexão
function voiceList(chId) { return [...(voice.get(chId) || new Map())].map(([id, st]) => ({ id, ...st })); }
function voiceBroadcast(chId) {
  const info = chanInfo(chId); if (!info) return;
  toServer(info.s, { t: 'voice_update', channelId: chId, users: voiceList(chId) });
}
function voiceLeave(userId) {
  const chId = voiceOf.get(userId); if (!chId) return;
  voice.get(chId)?.delete(userId); if (!voice.get(chId)?.size) voice.delete(chId);
  voiceOf.delete(userId); voiceWs.delete(userId); voiceBroadcast(chId);
}
const voiceSnapshot = () => Object.fromEntries([...voice.keys()].map(k => [k, voiceList(k)]));

/* ---------- XP ---------- */
function giveXp(u) {
  const now = Date.now(); if (now - (u.lastXp || 0) < 8000) return;
  u.lastXp = now; const before = levelOf(u.xp || 0); u.xp = (u.xp || 0) + 8 + crypto.randomInt(8);
  const after = levelOf(u.xp);
  toAll({ t: 'user_update', user: pub(u) });
  if (after > before) toUser(u.id, { t: 'level_up', level: after });
}

/* ---------- comandos ---------- */
const BALL = ['Com certeza.', 'Sem dúvida.', 'Provavelmente sim.', 'Talvez.', 'Pergunta de novo depois.', 'Não conte com isso.', 'Minhas fontes dizem não.', 'Nem pensar.'];
function runCommand(text) {
  const [cmd, ...rest] = text.slice(1).split(/\s+/); const arg = rest.join(' ').trim();
  switch (cmd.toLowerCase()) {
    case 'roll': {
      const m = /^(\d{1,2})?d(\d{1,4})$/i.exec(arg || 'd20'); if (!m) return { text: 'Use /roll 2d6 (até 20 dados, até d1000).', kind: 'game' };
      const n = Math.min(+(m[1] || 1), 20), sides = Math.max(2, Math.min(+m[2], 1000));
      const r = Array.from({ length: n }, () => 1 + crypto.randomInt(sides));
      return { kind: 'game', text: `🎲 rolou ${n}d${sides}: ${r.join(' + ')}${n > 1 ? ' = **' + r.reduce((a, b) => a + b) + '**' : ''}` };
    }
    case 'flip': return { kind: 'game', text: '🪙 jogou a moeda: **' + (crypto.randomInt(2) ? 'cara' : 'coroa') + '**' };
    case '8ball': return { kind: 'game', text: `🎱 ${arg || '...'} → **${BALL[crypto.randomInt(BALL.length)]}**` };
    case 'shrug': return { text: (arg ? arg + ' ' : '') + '¯\\_(ツ)_/¯' };
    case 'tableflip': return { text: '(╯°□°）╯︵ ┻━┻' };
    case 'me': return arg ? { kind: 'me', text: arg } : null;
    case 'poll': {
      const m = /^"([^"]{1,120})"\s+(.+)$/.exec(arg); const opts = m ? m[2].split('|').map(s => s.trim()).filter(Boolean).slice(0, 6) : [];
      if (!m || opts.length < 2) return { kind: 'game', text: 'Use: /poll "Pergunta" opção 1 | opção 2 | opção 3' };
      return { kind: 'poll', text: '', poll: { q: m[1], options: opts.map(t => ({ t: t.slice(0, 60), votes: [] })) } };
    }
  }
  return null;
}

/* ---------- handlers ---------- */
const H = {
  auth(ws, m) {
    let u = Object.values(db.users).find(x => x.token && x.token === m.token);
    if (!u) {
      const name = String(m.name || '').trim().slice(0, 20) || 'Visitante';
      u = { id: uid(), token: uid(24), name, color: COLORS[crypto.randomInt(COLORS.length)], xp: 0, created: Date.now() };
      db.users[u.id] = u;
      Object.values(db.servers).filter(s => s.public).forEach(s => s.members.push(u.id));
      save();
    }
    ws.userId = u.id; const first = ![...conns].some(c => c.userId === u.id); conns.add(ws);
    const servers = Object.values(db.servers).filter(s => isMember(s, u.id)).map(serverView);
    ws.send({ t: 'ready', token: u.token, me: pub(u), servers, online: online(), voice: voiceSnapshot(), ice: ICE, inVoice: voiceOf.get(u.id) || null });
    if (first) toAll({ t: 'presence', id: u.id, online: true });
  },
  create_server(ws, m) {
    const name = String(m.name || '').trim().slice(0, 30); if (!name) return;
    const s = newServer(name, ws.userId); save();
    toUser(ws.userId, { t: 'server_update', server: serverView(s), focus: true });
  },
  join_server(ws, m) {
    const c = String(m.code || '').trim().toUpperCase();
    const s = Object.values(db.servers).find(x => x.code === c);
    if (!s) return ws.send({ t: 'error', text: 'Convite não encontrado.' });
    if (!isMember(s, ws.userId)) { s.members.push(ws.userId); save(); }
    toServer(s, { t: 'server_update', server: serverView(s), focus: ws.userId });
  },
  leave_server(ws, m) {
    const s = db.servers[m.serverId]; if (!s || !isMember(s, ws.userId)) return;
    if (s.owner === ws.userId) return ws.send({ t: 'error', text: 'O dono não pode sair do próprio servidor.' });
    s.members = s.members.filter(id => id !== ws.userId); save();
    toUser(ws.userId, { t: 'server_removed', id: s.id }); toServer(s, { t: 'server_update', server: serverView(s) });
  },
  create_channel(ws, m) {
    const s = db.servers[m.serverId]; if (!s || s.owner !== ws.userId) return ws.send({ t: 'error', text: 'Só o dono do servidor cria canais.' });
    const type = m.type === 'voice' ? 'voice' : 'text';
    const name = String(m.name || '').trim().slice(0, 24); if (!name) return;
    const c = { id: uid(), name: type === 'text' ? name.toLowerCase().replace(/\s+/g, '-') : name, type };
    s.channels.push(c); if (type === 'text') db.messages[c.id] = []; save();
    toServer(s, { t: 'server_update', server: serverView(s) });
  },
  delete_channel(ws, m) {
    const info = chanInfo(m.channelId); if (!info || info.s.owner !== ws.userId) return;
    if (info.s.channels.filter(c => c.type === 'text').length < 2 && info.c.type === 'text') return ws.send({ t: 'error', text: 'Mantenha ao menos um canal de texto.' });
    [...(voice.get(info.c.id) || [])].forEach(([id]) => voiceLeave(id));
    info.s.channels = info.s.channels.filter(c => c.id !== info.c.id); delete db.messages[info.c.id]; save();
    toServer(info.s, { t: 'server_update', server: serverView(info.s) });
  },
  history(ws, m) {
    const info = chanInfo(m.channelId); if (!info || !isMember(info.s, ws.userId)) return;
    ws.send({ t: 'history', channelId: m.channelId, messages: (db.messages[m.channelId] || []).slice(-100) });
  },
  send(ws, m) {
    const info = chanInfo(m.channelId); if (!info || !isMember(info.s, ws.userId)) return;
    const u = db.users[ws.userId]; let text = String(m.text || '').slice(0, 2000).trim();
    let image = typeof m.image === 'string' && m.image.startsWith('data:image/') && m.image.length < 2.2e6 ? m.image : null;
    if (!text && !image) return;
    let extra = {};
    if (text.startsWith('/') && !image) { const r = runCommand(text); if (r) { extra = r; text = r.text; } }
    const msg = { id: uid(), author: u.id, ts: Date.now(), text, reactions: {}, ...extra };
    if (image) msg.image = image;
    const list = db.messages[m.channelId] || (db.messages[m.channelId] = []);
    list.push(msg); if (list.length > 300) list.splice(0, list.length - 300);
    giveXp(u); save();
    toServer(info.s, { t: 'message', channelId: m.channelId, message: msg });
  },
  edit(ws, m) {
    const info = chanInfo(m.channelId); if (!info) return;
    const msg = (db.messages[m.channelId] || []).find(x => x.id === m.id);
    if (!msg || msg.author !== ws.userId || msg.kind === 'poll') return;
    msg.text = String(m.text || '').slice(0, 2000); msg.edited = true; save();
    toServer(info.s, { t: 'message_update', channelId: m.channelId, message: msg });
  },
  del(ws, m) {
    const info = chanInfo(m.channelId); if (!info) return;
    const list = db.messages[m.channelId] || []; const msg = list.find(x => x.id === m.id);
    if (!msg || (msg.author !== ws.userId && info.s.owner !== ws.userId)) return;
    db.messages[m.channelId] = list.filter(x => x.id !== m.id); save();
    toServer(info.s, { t: 'message_delete', channelId: m.channelId, id: m.id });
  },
  react(ws, m) {
    const info = chanInfo(m.channelId); if (!info || !isMember(info.s, ws.userId)) return;
    const msg = (db.messages[m.channelId] || []).find(x => x.id === m.id); const e = String(m.emoji || '').slice(0, 8);
    if (!msg || !e) return;
    const arr = msg.reactions[e] || (msg.reactions[e] = []); const i = arr.indexOf(ws.userId);
    if (i >= 0) arr.splice(i, 1); else if (Object.keys(msg.reactions).length < 20) arr.push(ws.userId);
    if (!arr.length) delete msg.reactions[e]; save();
    toServer(info.s, { t: 'message_update', channelId: m.channelId, message: msg });
  },
  vote(ws, m) {
    const info = chanInfo(m.channelId); if (!info || !isMember(info.s, ws.userId)) return;
    const msg = (db.messages[m.channelId] || []).find(x => x.id === m.id); if (!msg?.poll) return;
    const opt = msg.poll.options[m.opt]; if (!opt) return;
    const had = opt.votes.includes(ws.userId);
    msg.poll.options.forEach(o => { o.votes = o.votes.filter(v => v !== ws.userId); });
    if (!had) opt.votes.push(ws.userId); save();
    toServer(info.s, { t: 'message_update', channelId: m.channelId, message: msg });
  },
  typing(ws, m) {
    const info = chanInfo(m.channelId); if (!info || !isMember(info.s, ws.userId)) return;
    info.s.members.filter(id => id !== ws.userId).forEach(id => toUser(id, { t: 'typing', channelId: m.channelId, userId: ws.userId }));
  },
  profile(ws, m) {
    const u = db.users[ws.userId]; const name = String(m.name || '').trim().slice(0, 20);
    if (name.length >= 2) u.name = name;
    if (/^#[0-9a-f]{6}$/i.test(m.color || '')) u.color = m.color; save();
    toAll({ t: 'user_update', user: pub(u) });
  },
  voice_join(ws, m) {
    const info = chanInfo(m.channelId); if (!info || info.c.type !== 'voice' || !isMember(info.s, ws.userId)) return;
    voiceLeave(ws.userId);
    const room = voice.get(m.channelId) || new Map(); voice.set(m.channelId, room);
    const peers = [...room.keys()];
    room.set(ws.userId, { muted: !!m.muted, deafened: false, sharing: false, cam: false });
    voiceOf.set(ws.userId, m.channelId); voiceWs.set(ws.userId, ws);
    ws.send({ t: 'voice_peers', channelId: m.channelId, peers });
    voiceBroadcast(m.channelId);
  },
  voice_leave(ws) { if (voiceWs.get(ws.userId) === ws) voiceLeave(ws.userId); },
  voice_state(ws, m) {
    const chId = voiceOf.get(ws.userId); const st = voice.get(chId)?.get(ws.userId); if (!st) return;
    for (const k of ['muted', 'deafened', 'sharing', 'cam']) if (k in m) st[k] = !!m[k];
    voiceBroadcast(chId);
  },
  signal(ws, m) {
    const chId = voiceOf.get(ws.userId); if (!chId || voiceOf.get(m.to) !== chId) return;
    voiceWs.get(m.to)?.send({ t: 'signal', from: ws.userId, data: m.data });
  },
  sound(ws, m) {
    const chId = voiceOf.get(ws.userId); if (!chId) return;
    [...voice.get(chId).keys()].forEach(id => voiceWs.get(id)?.send({ t: 'sound', userId: ws.userId, name: String(m.name || '').slice(0, 20) }));
  },
};

/* ---------- WebSocket mínimo ---------- */
function frame(op, payload) {
  const len = payload.length; let h;
  if (len < 126) h = Buffer.from([128 | op, len]);
  else if (len < 65536) { h = Buffer.alloc(4); h[0] = 128 | op; h[1] = 126; h.writeUInt16BE(len, 2); }
  else { h = Buffer.alloc(10); h[0] = 128 | op; h[1] = 127; h.writeBigUInt64BE(BigInt(len), 2); }
  return Buffer.concat([h, payload]);
}
function readFrame(buf) {
  if (buf.length < 2) return null;
  const fin = !!(buf[0] & 128), op = buf[0] & 15, masked = !!(buf[1] & 128); let len = buf[1] & 127, off = 2;
  if (len === 126) { if (buf.length < 4) return null; len = buf.readUInt16BE(2); off = 4; }
  else if (len === 127) { if (buf.length < 10) return null; len = Number(buf.readBigUInt64BE(2)); off = 10; }
  if (len > MAX_PAYLOAD) return { err: true };
  const start = off + (masked ? 4 : 0), end = start + len; if (buf.length < end) return null;
  let payload = buf.subarray(start, end);
  if (masked) { const mk = buf.subarray(off, off + 4); payload = Buffer.from(payload); for (let i = 0; i < payload.length; i++) payload[i] ^= mk[i & 3]; }
  return { fin, op, payload, used: end };
}
function upgrade(req, socket) {
  const key = req.headers['sec-websocket-key']; if (!key) return socket.destroy();
  const accept = crypto.createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
  socket.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\n\r\n`);
  socket.setNoDelay(true);
  const ws = { userId: null, alive: true, send: o => { if (!socket.destroyed) socket.write(frame(1, Buffer.from(JSON.stringify(o)))); } };
  let buf = Buffer.alloc(0), parts = [], closed = false;
  const close = () => {
    if (closed) return; closed = true; clearInterval(ping); conns.delete(ws); socket.destroy();
    if (!ws.userId) return;
    if (voiceWs.get(ws.userId) === ws) voiceLeave(ws.userId);
    if (!byUser(ws.userId).length) toAll({ t: 'presence', id: ws.userId, online: false });
  };
  const ping = setInterval(() => { if (!ws.alive) return close(); ws.alive = false; socket.write(frame(9, Buffer.alloc(0))); }, 25000);
  socket.on('data', d => {
    buf = Buffer.concat([buf, d]);
    for (let f; (f = readFrame(buf));) {
      if (f.err) return close();
      buf = buf.subarray(f.used);
      if (f.op === 8) return close();
      if (f.op === 9) { socket.write(frame(10, f.payload)); continue; }
      if (f.op === 10) { ws.alive = true; continue; }
      parts.push(f.payload); if (!f.fin) continue;
      const text = Buffer.concat(parts).toString('utf8'); parts = [];
      try { const m = JSON.parse(text); ws.alive = true;
        if (m.t === 'auth') H.auth(ws, m); else if (ws.userId && H[m.t]) H[m.t](ws, m);
      } catch (e) { console.error('msg error', e.message); }
    }
  });
  socket.on('close', close); socket.on('error', close);
}

/* ---------- HTTP estático ---------- */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const handler = (req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'index.html';
  if (!PUBLIC_FILES.has(p)) { res.writeHead(404); return res.end('Não encontrado'); }
  fs.readFile(path.join(PUB, p), (err, data) => {
    if (err) { res.writeHead(404); return res.end('Não encontrado'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-cache' }); res.end(data);
  });
};
const tls = process.env.SSL_KEY && process.env.SSL_CERT ? { key: fs.readFileSync(process.env.SSL_KEY), cert: fs.readFileSync(process.env.SSL_CERT) } : null;
const server = tls ? https.createServer(tls, handler) : http.createServer(handler);
server.on('upgrade', (req, socket) => req.url.startsWith('/ws') ? upgrade(req, socket) : socket.destroy());
server.listen(PORT, () => console.log(`Resenha rodando em ${tls ? 'https' : 'http'}://localhost:${PORT}`));
