// 共用工具：存檔、發音、語音輸入、AI
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const day = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5);
const cap = n => window.claude?.use ? window.claude.use(n).catch(() => null) : Promise.resolve(null);
let toastT; const quiet = { on: false };   // 還原上次測驗結果時，不重複加分或跳訊息
const toast = m => { if (quiet.on) return; const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); };
const ls = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } } };

/* ── 學習紀錄：本機立即存，登入時同步到個人私有資料 ── */
const blank = () => ({ v: 1, reset: 0, done: {}, steps: {}, srs: {}, own: {}, gen: {}, days: {}, sk: {}, ok: {}, tk: { d: 0 }, set: { at: 0, lv: null, goal: 30, rate: 1, src: 'claude' } });
const KEY = 'ywt-progress';
const maxMap = (a = {}, b = {}) => { const o = { ...a }; for (const k in b) o[k] = Math.max(o[k] || 0, b[k]); return o; };
function merge(a, b) {
  a = { ...blank(), ...a }; b = { ...blank(), ...b };
  if (a.reset !== b.reset) return a.reset > b.reset ? a : b;
  const steps = { ...a.steps }; for (const k in b.steps) steps[k] = maxMap(steps[k], b.steps[k]);
  const srs = { ...a.srs }; for (const k in b.srs) if (!srs[k] || b.srs[k][2] > srs[k][2]) srs[k] = b.srs[k];
  const keep = (x, y) => { const o = { ...y, ...x }; for (const k in o) if (x[k] === 0 || y[k] === 0) o[k] = 0; return o; };
  return { v: 1, reset: a.reset, done: maxMap(a.done, b.done), steps, srs, own: keep(a.own, b.own), gen: keep(a.gen, b.gen), days: maxMap(a.days, b.days), sk: maxMap(a.sk, b.sk), ok: maxMap(a.ok, b.ok),
    tk: a.tk.d === b.tk.d ? { ...a.tk, ...b.tk } : a.tk.d > b.tk.d ? a.tk : b.tk, set: { ...blank().set, ...(a.set.at >= b.set.at ? a.set : b.set) } };
}
let S = merge(blank(), ls.get(KEY, {})), ref = null, syncT, syncing = false, syncState = '只存在這個瀏覽器';
function save() { ls.set(KEY, S); clearTimeout(syncT); if (ref) syncT = setTimeout(sync, 1500); }
async function sync() {
  if (!ref || syncing) return; syncing = true;
  try {
    const snap = await ref.get();
    if (snap.metadata?.fromCache) throw 0;            // 沒讀到最新版就先不覆寫
    if (snap.exists) S = merge(S, JSON.parse(snap.data().json));
    ls.set(KEY, S);
    const json = JSON.stringify(S);
    if (!snap.exists || snap.data().json !== json) await ref.set({ json });
    syncState = '已同步到你的帳號，換裝置也能接著學';
  } catch { syncState = '暫時無法同步，紀錄先存在這個瀏覽器'; clearTimeout(syncT); syncT = setTimeout(sync, 30000); }
  syncing = false;
}
(async () => {
  const [db, user] = await Promise.all([cap('db'), cap('user')]);
  if (!db || !user) return; const id = await user.id(); if (!id) return;
  ref = db.doc('data/users/' + id + '/progress'); await sync(); document.dispatchEvent(new Event('synced'));
})().catch(() => { });

/* ── 經驗值、連續天數、能力 ── */
function gain(n, sk, task) {
  if (quiet.on) return;
  const d = day(); S.days[d] = (S.days[d] || 0) + n; if (sk) S.sk[sk] = (S.sk[sk] || 0) + n;
  if (task) { if (S.tk.d !== d) S.tk = { d }; S.tk[task] = 1; } save();
}
const did = t => S.tk.d === day() && S.tk[t];
function streak() { let d = day(), n = 0; if (!S.days[d]) d--; while (S.days[d]) { n++; d--; } return n; }

/* ── 字典與間隔複習 ── */
const DICT = {}; const addDict = w => { const k = w.w.toLowerCase(); if (!DICT[k]) DICT[k] = w; };
UNITS.forEach(u => u.words.forEach(addDict)); PRO.forEach(p => p.terms.forEach(addDict)); WORDS.forEach(addDict);
READS.forEach(r => r.gloss.forEach(([w, z]) => addDict({ w, z, p: '', e: '', ez: '' })));
// 音標與插圖
const WMAP = new Map(WORDS.map(w => [w.w.toLowerCase(), w]));
const media = w => { const k = w.w.toLowerCase(), x = w.k ? w : WMAP.get(k), m = w.k ? [w.k, w.pic] : MEDIA[k] || (x ? [x.k, x.pic] : ['', '']); return { kk: m[0], pic: m[1] }; };
const kkH = w => { const k = media(w).kk; return k ? `<span class="kk" lang="en">[${esc(k)}]</span>` : ''; };
const svgH = c => c.split(' ').map(x => window.PICS?.[x] ? `<svg viewBox="0 0 36 36">${PICS[x]}</svg>` : '').join('');
const picH = (w, cls = '') => { const c = typeof w === 'string' ? w : media(w).pic; return c ? `<i class="pic n${c.split(' ').length} ${cls}" data-p="${esc(c)}" aria-hidden="true">${svgH(c)}</i>` : ''; };
document.addEventListener('pics', () => $$('.pic').forEach(e => { if (!e.firstChild) e.innerHTML = svgH(e.dataset.p); }));
addEventListener('load', () => { const s = document.createElement('script'); s.src = 'pics.js'; document.head.append(s); });
// 測驗進度：做到一半離開，回來從同一題繼續
const QZ = 'ywt-quiz', qzGet = k => ls.get(QZ, {})[k], qzSet = (k, v) => { const m = ls.get(QZ, {}); if (v) m[k] = { ...v, t: Date.now() }; else delete m[k]; const ks = Object.keys(m).sort((a, b) => m[b].t - m[a].t); ks.slice(40).forEach(x => delete m[x]); ls.set(QZ, m); };
const genList = () => Object.entries(S.gen).filter(e => e[1]).map(e => ({ ...e[1], id: e[0], gen: 1 }));
const getWord = k => S.own[k] || DICT[k] || genList().flatMap(g => g.terms).find(t => t.w.toLowerCase() === k);
const GAP = [0, 1, 3, 7, 16, 35, 90];
const learn = w => { const k = w.w.toLowerCase(); if (!S.srs[k] || S.srs[k][0] < 0) S.srs[k] = [0, day(), Date.now()]; };
const lapse = w => { S.srs[w.w.toLowerCase()] = [0, day(), Date.now()]; };
const due = () => Object.keys(S.srs).filter(k => S.srs[k][0] >= 0 && S.srs[k][1] <= day() && getWord(k));
const known = () => Object.values(S.srs).filter(x => x[0] >= 3).length;
function lookup(s) {   // 變化形也查得到：複數、過去式、比較級、縮寫
  const k = s.toLowerCase().replace(/[’‘]/g, "'").replace(/[-']+$/, '');
  const f = FORMS[k]; if (f) return f[0] === '=' ? lookup(f.slice(1)) : { w: s.replace(/[’‘]/g, "'"), p: '', z: f, e: '', ez: '' };
  const own = getWord(k); if (own) return own;
  const v = IRREG.find(r => r.slice(0, 3).some(c => c.split(' / ').includes(k))); if (v) return getWord(v[0]) || { w: v[0], p: 'v.', z: v[3], e: '', ez: '' };
  const c = [], end = (e, ...to) => { if (k.endsWith(e) && k.length - e.length > 1) to.forEach(t => c.push(k.slice(0, -e.length) + t)); };
  end("'s", ''); end("s'", 's', ''); end('s', ''); end('ies', 'y'); end('es', ''); end('ied', 'y'); end('d', ''); end('ed', ''); end('ing', 'e', ''); end('ier', 'y'); end('iest', 'y'); end('r', ''); end('er', ''); end('st', ''); end('est', ''); end('ily', 'y'); end('ly', '', 'le');
  const d = /^(.*?([b-df-hj-np-tv-z]))\2(ed|ing|er|est)$/.exec(k); if (d) c.push(d[1]);
  for (const x of c) { const w = FORMS[x] ? lookup(x) : getWord(x); if (w) return w; }
  return k.includes('-') ? { w: s, p: '', z: k.split('-').map(x => lookup(x)?.z.split('、')[0] || x).join('＋'), e: '', ez: '' } : null;
}

/* ── 發音：優先使用 Claude 語音，失敗時改用瀏覽器語音 ── */
let tts = null, sayId = 0; cap('tts').then(t => { tts = t; });
const synth = window.speechSynthesis; let voices = []; const loadV = () => { voices = synth ? synth.getVoices().filter(v => /^en/i.test(v.lang)) : []; }; loadV(); synth?.addEventListener?.('voiceschanged', loadV);
// 朗讀速度：0.4 到 1.3，預設 0.8（適合初學者）
const speed = () => S.set.spd ?? (S.set.rate !== 1 ? S.set.rate : .8);
const claudeVoice = r => tts && S.set.src === 'claude' && (r >= .7 || !voices.length);   // Claude 語音最慢 0.7，更慢時改用瀏覽器語音
const clampR = r => Math.min(1.5, Math.max(.7, r));
function browserSay(text, rate, alt, zh) {
  return new Promise(res => {
    if (!synth) { toast('這個瀏覽器沒有英文語音'); return res(false); }
    synth.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = zh ? 'zh-TW' : 'en-US'; u.rate = rate;
    const us = voices.filter(v => /en[-_]US/i.test(v.lang)), pool = us.length ? us : voices; if (zh) { const v = synth.getVoices().filter(v => /^zh/i.test(v.lang)); const t = v.find(v => /TW|Hant/i.test(v.lang)) || v[0]; if (t) u.voice = t; } else if (pool.length) u.voice = pool[alt ? 1 % pool.length : 0];
    const t = setTimeout(() => res(true), 3000 + text.length * (zh ? 330 : 140) / rate); u.onend = u.onerror = () => { clearTimeout(t); res(true); }; synth.speak(u);
  });
}
function hush() { sayId++; try { tts?.stop(); } catch { } synth?.cancel(); }
async function say(text, { slow, alt } = {}) {
  hush(); const me = sayId, rate = Math.max(.35, speed() * (slow ? .7 : 1));
  if (claudeVoice(rate)) {
    const t0 = Date.now();
    try { await tts.speak(text, { rate: clampR(rate), language: 'en', voice: alt ? 'glassy' : 'buttery' }); return me === sayId; }
    catch (e) { if (me !== sayId) return false; if (e?.code === 'not_granted') tts = null; if (Date.now() - t0 > 2500) return false; }
  }
  await browserSay(text, rate, alt); return me === sayId;
}
// 答對時：先說「答對了」，再把答案念一遍
async function praise(en) {
  if (S.set.praise === 0) return; hush(); const me = sayId, rate = speed();
  if (claudeVoice(rate)) {
    const t0 = Date.now();
    try { await tts.speak([{ text: '答對了！', language: 'zh' }, ...(en ? [{ text: en, language: 'en' }] : [])], { rate: clampR(rate) }); return; }
    catch (e) { if (me !== sayId) return; if (e?.code === 'not_granted') tts = null; if (Date.now() - t0 > 2500) return; }
  }
  await browserSay('答對了！', 1, 0, true); if (en && me === sayId) await browserSay(en, rate);
}
// 中英夾雜的文字：中文用中文語音、英文用英文語音，依序念出
function mixParts(t) {
  t = t.replace(/\s*[／/]\s*/g, '，').replace(/→/g, '，變成，').replace(/＋/g, '，加，').replace(/＝/g, '，等於，').replace(/_{2,}/g, '，空格，').replace(/[「」『』（）()]/g, ' ');
  const out = []; for (const m of t.matchAll(/[A-Za-z][A-Za-z0-9'’,.?!:;…\- ]*|[^A-Za-z]+/g)) {
    const en = /[A-Za-z]/.test(m[0]); if (!en && !/[\u4e00-\u9fff\u3105-\u3129\d]/.test(m[0])) continue;
    if (en) out.push({ text: m[0].trim(), en }); else for (const x of m[0].split(/(?<=[。；！？])/)) if (/[\u4e00-\u9fff\u3105-\u3129\d]/.test(x)) out.push({ text: x.replace(/^[\s，、。；：]+/, '').trim(), en: false });
  } return out;
}
async function sayMix(text) {
  hush(); const me = sayId, rate = speed(), zr = Math.min(1.1, rate + .15), ps = mixParts(text);
  if (claudeVoice(rate)) {
    const t0 = Date.now();
    try { await tts.speak(ps.map(p => ({ text: p.text, language: p.en ? 'en' : 'zh', rate: clampR(p.en ? rate : zr) }))); return me === sayId; }
    catch (e) { if (me !== sayId) return false; if (e?.code === 'not_granted') tts = null; if (Date.now() - t0 > 2500) return false; }
  }
  for (const p of ps) { await browserSay(p.text, p.en ? rate : zr, 0, !p.en); if (me !== sayId) return false; }
  return true;
}
const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>';
const sayB = (t, slow) => `<button class="say${slow ? ' slow' : ''}" type="button" data-say="${esc(t)}"${slow ? ' data-slow="1"' : ''} aria-label="${slow ? '慢速播放' : '播放'}：${esc(t.slice(0, 40))}">${slow ? '慢' : ICON}</button>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) { say(b.dataset.say, { slow: b.dataset.slow }); } });

/* ── 比對 ── */
const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const norm = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/\bcan't\b/g, 'cannot').replace(/\bcan not\b/g, 'cannot').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/'d\b/g, ' would')
  .replace(/\b(it|he|she|that|this|there|here|what|where|who|how|everyone|name)'s\b/g, '$1 is').replace(/\blet's\b/g, 'let us').replace(/'/g, '').replace(/\bok\b/g, 'okay').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').map(w => /^\d+$/.test(w) && NUM[+w] || w).filter(Boolean);
const same = (a, b) => norm(a).join(' ') === norm(b).join(' ');
function diff(target, got) {  // 逐字比對：LCS
  const raw = target.split(/\s+/), T = raw.map(w => norm(w).join(' ')), A = T.flatMap((t, i) => t ? t.split(' ').map(x => [x, i]) : []), G = norm(got), m = A.length, n = G.length, L = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = m; i--;) for (let j = n; j--;) L[i][j] = A[i][0] === G[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const miss = new Set(); let i = 0, j = 0; while (i < m) { if (j < n && A[i][0] === G[j]) { i++; j++; } else if (j < n && L[i][j + 1] >= L[i + 1][j]) j++; else { miss.add(A[i][1]); i++; } }
  return { score: m ? Math.round(L[0][0] / m * 100) : 0, html: raw.map((w, i) => `<span class="${miss.has(i) ? 'miss' : 'hit'}">${esc(w)}</span>`).join(' ') };
}

/* ── 語音輸入 ── */
let mic = null; const micReady = cap('dictation').then(d => { mic = d; if (d) document.dispatchEvent(new Event('mic')); return d; });
let micUser = null;   // 目前使用麥克風的元件
micReady.then(d => {
  if (!d) return;
  d.onPartial(({ text }) => micUser?.part(text)); d.onFinal(({ text }) => micUser?.final(text));
  d.onState(({ state, reason }) => { micUser?.state(state); if (state === 'idle') { const u = micUser; micUser = null; u?.end(reason); } });
});
function listen(user) {  // 必須直接由點擊呼叫
  if (micUser) { mic.stop().catch(() => { }); return; }
  hush(); micUser = user;
  mic.start({ language: 'en' }).catch(e => { micUser = null; user.state('idle'); toast(e.code === 'not_granted' ? '麥克風未獲允許，可以改用鍵盤輸入' : e.code === 'unavailable' ? '這裡無法使用語音輸入，請改用鍵盤' : '沒有聽到聲音，請再試一次'); if (e.code === 'not_granted' || e.code === 'unavailable') { mic = null; $$('.mic').forEach(b => b.hidden = true); } });
}

/* ── AI ── */
// 不在 Claude 裡時，改連自己的 Apps Script 中繼站。網址與通行碼只存在這台裝置。
const inClaude = !!window.claude?.use, AIKEY = 'ywt-ai';
const aiConf = () => { const c = ls.get(AIKEY, {}); return { url: c.url || (typeof AI_URL === 'string' ? AI_URL : '') || '', code: c.code || '' }; };
const goodUrl = u => /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u);
async function remoteAsk(messages, json, conf = aiConf()) {
  const ab = new AbortController(), t = setTimeout(() => ab.abort(), 120000); let d;
  try { const r = await fetch(conf.url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ code: conf.code, messages, json }), signal: ab.signal }); d = await r.json(); }
  catch { throw { code: 'network' }; } finally { clearTimeout(t); }
  if (!d?.ok) throw { code: d?.code || 'error' }; return d.text;
}
function remoteAI() {
  const c = aiConf(); if (inClaude || !goodUrl(c.url) || !c.code) return null;
  const msgs = i => typeof i === 'string' ? [{ role: 'user', content: i }] : i;
  const f = async i => ({ text: await remoteAsk(msgs(i), false) });
  f.json = async i => { const s = await remoteAsk(msgs(i), true); return JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1)); };
  return f;
}
let sample = null, aiKnown = false; const canUnlock = () => !sample && !inClaude && goodUrl(aiConf().url);   /* 有中繼站網址，只差通行碼 */
const setAI = s => { sample = s; document.body.classList.toggle('ai-on', !!s || canUnlock()); };   /* 沒有語言模型時，.needai 按鈕會隱藏 */
 cap('sample').then(s => { setAI(s || remoteAI()); aiKnown = true; document.dispatchEvent(new Event('ai')); });
const AIERR = e => e?.code === 'passcode' ? '通行碼不正確，請到「設定」重新輸入。' : e?.code === 'key' ? 'Gemini 金鑰無效或沒有權限，請檢查 Apps Script 的指令碼屬性。' : e?.code === 'setup' ? 'Apps Script 還沒設定 GEMINI_KEY 或 PASSCODE。' : e?.code === 'too_long' ? '內容太長，請縮短後再試。' : e?.code === 'network' ? '連不上 AI 中繼站。請檢查網路、網址，以及部署時是否選了「所有人」都能存取。' : e?.code === 'rate_limited' ? '目前使用量已達上限，請稍後再試。' : e?.code === 'not_granted' ? '你尚未允許這個頁面使用 AI，可在頁面權限中開啟。' : 'AI 暫時沒有回應，請再試一次。';
const noAI = '線上 AI 還沒連線。請到「設定」輸入通行碼，或在 Claude 中開啟英文通。';
// 還沒輸入通行碼就使用 AI：帶到設定頁，完成後可以回到原本的頁面
let unlockFrom = '';
function askCode() { unlockFrom = location.hash.slice(1) || 'today'; location.hash = 'me'; }
function lockBox(el) { el.innerHTML = '<div class="note"><b>使用 AI 功能需要通行碼</b><p>到「設定」輸入一次，這台裝置就會記住。</p><button type="button" class="btn hot">到設定輸入通行碼</button></div>'; $('button', el).onclick = askCode; }
// 沒有內建 AI 時：複製提示詞，貼到 Claude 對話使用
function copyBox(el, prompt, what) {
  el.innerHTML = `<div class="note"><b>線上 AI 還沒連線</b><p>到<a href="#me">設定</a>輸入通行碼就能直接使用。也可以按「複製」，再到 Claude 的對話框貼上送出，就能${esc(what)}。</p><div class="row"><button type="button" class="btn hot cp">複製</button><a class="btn" href="https://claude.ai/new" target="_blank" rel="noopener">開啟 Claude</a></div><textarea class="field ct" readonly hidden aria-label="要複製的內容" style="margin-top:12px"></textarea></div>`;
  const b = $('.cp', el), t = $('.ct', el); t.value = prompt;
  b.onclick = async () => { try { await navigator.clipboard.writeText(prompt); b.textContent = '已複製'; toast('已複製，到 Claude 貼上即可'); } catch { t.hidden = false; t.focus(); t.select(); toast('請長按選取文字後複製'); } };
}
