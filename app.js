/* English Quiz. Copyright (c) 2026 Black Stone. All rights reserved. */
/* App version, shown at the top of the app and printed on the add-file guide. Raise it on every update. */
const APP_VERSION = 'v1.6.1', APP_DATE = '1 Jan 2027';
const LIB_VERSION = 23;

function validateLibrary() {
  if (!Array.isArray(LIBRARY)) return;
  LIBRARY.forEach((entry, i) => {
    const sLen = Array.isArray(entry.sentences) ? entry.sentences.length : 0;
    if (Array.isArray(entry.tr) && entry.tr.length !== sLen) console.warn(`[LIBRARY ${i}] tr length mismatch`);
  });
}
validateLibrary();

/* Version and date under the app name. */
(function () {
  const p = document.querySelector('.brand p');
  if (!p || !p.parentElement) return;
  const b = document.createElement('small');
  b.id = 'appVer'; b.textContent = APP_VERSION + ' · ' + APP_DATE;
  b.style.cssText = 'display:block;font-weight:700;font-size:11px;opacity:.8';
  p.parentElement.append(b);
})();

const EMOJI_ICONS = { listen: '🎧', hint: '✨', translate: '🌍', review: '🎲', due: '🎯', search: '🔎', loop: '🔁', exit: '🚪' };
const emoTag = (emoji, extraClass = '') => `<span class="em-ico ${extraClass}" aria-hidden="true">${emoji}</span>`;
const emoLabel = (emoji, text, extraClass = '') => `<span class="em-btn-inner"><span class="em-ico ${extraClass}" aria-hidden="true">${emoji}</span><span>${text}</span></span>`;

/* ===================== App state ===================== */
const app = document.getElementById('app');
let sentences = [], quiz = [], idx = 0, answers = [], dictAnswers = [], rounds = [], mode = 'Full quiz', active = false;
let cfg = { count: 10, words: 4, level: 'Advanced', mode: 'Fill blanks', auto: false };
const HAS_TTS = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
const OPTS = { count: [5, 10, 20], words: [2, 3, 4], level: ['Beginner', 'Intermediate', 'Advanced'], mode: ['Fill blanks', 'Dictation', 'Words', 'Browse', 'Original'] };
const reduced = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const coarse = () => !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
const buzz = p => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { } };

let wordSayTimer = null;

/* ===================== Small helpers ===================== */
function scrollTopApp() {
  try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }
  catch (e) { window.scrollTo(0, 0); }
}

function closeDd(dd) {
  dd.classList.remove('open');
  const card = dd.closest('.card');
  if (card) card.classList.remove('has-dd-open');
  const b = dd.querySelector('.c-dd-btn');
  if (b) b.setAttribute('aria-expanded', 'false');
}
function closeAllDropdowns() {
  document.querySelectorAll('.c-dd.open').forEach(closeDd);
}
function hideWordPops(except) {
  document.querySelectorAll('.word-pop').forEach(p => { if (p !== except) p.style.display = 'none'; });
  document.querySelectorAll('.word-tok.is-active').forEach(t => t.classList.remove('is-active'));
}

document.addEventListener('click', e => {
  const insideDd = e.target.closest && e.target.closest('.c-dd');
  document.querySelectorAll('.c-dd.open').forEach(dd => { if (dd !== insideDd) closeDd(dd); });
  if (!e.target.closest || (!e.target.closest('.word-tok') && !e.target.closest('.word-pop'))) hideWordPops();
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  closeAllDropdowns();
  hideWordPops();
  const eb = document.getElementById('exitbox');
  if (eb && eb.style.display === 'flex') { const no = document.getElementById('exitno'); if (no) no.click(); }
});
window.addEventListener('resize', () => { closeAllDropdowns(); hideWordPops(); });

function shuffle(a) {
  const out = a.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const plain = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const norm = s => plain(s).replace(/[^a-z0-9]/g, '');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const NUMW = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, hundred: 100 };
const MERGE = { 'i am': 'im', 'you are': 'youre', 'we are': 'were', 'they are': 'theyre', 'it is': 'its', 'that is': 'thats', 'what is': 'whats', 'how is': 'hows', 'where is': 'wheres', 'there is': 'theres', 'here is': 'heres', 'he is': 'hes', 'she is': 'shes', 'let us': 'lets', 'do not': 'dont', 'does not': 'doesnt', 'did not': 'didnt', 'could not': 'couldnt', 'would not': 'wouldnt', 'should not': 'shouldnt', 'is not': 'isnt', 'are not': 'arent', 'was not': 'wasnt', 'were not': 'werent', 'will not': 'wont', 'can not': 'cant', 'i have': 'ive', 'you have': 'youve', 'we have': 'weve', 'they have': 'theyve', 'i will': 'ill', 'you will': 'youll' };
const words = s => {
  const raw = plain(s).replace(/['\u2018\u2019]/g, '').split(/[^a-z0-9]+/).filter(Boolean).map(w => w === 'cannot' ? 'cant' : w);
  const out = [];
  for (let i = 0; i < raw.length; i++) {
    if (i + 1 < raw.length && MERGE[raw[i] + ' ' + raw[i + 1]]) { out.push(MERGE[raw[i] + ' ' + raw[i + 1]]); i++; }
    else if (Object.prototype.hasOwnProperty.call(NUMW, raw[i])) out.push(String(NUMW[raw[i]]));
    else out.push(raw[i]);
  }
  return out;
};
// An answer is right when its words match (numbers as digits or words, contractions merged).
const sameAns = (a, b) => { const x = words(a).join(''), y = words(b).join(''); return x !== '' && x === y; };

// "Anyway," -> { lead: '', core: 'Anyway', trail: ',' }  (punctuation stays outside the blank)
function splitTok(t) {
  const m = /^([^\p{L}\p{N}]*)([\s\S]*?)([^\p{L}\p{N}]*)$/u.exec(String(t));
  return { lead: m[1], core: m[2], trail: m[3] };
}
const tokenize = t => String(t || '').replace(/\u2014/g, '\u2014 ').split(/\s+/).filter(Boolean);

/* ---------- Choosing the words to remove ---------- */
const STOP = new Set(('a an the and or but so if of to in on at by for from with as is am are was were be been being do does did have has had it this that these those i me my you your he him his she her we us our they them their there here not no yes can could will would shall should may might must just than then too very also about into over out up down off one what who whom whose which when where why how all any each every some such own same other more most let s t d ll m re ve').split(/\s+/));
function blankInfo(token) {
  const core = splitTok(token).core;
  const k = norm(core);
  const low = core.toLowerCase().replace(/[\u2018\u2019]/g, "'");
  const contraction = /n't$|'(m|re|ll|ve|d)$/.test(low);
  const base = norm(low.replace(/'s$/, ''));
  const stop = contraction || STOP.has(k) || (/'s$/.test(low) && STOP.has(base));
  return { len: k.length, stop, num: /\d/.test(k) || Object.prototype.hasOwnProperty.call(NUMW, k) };
}
// Very common everyday words: Advanced avoids them unless a sentence has nothing better.
const BASIC = new Set(('need take make time next right good know like went gave came back last long call open left sure once near much look looks help done show tell stay free fine now car bed sit get got put say see ask try use run eat buy pay way day end big new old few lot yet ago far low top hot cold want keep feel find give come goes going thing think good well work live love hand home head part room face case card door week year hour mind turn move play stop wait pick bring leave start check drop park walk meet call text').split(/\s+/));
function pickBlankIdx(tokens, level, want, exclude) {
  const info = tokens.map((t, i) => ({ i, ...blankInfo(t) })).filter(x => !(exclude && exclude.has(x.i)));
  const word = x => !x.stop && !x.num;
  const basic = x => BASIC.has(norm(splitTok(tokens[x.i]).core));
  const pickW = f => info.filter(x => word(x) && f(x));
  const num = info.filter(x => !x.stop && x.num && x.len >= 1);
  const tiers = level === 'Beginner' ? [          // short, everyday words
    pickW(x => x.len >= 3 && x.len <= 5 && basic(x)), pickW(x => x.len >= 3 && x.len <= 5), pickW(x => x.len === 6), pickW(x => x.len > 6), num
  ] : level === 'Intermediate' ? [                // medium words
    pickW(x => x.len >= 4 && x.len <= 6 && !basic(x)), pickW(x => x.len >= 4 && x.len <= 6), pickW(x => x.len > 6), pickW(x => x.len === 3), num
  ] : [                                           // long, less common words
    pickW(x => x.len >= 7), pickW(x => x.len >= 5 && !basic(x)), pickW(x => x.len === 4 && !basic(x)), pickW(x => x.len >= 4), pickW(x => x.len === 3), num
  ];
  const out = [];
  for (const tier of tiers) {
    const sh = shuffle(tier), near = i => out.includes(i - 1) || out.includes(i + 1);
    for (const x of sh) { if (out.length < want && !out.includes(x.i) && !near(x.i)) out.push(x.i); }   // avoid two blanks side by side
    for (const x of sh) { if (out.length < want && !out.includes(x.i)) out.push(x.i); }
    if (out.length >= want) break;
  }
  if (!out.length && !exclude) {
    const longest = info.filter(x => x.len > 0).sort((a, b) => b.len - a.len)[0];
    if (longest) out.push(longest.i);
  }
  return out;
}

/* ===================== Voice (TTS) ===================== */
let voiceCfg = { name: '', rate: 1 };
let cachedVoices = [], bestVoice = null;
function refreshVoices() {
  if (!HAS_TTS) return [];
  try {
    const list = speechSynthesis.getVoices() || [];
    if (list.length) { cachedVoices = list; bestVoice = null; }
  } catch (e) { }
  return cachedVoices;
}
function enVoices() { return refreshVoices().filter(v => /^en/i.test(v.lang)); }
function voiceScore(v) {
  const n = (v.name || '') + ' ' + (v.voiceURI || '');
  let sc = 0;
  if (/en[-_]US/i.test(v.lang)) sc += 30; else if (/en[-_](GB|AU|CA|IE)/i.test(v.lang)) sc += 12;
  if (/natural|neural|online/i.test(n)) sc += 60;
  if (/premium|enhanced|siri/i.test(n)) sc += 45;
  if (/google/i.test(n)) sc += 20;
  if (/samantha|ava\b|allison|aria|jenny|guy|zoe|nicky|evan|nathan|joelle|aaron/i.test(n)) sc += 10;
  if (/compact|espeak|eloquence|novelty|fred|albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|junior|kathy|organ|ralph|trinoids|whisper|zarvox/i.test(n)) sc -= 80;
  if (v.localService) sc += 3;
  return sc;
}
function pickVoice() {
  const l = enVoices();
  const chosen = l.find(v => v.voiceURI === voiceCfg.name);
  if (chosen) return chosen;
  if (!bestVoice || !l.includes(bestVoice)) bestVoice = l.slice().sort((a, b) => voiceScore(b) - voiceScore(a))[0] || null;
  return bestVoice;
}
if (HAS_TTS && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', refreshVoices);

// Everything is read by the app voice (own key, or the shared voice file); otherwise the phone voice.
function say(text) {
  if (!text) return;
  if (hasAppVoice(text)) { elevenSay(text, () => phoneSay(text)); return; }
  if (voiceWait(text)) { elevenSay(text, () => phoneSay(text), '', lateVoice(text)); return; }
  stopAudio();
  phoneSay(text);
}
function phoneSay(text) {
  if (!HAS_TTS || !text) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice();
    if (v) u.voice = v;
    u.lang = v ? v.lang : 'en-US';
    u.rate = voiceCfg.rate;
    speechSynthesis.speak(u);
  } catch (e) { }
}
/* ===================== App voice (ElevenLabs) for single words and Words mode ===================== */
// The key is typed by the user and stays on this device. It is never written in the code.
const ELEVEN_KEY = 'sentencequiz-eleven', ELEVEN_CACHE = 'tts-words';   // cache name must not start with "sq-" (sw.js deletes those)
const ELEVEN_API = 'https://api.elevenlabs.io/v1/';
function elevenCfg() { try { return JSON.parse(localStorage.getItem(ELEVEN_KEY)) || {}; } catch (e) { return {}; } }
const elevenOn = () => { const c = elevenCfg(); return !!(c.key && c.voice); };
/* Shared voice: voice-words.json (made with the owner's key) lets anyone hear the Words list in the same voice, with no key. */
let sharedVoice = null, sharedOwner = '';   // the published clips, and the voice id they were made with
const voiceKey = t => String(t).toLowerCase().replace(/\.+$/, '').trim();
const phraseText = t => String(t || '').trim().replace(/\s*\/\s*/g, '. ');
/* Big voice files are split so each stays under GitHub's browser upload limit (25 MB): name.json, name-2.json, …
   The first part says how many parts there are. Audio is stored as is, so quality does not change. */
const VOICE_PART_MAX = 18e6;
async function readVoice(name, opts, strict) {
  const r = await fetch(name, opts);
  if (!r.ok) return null;
  const d = await r.json();
  for (let i = 2; i <= (d.parts || 1); i++) {
    const part = name.replace('.json', '-' + i + '.json'), p = await fetch(part, opts);
    if (p.ok) Object.assign(d.clips, (await p.json()).clips);
    else if (strict) throw new Error(part + ' is missing. Upload it first');
  }
  return d;
}
function voiceFiles(name, head, clips) {
  const parts = [{}];
  let size = 0;
  for (const [k, v] of Object.entries(clips)) {
    const n = new Blob([k]).size + v.length + 8;
    if (size && size + n > VOICE_PART_MAX) { parts.push({}); size = 0; }
    parts[parts.length - 1][k] = v; size += n;
  }
  return parts.map((c, i) => new File([JSON.stringify(i ? { clips: c } : { ...head, parts: parts.length, clips: c })],
    i ? name.replace('.json', '-' + (i + 1) + '.json') : name, { type: 'application/json' }));
}
let voiceLoading = null;   // not null only while the published voice files are on their way
function loadSharedVoice() {
  if (voiceLoading) return voiceLoading;
  const jobs = ['voice-words.json', 'voice-tap.json'].map(f =>   // words and sentences + single words
    readVoice(f).then(d => { if (d && d.clips) { sharedVoice = { ...sharedVoice, ...d.clips }; sharedOwner = d.voice || sharedOwner; } }).catch(() => { }));
  voiceLoading = Promise.all(jobs).then(() => { voiceLoading = null; });
  return voiceLoading;
}
// A tap in the first seconds waits (4 s at most) for the app voice instead of using the phone voice.
const voiceWait = t => !elevenOn() && !!voiceLoading && !hasAppVoice(t);
const lateVoice = t => () => Promise.race([voiceLoading, new Promise(ok => setTimeout(ok, 4000))])
  .then(() => sharedBlob(t) || Promise.reject(new Error('no clip')));
// If the first download failed (weak internet), try again when the connection returns.
addEventListener('online', () => { if (!sharedVoice) loadSharedVoice(); });
const hasAppVoice = t => elevenOn() || !!(sharedVoice && sharedVoice[voiceKey(t)]);
function b64Blob(clip) {
  if (!clip) return null;
  const bin = atob(clip), bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: 'audio/mpeg' });
}
const blob64 = blob => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(String(f.result).split(',')[1]); f.onerror = no; f.readAsDataURL(blob); });
const sharedBlob = text => b64Blob(sharedVoice && sharedVoice[voiceKey(text)]);
// A clip already saved on this device for this voice (never costs credit).
async function localBlob(voice, text) {
  try { const hit = await (await caches.open(ELEVEN_CACHE)).match('https://tts.local/' + voice + '/' + encodeURIComponent(text)); return hit ? await hit.blob() : null; } catch (e) { return null; }
}
// Order: saved on this device (includes Fix voice), then the published file, then ElevenLabs.
// A user who chose a different voice from the published one hears their own voice.
async function voiceBlob(text) {
  const c = elevenCfg(), shared = sharedBlob(text);
  if (!elevenOn()) return shared;
  const local = await localBlob(c.voice, text);
  if (local) return local;
  if (shared && (!sharedOwner || sharedOwner === c.voice)) return shared;
  try { return await elevenBlob(text); } catch (e) { if (shared) return shared; throw e; }
}
// Builds voice-words.json (Words list + sentences) and voice-dialog.json (every dialogue line, in its character's voice).
// Published clips are reused, so only new or changed items cost credit. If ElevenLabs stops (no credit, offline),
// both files are still returned with everything done so far.
async function makeVoiceFile(progress, alive) {
  const mine = elevenCfg().voice;
  const readJson = async f => (await readVoice(f, { cache: 'no-store' }, true)) || {};   // a missing part stops here, so nothing is paid twice
  const oldW = await readJson('voice-words.json'), oldD = await readJson('voice-dialog.json'), oldT = await readJson('voice-tap.json');
  const spoken = LIBRARY.flatMap(e => e.sentences.map(s => s.t));
  const texts = [...new Set(Object.values(WORDS).map(w => phraseText(w[0])).concat(spoken))];
  const { cast, lines, words } = await window.dialogVoiceJobs(oldD.cast || {});
  const sameVoice = !oldW.voice || oldW.voice === mine;
  const jobs = texts.map(t => ({ out: 'w', key: voiceKey(t), text: t, voice: mine, old: sameVoice ? (oldW.clips || {})[voiceKey(t)] : null }))
    .concat(lines.map(l => ({ out: 'd', key: l.who + '|' + voiceKey(l.text), text: l.text, voice: cast[l.who], old: (oldD.cast || {})[l.who] === cast[l.who] ? (oldD.clips || {})[l.who + '|' + voiceKey(l.text)] : null })));
  // single words of the dialogues: only the ones not already in the Words list file
  const have = new Set(jobs.filter(j => j.out === 'w').map(j => j.key)), sameTap = !oldT.voice || oldT.voice === mine;
  const single = new Set(words);   // dialogue words, then every word that can be tapped in a sentence
  spoken.forEach(s => s.split(/[\s\u2014]+/).forEach(w => {
    const clean = w.toLowerCase().replace(/^[^a-z0-9\u00e0-\u00ff']+|[^a-z0-9\u00e0-\u00ff']+$/g, '');
    if (clean) single.add(WORD_SPOKEN_ALIAS[clean] || clean);
  }));
  [...single].filter(t => !have.has(voiceKey(t))).forEach(t => jobs.push({ out: 't', key: voiceKey(t), text: t, voice: mine, old: sameTap ? (oldT.clips || {})[voiceKey(t)] : null }));
  const clips = { w: {}, d: {}, t: {} };
  let stopped = '';
  for (let i = 0; i < jobs.length; i++) {
    const j = jobs[i];
    if (!alive()) return null;
    progress(i + 1, jobs.length);
    const local = await localBlob(j.voice, j.text);   // a newer clip on this device (e.g. after Fix voice) wins
    if (local) clips[j.out][j.key] = await blob64(local);
    else if (j.old) clips[j.out][j.key] = j.old;
    else if (!stopped) {
      try { clips[j.out][j.key] = await blob64(await elevenBlob(j.text, false, j.voice)); }
      catch (e) { stopped = e.message; }
    }
  }
  return {
    files: [...voiceFiles('voice-words.json', { by: 'ElevenLabs', voice: mine }, clips.w),
      ...voiceFiles('voice-dialog.json', { by: 'ElevenLabs', cast }, clips.d),
      ...voiceFiles('voice-tap.json', { by: 'ElevenLabs', voice: mine }, clips.t)],
    done: Object.keys(clips.w).length + Object.keys(clips.d).length + Object.keys(clips.t).length, total: jobs.length, stopped
  };
}
// Phones and tablets: the share sheet. Computers: a normal download.
function downloadFile(file) {
  const a = document.createElement('a'), url = URL.createObjectURL(file);
  a.href = url;
  a.download = file.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
function saveVoiceFile(file, note) {
  const done = () => note('Downloaded. Look for ' + file.name + ' in your Downloads folder.');
  if (coarse() && navigator.canShare && navigator.canShare({ files: [file] })) {
    navigator.share({ files: [file] }).catch(e => { if (!e || e.name !== 'AbortError') { downloadFile(file); done(); } });
    return;
  }
  downloadFile(file);
  done();
}
// How tricky items are read aloud (only the request changes, the text on screen does not).
const SAY_AS = [[/\b0?7:30\b/g, 'seven thirty'], [/\b0?7:45\b/g, 'seven forty five'], [/\b405\b/g, 'four oh five'], [/\b911\b/g, 'nine one one'], [/\bDMV\b/g, 'D M V'], [/\bGPS\b/g, 'G P S'], [/\bUK\b/g, 'U K'], [/drive-thru/gi, 'drive through']];
const spokenText = t => SAY_AS.reduce((a, [r, w]) => a.replace(r, w), String(t));
let lastVoice = '';
let lastVid = '';
/* fetch that never hangs: gives up after ms. */
async function timedFetch(url, opts, ms) {
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), ms);
  try {
    const r = await fetch(url, { ...opts, signal: stop.signal });
    const body = await r.blob();   // the timer also covers a stalled download
    return new Response(body, { status: r.status, headers: r.headers });
  } finally { clearTimeout(timer); }
}
const elevenPending = new Map();   // double taps share one request, so credit is paid once
function elevenBlob(text, redo, vid) {
  const k = [vid || elevenCfg().voice, !!redo, text].join('|');
  if (!elevenPending.has(k)) elevenPending.set(k, elevenFetch(text, redo, vid).finally(() => elevenPending.delete(k)));
  return elevenPending.get(k);
}
async function elevenFetch(text, redo, vid) {
  const c = { ...elevenCfg() }; if (vid) c.voice = vid;
  const id = 'https://tts.local/' + c.voice + '/' + encodeURIComponent(text);
  let store = null;
  try { store = await caches.open(ELEVEN_CACHE); const hit = redo ? null : await store.match(id); if (hit) return await hit.blob(); } catch (e) { }
  const send = () => timedFetch(ELEVEN_API + 'text-to-speech/' + encodeURIComponent(c.voice) + '?output_format=mp3_44100_64', {   // smaller files
    method: 'POST', headers: { 'xi-api-key': c.key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: spokenText(text), model_id: redo ? 'eleven_multilingual_v2' : 'eleven_flash_v2_5', voice_settings: { stability: 0.7, similarity_boost: 0.8 } })
  }, 15000);
  let r = await send();
  if (r.status === 429 || r.status >= 500) { await new Promise(ok => setTimeout(ok, 900)); r = await send(); }   // busy: try once more
  if (!r.ok) throw new Error('ElevenLabs error ' + r.status);
  const blob = await r.blob();
  if (blob.size < 800) throw new Error('ElevenLabs sent an empty clip');
  try { if (store) await store.put(id, new Response(blob, { headers: { 'Content-Type': 'audio/mpeg' } })); } catch (e) { }
  return blob;
}
let elevenUrl = null;
function elevenSay(text, fallback, vid, get) {
  stopAudio();
  const tok = audioTok;
  if (elevenCfg().key && (vid || elevenOn())) { lastVoice = text; lastVid = vid || ''; }
  return (get ? get() : vid ? elevenBlob(text, false, vid) : voiceBlob(text)).then(blob => {
    if (tok !== audioTok) return;
    const a = getAu();
    if (elevenUrl) URL.revokeObjectURL(elevenUrl);
    elevenUrl = URL.createObjectURL(blob);
    a.muted = false;
    a.dataset.src = 'tts';
    a.src = elevenUrl;
    a.defaultPlaybackRate = a.playbackRate = voiceCfg.rate;   // loading a new file resets the rate to the default one
    return a.play();
  }).catch(err => { if (tok === audioTok) fallback(err); });
}
let guideLang = 'en';
(function () {   // "Fix voice": shows next to the Listen button you tapped, then hides
  const SHOW_MS = 3000, LISTEN = '[data-say],[data-lp],[data-ws],[data-wlisten],#pl';
  const b = document.createElement('button');
  b.id = 'fixv'; b.type = 'button'; b.className = 'sec ico'; b.textContent = '🔄 Fix voice';
  let timer = 0;
  const hideLater = () => { clearTimeout(timer); timer = setTimeout(() => b.remove(), SHOW_MS); };
  document.addEventListener('click', e => {
    const src = e.target.closest(LISTEN);
    if (!src || b.disabled) return;
    b.remove(); lastVoice = '';
    setTimeout(() => { if (lastVoice && src.isConnected) { b.textContent = '🔄 Fix voice'; src.after(b); hideLater(); } }, 0);
  }, true);
  b.onclick = async () => {
    clearTimeout(timer); b.disabled = true; b.textContent = 'Making…';
    const text = lastVoice, vid = lastVid;
    try { await elevenBlob(text, true, vid); elevenSay(text, () => { }, vid); b.textContent = '✓ Fixed'; }
    catch (err) { b.textContent = /error (401|429)/.test(err.message) ? 'No credit or key (' + err.message.slice(-3) + ')' : 'Failed, tap again'; }
    b.disabled = false; hideLater();
  };
})();
const VOICE_GUIDE = {
  en: "<ol style=\"line-height:1.8;padding-left:22px\"><li>Open <b>elevenlabs.io</b> in your browser and create a free account.</li><li>Open the menu, tap <b>Developers</b>, then <b>API Keys</b>.</li><li>Tap <b>Create API Key</b> and give it any name, for example “English Quiz”.</li><li>Keep <b>Restrict Key</b> on.</li><li>Find <b>Text to Speech</b> and choose <b>Access</b>.</li><li>Find <b>Voices</b> and choose <b>Read</b>.</li><li>Leave everything else on <b>No Access</b>.</li><li>Tap <b>Create Key</b> and copy the key right away. It is shown only once.</li><li>Come back to this screen, paste the key in the box and tap <b>Load voices</b>.</li><li>Choose a voice, then tap <b>Test</b>.</li></ol><p><b>Good to know</b></p><ul style=\"line-height:1.8;padding-left:22px\"><li>Your key is like a password. Do not send it to anyone.</li><li>Each person uses their own account and their own free credits.</li><li>A word needs internet the first time. After that it is saved on your phone.</li><li>If something goes wrong, the app uses the phone voice.</li><li>“No Permissions Selected” means you skipped steps 5 and 6. Tap Cancel and set them.</li><li>Error 401: check that you copied the whole key and set steps 5 and 6.</li><li>If one voice does not work on the free plan, try another one.</li></ul>",
  ar: "<ol><li>افتح <b>elevenlabs.io</b> من المتصفح واعمل حساب مجاني.</li><li>من القايمة افتح <b>Developers</b> ثم <b>API Keys</b>.</li><li>دوس <b>Create API Key</b> واكتب أي اسم، مثلا <b>English Quiz</b>.</li><li>سيب <b>Restrict Key</b> شغال.</li><li>في <b>Text to Speech</b> اختار <b>Access</b>.</li><li>في <b>Voices</b> اختار <b>Read</b>.</li><li>سيب الباقي كله على <b>No Access</b>.</li><li>دوس <b>Create Key</b> وانسخ المفتاح فورا، لأنه بيظهر مرة واحدة بس.</li><li>ارجع للشاشة دي، الصق المفتاح ودوس <b>Load voices</b>.</li><li>اختار الصوت ودوس <b>Test</b>.</li></ol><p><b>خد بالك</b></p><ul><li>المفتاح زي كلمة السر، ما تبعتوش لأي حد.</li><li>كل شخص بيستخدم حسابه ورصيده.</li><li>كل كلمة محتاجة نت أول مرة بس، وبعدها بتتحفظ على الموبايل.</li><li>لو حصل أي خطأ، التطبيق بيرجع لصوت الموبايل.</li><li>لو ظهرت <b>No Permissions Selected</b> دوس Cancel وظبط الخطوتين 5 و 6.</li><li>لو ظهر <b>error 401</b> اتأكد إنك نسخت المفتاح كله وظبطت الخطوتين 5 و 6.</li><li>لو صوت معين ما اشتغلش في الخطة المجانية، جرب غيره.</li></ul>"
};
function renderVoiceGuide(open) {
  const box = document.getElementById('eguide'), ar = guideLang === 'ar';
  box.innerHTML = `<details style="margin:0 0 14px"${open ? ' open' : ''}><summary style="cursor:pointer;font-weight:700">How to use this (step by step)</summary><div class="actions"><button class="sec ico" type="button" id="elang">${ar ? 'English' : 'العربية'}</button></div><div class="vguide${ar ? ' ar' : ''}" dir="${ar ? 'rtl' : 'ltr'}" lang="${guideLang}">${VOICE_GUIDE[guideLang]}</div></details>`;
  document.getElementById('elang').onclick = () => { guideLang = ar ? 'en' : 'ar'; renderVoiceGuide(true); };
}
function showVoiceSetup() {
  stopAudio();
  scrollTopApp();
  const c = elevenCfg();
  app.innerHTML = `<div class="card"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><h2 style="margin:0">App voice</h2><button class="sec" id="eback" type="button">Back</button></div><p class="muted" style="margin:8px 0 12px">Words and sentences are spoken with your ElevenLabs voice. The key stays on this device only.</p><div id="eguide"></div><input id="ekey" class="field" type="password" placeholder="API key" autocomplete="off" value="${esc(c.key || '')}"><div class="actions"><button class="main" id="eload" type="button">Load voices</button></div><select id="evoice" class="field" style="display:none"></select><div class="actions"><button class="sec" id="etest" type="button">Test</button><button class="sec" id="eoff" type="button">Turn off</button></div><p class="muted" id="emsg" role="status">${c.voice ? 'On: ' + esc(c.name || '') : 'Off'}</p><h2 style="margin:18px 0 6px">Share my voice</h2><p class="muted" style="margin:0 0 10px">Makes the voice files (big ones are split into numbered parts): the words and sentences, the dialogues with each character’s voice, and the single words of the sentences and dialogues. Upload every one next to app.js so every device hears the same voices, with no key. Voice by ElevenLabs (elevenlabs.io).</p><div class="actions"><button class="main" id="emake" type="button">Make voice file</button></div><div class="actions" id="esaves" style="flex-wrap:wrap"></div><p class="muted" id="emsg2" role="status"></p></div>`;
  const $ = id => document.getElementById(id), msg = t => { $('emsg').textContent = t; };
  const save = () => {
    const o = $('evoice').selectedOptions[0];
    if (o) safeSetStorage(ELEVEN_KEY, JSON.stringify({ key: $('ekey').value.trim(), voice: o.value, name: o.textContent}));
  };
  $('eback').onclick = () => home();
  $('eload').onclick = () => {
    const key = $('ekey').value.trim();
    if (!key) return msg('Paste your API key first.');
    msg('Loading…');
    timedFetch(ELEVEN_API + 'voices', { headers: { 'xi-api-key': key } }, 15000)
      .then(r => { if (!r.ok) throw new Error('ElevenLabs error ' + r.status); return r.json(); })
      .then(d => {
        const sel = $('evoice');
        sel.innerHTML = d.voices.map(v => `<option value="${esc(v.voice_id)}">${esc(v.name)}</option>`).join('');
        if (d.voices.some(v => v.voice_id === c.voice)) sel.value = c.voice;
        sel.style.display = 'block';
        sel.onchange = () => { save(); msg('Saved. Tap Test to hear it.'); };
        save();
        msg('Choose a voice, then tap Test.');
      })
      .catch(e => msg('Could not load voices. ' + e.message));
  };
  $('etest').onclick = () => {
    if (!elevenOn()) return msg('Load voices first.');
    unlockAudio();
    msg('Loading…');
    let failed = false;
    elevenSay('Episode. Routine.', e => { failed = true; msg('Test failed. ' + e.message); }).then(() => { if (!failed) msg('Saved.'); });
  };
  renderVoiceGuide(false);
  $('emake').onclick = async () => {
    const out = $('emsg2'), btn = $('emake');
    if (!elevenOn()) { out.textContent = 'Load voices and choose one first.'; return; }
    btn.disabled = true;
    try {
      const made = await makeVoiceFile((i, n) => { out.textContent = 'Item ' + i + ' of ' + n; }, () => btn.isConnected);
      if (!made) return;
      out.textContent = made.stopped
        ? 'Stopped at ' + made.done + ' of ' + made.total + ' (' + made.stopped + '). Save and upload all the files, one at a time, then make again later to finish.'
        : 'Ready. Save ' + made.files.length + ' files and upload them one at a time.';
      $('esaves').replaceChildren(...made.files.map(file => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'sec'; b.textContent = 'Save ' + file.name;
        b.onclick = () => saveVoiceFile(file, t => { out.textContent = t; });
        return b;
      }));
    } catch (e) { out.textContent = 'Stopped. ' + e.message + '. Tap Make again to continue.'; }
    btn.disabled = false;
  };
  $('eoff').onclick = () => { try { localStorage.removeItem(ELEVEN_KEY); } catch (e) { } if (!sharedVoice) loadSharedVoice(); showVoiceSetup(); };
}

function sayWord(text) {
  if (!text) return;
  const clean = String(text).trim().toLowerCase().replace(/^[^a-z0-9\u00e0-\u00ff']+|[^a-z0-9\u00e0-\u00ff']+$/g, '');
  if (!clean) return;
  const spoken = WORD_SPOKEN_ALIAS[clean] || clean;
  if (hasAppVoice(spoken)) { elevenSay(spoken, () => phoneWord(clean, spoken)); return; }
  if (voiceWait(spoken)) { elevenSay(spoken, () => phoneWord(clean, spoken), '', lateVoice(spoken)); return; }
  stopAudio();
  phoneWord(clean, spoken);
}
function phoneWord(clean, spoken) {
  if (!HAS_TTS) return;
  clearTimeout(wordSayTimer);
  wordSayTimer = setTimeout(() => {
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(spoken);
      const v = pickVoice();
      if (v) u.voice = v;
      u.lang = v ? v.lang : 'en-US';
      const baseRate = voiceCfg.rate || 1;
      u.rate = clean.length <= 2
        ? Math.min(0.72, Math.max(0.55, baseRate * 0.65))
        : Math.min(0.85, Math.max(0.65, baseRate * 0.78));
      u.pitch = 0.96;
      speechSynthesis.speak(u);
    } catch (e) { }
  }, 60);
}

/* ===================== Word meanings ===================== */
function stdWord(w) {
  return String(w || '').toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, '');
}
function lookupBaseWordAr(word) {
  const raw = stdWord(word);
  if (!raw) return '';
  if (CONTRACTIONS[raw]) return CONTRACTIONS[raw];
  if (/'s$/.test(raw)) {
    const b = lookupBaseWordAr(raw.slice(0, -2));
    if (b && !b.startsWith('كلمة (')) return `${b} (ملكية)`;
  }
  const k = norm(raw);
  if (!k) return '';
  if (WORD_DICT[k]) return WORD_DICT[k];
  const mapped = WORD_STEMS[k];
  if (mapped && WORD_DICT[mapped]) return WORD_DICT[mapped];
  if (k.endsWith('ies') && k.length > 4) {
    const yForm = k.slice(0, -3) + 'y';
    if (WORD_DICT[yForm]) return WORD_DICT[yForm];
  }
  if (k.endsWith('es') && k.length > 4) {
    const baseEs = k.slice(0, -2);
    if (WORD_DICT[baseEs]) return WORD_DICT[baseEs];
  }
  if (k.endsWith('s') && k.length > 3) {
    const singular = k.slice(0, -1);
    if (WORD_DICT[singular]) return WORD_DICT[singular];
  }
  if (k.endsWith('ing') && k.length > 5) {
    const baseIng = k.slice(0, -3);
    if (WORD_DICT[baseIng]) return WORD_DICT[baseIng];
    if (WORD_DICT[baseIng + 'e']) return WORD_DICT[baseIng + 'e'];
  }
  if (k.endsWith('ed') && k.length > 4) {
    const baseEd = k.slice(0, -2);
    if (WORD_DICT[baseEd]) return WORD_DICT[baseEd];
    if (WORD_DICT[baseEd + 'e']) return WORD_DICT[baseEd + 'e'];
  }
  if (/^\d+$/.test(k)) return `رقم ${k}`;
  if (/[a-z]-[a-z]/i.test(raw)) {
    const parts = raw.split('-').filter(Boolean).map(lookupBaseWordAr);
    if (parts.length > 1 && parts.every(p => p && !p.startsWith('كلمة ('))) return parts.join(' + ');
  }
  return `كلمة (${word})`;
}
function lookupWordAr(word, sentenceNum) {
  const k = norm(word);
  const base = lookupBaseWordAr(word);
  const ctxMap = sentenceNum ? CONTEXT_WORD_DICT[sentenceNum] : null;
  const ctx = (ctxMap && (ctxMap[k] || (WORD_STEMS[k] && ctxMap[WORD_STEMS[k]]))) || '';
  if (!ctx || ctx === base) return base;
  return `${base} / ${ctx}`;
}

function renderClickableSentence(text) {
  return String(text || '').split(/(\s+)/).map(p => {
    if (!p.trim()) return p;
    return p.split(/(\u2014)/).map(seg => {
      if (!seg || seg === '\u2014') return esc(seg);
      const clean = seg.replace(/^[^\p{L}\p{N}'\u2019]+|[^\p{L}\p{N}'\u2019]+$/gu, '').replace(/\u2019/g, "'");
      if (!clean) return esc(seg);
      return `<span class="word-tok" data-word="${esc(clean)}">${esc(seg)}</span>`;
    }).join('');
  }).join('');
}

function bindWordPop(container, sentenceNum) {
  if (!container) return;
  const host = container.querySelector('.sentence') || container;
  host.style.position = 'relative';   // so the bubble is placed next to the tapped word
  let pop = host.querySelector(':scope > .word-pop');
  if (!pop) {
    pop = document.createElement('div');
    pop.className = 'word-pop';
    pop.dir = 'rtl';
    pop.lang = 'ar';
    pop.setAttribute('aria-hidden', 'true');
    pop.style.display = 'none';
    host.insertBefore(pop, host.firstChild);
  }
  container.querySelectorAll('.word-tok').forEach(el => {
    el.onclick = e => {
      e.stopPropagation();
      closeAllDropdowns();
      hideWordPops(pop);
      stopAudio();
      const raw = el.dataset.word || '';
      const rowNum = sentenceNum || Number(el.closest('[data-num]')?.dataset.num) || 0;
      const meaning = lookupWordAr(raw, rowNum);
      el.classList.add('is-active');

      pop.classList.remove('is-below');
      pop.style.width = 'fit-content';
      pop.style.left = '0px';
      pop.style.top = '0px';
      pop.style.display = 'inline-flex';
      pop.innerHTML = `<span class="word-pop-ar">${esc(meaning)}</span>`;

      const sRect = host.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      const pRect = pop.getBoundingClientRect();
      const maxW = Math.max(72, sRect.width - 8);
      const popW = Math.min(maxW, pRect.width || 72);
      const centerX = (eRect.left - sRect.left) + (eRect.width / 2);
      const leftPx = Math.max(4, Math.min(sRect.width - popW - 4, centerX - (popW / 2)));

      const aboveTop = (eRect.top - sRect.top) - (pRect.height || 24) - 6;
      const belowTop = (eRect.bottom - sRect.top) + 6;
      const placeBelow = aboveTop < 0;

      pop.classList.toggle('is-below', placeBelow);
      pop.style.maxWidth = maxW + 'px';
      pop.style.left = leftPx + 'px';
      pop.style.top = (placeBelow ? belowTop : aboveTop) + 'px';

      const arrowOffset = Math.max(8, Math.min(popW - 8, centerX - leftPx));
      pop.style.setProperty('--arrow-x', arrowOffset + 'px');

      sayWord(raw);
    };
  });
}

/* ===================== Audio ===================== */
let au = null, audioTok = 0, baseLabel = 'Full quiz', shownAt = 0;
const guardMs = () => (typeof window.__guardMs === 'number' ? window.__guardMs : 350);
const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
// Each sentence with its translation and the name of its set.
function withMeta(E) {
  return E.sentences.map((s, i) => ({ ...s, ar: (E.tr || [])[i] || '', f: E.name }));
}
function getAu() {
  if (!au) {
    au = new Audio();
    au.preload = 'auto';
    au.setAttribute('playsinline', '');
    try { au.preservesPitch = true; au.webkitPreservesPitch = true; } catch (e) { }
  }
  return au;
}
function unlockAudio() {
  try {
    if (au && !au.paused && au.dataset.src) return;
    const a = getAu();
    a.muted = true;
    a.dataset.src = '';
    a.src = SILENT;
    const p = a.play();
    if (p && p.then) {
      p.then(() => { if (a.dataset.src === '') a.pause(); a.muted = false; })
        .catch(() => { a.muted = false; });
    }
  } catch (e) { }
}
let audioUnlocked = false;
const unlockOnce = () => {
  if (audioUnlocked) return;
  audioUnlocked = true;
  unlockAudio();
  ['pointerdown', 'keydown'].forEach(e => document.removeEventListener(e, unlockOnce, true));
};
['pointerdown', 'keydown'].forEach(e => document.addEventListener(e, unlockOnce, true));

function stopAudio() {
  audioTok++;
  clearTimeout(wordSayTimer);
  if (au) {
    try { au.pause(); } catch (e) { }
  }
  if (HAS_TTS) { try { speechSynthesis.cancel(); } catch (e) { } }
}

function playItem(q) {
  stopAudio();
  say(q.full);
}

/* ===================== Storage, progress, session ===================== */
const SKEY = 'sentencequiz-progress', SESSION_KEY = 'sentencequiz-active-session', DAY = 864e5, STEPS = [1, 3, 7, 14, 30];
function safeSetStorage(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
function readProg() {
  let p = { due: {}, use: {}, rounds: 0, ok: 0, total: 0, dark: 'Violet' };
  try { const r = localStorage.getItem(SKEY); if (r) p = Object.assign(p, JSON.parse(r)); } catch (e) { }
  if (!p.due || typeof p.due !== 'object') p.due = {};
  return p;
}
let prog = readProg();
function saveProg() { safeSetStorage(SKEY, JSON.stringify(prog)); }
function loadCfg() {
  const c = prog.cfg || {};
  Object.keys(OPTS).forEach(k => { if (OPTS[k].includes(c[k])) cfg[k] = c[k]; });
  if (typeof prog.rate === 'number' && prog.rate >= 0.5 && prog.rate <= 1.5) voiceCfg.rate = prog.rate;
  if (typeof prog.voice === 'string') voiceCfg.name = prog.voice;
}
function saveCfg() { prog.cfg = { count: cfg.count, words: cfg.words, level: cfg.level, mode: cfg.mode }; saveProg(); }
loadCfg();

function clearSession() { try { localStorage.removeItem(SESSION_KEY); } catch (e) { } }
function saveSession() {
  if (!active || !quiz || !quiz.length || idx >= quiz.length) return;
  safeSetStorage(SESSION_KEY, JSON.stringify({
    libVersion: LIB_VERSION,
    savedAt: Date.now(), baseLabel, mode, cfgMode: cfg.mode, idx, answers, dictAnswers, sentences,
    quiz: quiz.map(q => ({ src: q.src, tokens: q.tokens, rem: Array.from(q.rem || []), full: q.full, num: q.num, bad: q.bad || [], dictOnly: !!q.dictOnly }))
  }));
}
function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    if (!p || p.libVersion !== LIB_VERSION || !Array.isArray(p.quiz) || !p.quiz.length) return null;
    if (!p.quiz.every(q => q && q.src && typeof q.full === 'string' && Array.isArray(q.tokens))) return null;
    return { ...p, quiz: p.quiz.map(q => ({ ...q, rem: new Set(q.rem || []) })) };
  } catch (e) { return null; }
}
function resumeSession(s) {
  sentences = s.sentences || [];
  baseLabel = s.baseLabel || 'Full quiz';
  mode = s.mode || baseLabel;
  quiz = s.quiz;
  idx = Math.min(Math.max(0, +s.idx || 0), quiz.length - 1);
  answers = Array.isArray(s.answers) ? s.answers : [];
  dictAnswers = Array.isArray(s.dictAnswers) ? s.dictAnswers : [];
  rounds = [];
  active = true;
  if (s.cfgMode && s.cfgMode !== 'Browse' && OPTS.mode.includes(s.cfgMode)) cfg.mode = s.cfgMode;
  if (quiz.some(q => q.dictOnly) || cfg.mode === 'Dictation') showDict();
  else show();
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') { saveSession(); stopAudio(); }
});
window.addEventListener('pagehide', () => { saveSession(); stopAudio(); });

/* ===================== Touch feel: press, ripple, haptics, "Firm" ===================== */
const HOLD_MS = 200, FIRM_SEL = 'button, .tile, label.chk';
document.documentElement.style.setProperty('--hold', HOLD_MS + 'ms');
const firmOn = () => prog.touch === 'firm';

document.addEventListener('pointerdown', e => {
  const t = e.target.closest && e.target.closest('button, .tile');
  if (!t || t.disabled || t.classList.contains('c-dd-opt')) return;
  const r = t.getBoundingClientRect();
  t.style.setProperty('--rx', (e.clientX - r.left) + 'px');
  t.style.setProperty('--ry', (e.clientY - r.top) + 'px');
  t.classList.add('is-pressed');
  if (e.pointerType !== 'mouse') buzz(7);
}, { passive: true, capture: true });
const unpressAll = () => document.querySelectorAll('.is-pressed').forEach(x => x.classList.remove('is-pressed'));
['pointerup', 'pointercancel'].forEach(ev => document.addEventListener(ev, unpressAll, { passive: true, capture: true }));
window.addEventListener('blur', unpressAll);

let press = null;
document.addEventListener('pointerdown', e => {
  const t = e.target.closest && e.target.closest(FIRM_SEL);
  press = t ? { el: t, t: performance.now(), x: e.clientX, y: e.clientY, type: e.pointerType } : null;
  if (t && press.type !== 'mouse' && firmOn()) t.classList.add('pressing');
}, true);
const unpress = () => document.querySelectorAll('.pressing').forEach(x => x.classList.remove('pressing'));
['pointerup', 'pointercancel'].forEach(ev => document.addEventListener(ev, unpress, true));
document.addEventListener('click', e => {
  if (!press || !firmOn()) return;
  const t = e.target.closest && e.target.closest(FIRM_SEL), pr = press;
  if (!t || t !== pr.el || pr.type === 'mouse') return;
  press = null;
  if (performance.now() - pr.t < HOLD_MS || Math.hypot((e.clientX || pr.x) - pr.x, (e.clientY || pr.y) - pr.y) > 14) {
    e.preventDefault();
    e.stopImmediatePropagation();
  }
}, true);

/* ===================== Theme ===================== */
const DARK_COLORS = {
  Violet: ['139,141,255', '176,125,255', '#0b0b1a'],
  Orange: ['255,122,0', '255,176,32', '#000'],
  Green: ['0,214,125', '0,240,170', '#00140a'],
  Blue: ['30,110,255', '0,190,255', '#fff'],
  Red: ['232,35,70', '255,110,80', '#fff'],
  Pink: ['255,45,146', '255,120,190', '#fff']
};
const THEME_BAR = { light: '#eef0fb', dark: '#000000' };
function applyDarkColor() {
  const c = DARK_COLORS[prog.dark] || DARK_COLORS.Violet;
  const r = document.documentElement.style;
  r.setProperty('--dk', c[0]);
  r.setProperty('--dk2', c[1]);
  r.setProperty('--on-dk', c[2]);
}
function effTheme() {
  return prog.theme || ((window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light');
}
function applyTheme() {
  const t = effTheme();
  document.documentElement.setAttribute('data-theme', t);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', THEME_BAR[t]);
  const b = document.getElementById('theme');
  if (b) {
    b.textContent = t === 'dark' ? '☀️' : '🌙';
    b.setAttribute('aria-pressed', String(t === 'dark'));
    b.onclick = () => { prog.theme = effTheme() === 'dark' ? 'light' : 'dark'; saveProg(); applyTheme(); };
  }
  const gb = document.getElementById('guideBtn');
  if (gb) gb.onclick = () => showGuide();
}
applyDarkColor();
applyTheme();
try {
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const onSys = () => { if (!prog.theme) applyTheme(); };
  if (mq.addEventListener) mq.addEventListener('change', onSys); else if (mq.addListener) mq.addListener(onSys);
} catch (e) { }

/* ===================== Spaced repetition ===================== */
// Rounds down, so 248 of 249 shows 99%, and 100% means no mistakes at all.
const percent = (ok, total) => total ? Math.floor(ok / total * 100) : 0;

function recordProgress(ok, total) {
  const now = Date.now();
  prog.rounds++;
  prog.ok += ok;
  prog.total += total;
  quiz.forEach(q => {
    const k = q.src.f + '#' + q.src.n, d = prog.due[k];
    if (q.bad && q.bad.length) prog.due[k] = { box: 0, next: now + DAY * STEPS[0] };
    else if (d && d.next <= now) {
      const b = d.box + 1;
      if (b >= STEPS.length) delete prog.due[k];
      else prog.due[k] = { box: b, next: now + DAY * STEPS[b] };
    }
  });
  saveProg();
}
function dueList() {
  const now = Date.now();
  return LIBRARY.flatMap(withMeta).filter(s => {
    const d = prog.due[s.f + '#' + s.n];
    return d && d.next <= now;
  });
}
function bindSay() {
  app.querySelectorAll('[data-say]').forEach(b => {
    b.onclick = () => playItem(quiz[+b.dataset.say]);
  });
}

/* ===================== Shared UI pieces ===================== */
function exitHtml() {
  return `<div class="row"><button class="sec ico exit-trigger" id="exit" type="button">${emoLabel(EMOJI_ICONS.exit, 'Exit')}</button></div><div id="exitbox" class="exitbox exit-sheet" role="dialog" aria-label="Leave this round?" style="display:none"><div class="exit-sheet-head"><span class="exit-badge" aria-hidden="true">⚡</span><div><div class="exit-title">Leave this round?</div><div class="exit-sub">Your current answers in this session won't be saved.</div></div></div><div class="row"><button id="exityes" class="exit-yes" type="button">Yes, exit</button><button class="sec exit-no" id="exitno" type="button">Stay</button></div></div>`;
}
function bindExit() {
  const exBtn = document.getElementById('exit'), box = document.getElementById('exitbox');
  if (!exBtn || !box) return;
  exBtn.onclick = () => {
    const open = box.style.display !== 'flex';
    box.style.display = open ? 'flex' : 'none';
    requestAnimationFrame(() => box.classList.toggle('is-open', open));
    if (open && box.scrollIntoView) box.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });
  };
  document.getElementById('exitno').onclick = () => { box.classList.remove('is-open'); box.style.display = 'none'; };
  document.getElementById('exityes').onclick = () => { stopAudio(); clearSession(); home(); };
}

// Voice list for Settings: [label, voiceURI]. The quality is read from the URI, because iOS can give two voices the same name.
function voiceChoices() {
  const seen = {};
  return [['Auto', '']].concat(enVoices().map(v => {
    const q = /(premium|enhanced|compact)/i.exec(v.voiceURI || '');
    let label = v.name + ' · ' + v.lang + (q && !v.name.toLowerCase().includes(q[1].toLowerCase()) ? ' · ' + q[1] : '');
    seen[label] = (seen[label] || 0) + 1;
    if (seen[label] > 1) label += ' (' + seen[label] + ')';
    return [label, v.voiceURI];
  }));
}

/* Sentences, Words removed, Level and Mode: shown when a file is tapped. Same controls, same saved choices. */
function practiceHtml() {
  const dd = (id, vals, cur) => `<div class="c-dd" id="${id}" data-value="${esc(String(cur))}"><button type="button" class="c-dd-btn" aria-haspopup="listbox" aria-expanded="false"><span class="c-dd-val">${esc(String(cur))}</span><span class="c-dd-arr">▾</span></button><div class="c-dd-menu" role="listbox">${vals.map(v => `<button type="button" role="option" aria-selected="${String(v) === String(cur)}" class="c-dd-opt${String(v) === String(cur) ? ' selected' : ''}" data-val="${esc(String(v))}">${esc(String(v))}</button>`).join('')}</div></div>`;
  return `<div class="setgrid"><div class="setitem"><span>Sentences</span>${dd('cnt', OPTS.count, cfg.count)}</div><div class="setitem"><span>Words removed</span>${dd('wds', OPTS.words, cfg.words)}</div><div class="setitem"><span>Level</span>${dd('lvl', OPTS.level, cfg.level)}</div><div class="setitem"><span>Mode</span>${dd('mde', OPTS.mode, cfg.mode)}</div></div>`;
}
function openPicker(title, start) {
  const box = document.createElement('div');
  box.className = 'picker';
  box.innerHTML = `<div class="picker-box card" role="dialog" aria-modal="true"><div class="picker-head"><b>${esc(title)}</b><button type="button" class="sec" data-x aria-label="Close">✕</button></div>${practiceHtml()}<button type="button" class="picker-go" data-go>▶ Start</button></div>`;
  app.appendChild(box);
  bindSettings();
  box.onclick = e => { if (e.target === box || e.target.closest('[data-x]')) box.remove(); };
  box.querySelector('[data-go]').onclick = () => { box.remove(); start(); };
}
function settingsHtml() {
  const voices = voiceChoices(), voiceNow = (voices.find(x => x[1] === voiceCfg.name) || voices[0])[0];
  const dd = (id, vals, cur) => {
    const opts = vals.map(v => `<button type="button" role="option" aria-selected="${String(v) === String(cur)}" class="c-dd-opt${String(v) === String(cur) ? ' selected' : ''}" data-val="${esc(String(v))}">${esc(String(v))}</button>`).join('');
    return `<div class="c-dd" id="${id}" data-value="${esc(String(cur))}"><button type="button" class="c-dd-btn" aria-haspopup="listbox" aria-expanded="false"><span class="c-dd-val">${esc(String(cur))}</span><span class="c-dd-arr">▾</span></button><div class="c-dd-menu" role="listbox">${opts}</div></div>`;
  };
  return `<div class="setgrid"><div class="setitem"><span>Touch</span>${dd('tch', ['Normal', 'Firm'], prog.touch === 'firm' ? 'Firm' : 'Normal')}</div><div class="setitem"><span>Dark color</span>${dd('dkc', Object.keys(DARK_COLORS), prog.dark || 'Violet')}</div>${elevenOn() ? '' : `<div class="setitem"><span>Voice</span>${dd('vce', voices.map(x => x[0]), voiceNow)}</div>`}</div><div class="actions"><button class="sec ico" id="elv" type="button">App voice (ElevenLabs)</button></div>`;
}
function bindSettings() {
  const setDdDisabled = (id, disabled) => {
    const dd = document.getElementById(id);
    if (!dd) return;
    const btn = dd.querySelector('.c-dd-btn');
    if (btn) btn.disabled = !!disabled;
    if (disabled) closeDd(dd);
  };
  const sync = () => {
    const m = cfg.mode;
    setDdDisabled('cnt', m === 'Words' || m === 'Browse' || m === 'Original');
    setDdDisabled('wds', m !== 'Fill blanks');
    setDdDisabled('lvl', m !== 'Fill blanks');
  };
  const handlers = {
    cnt: v => { cfg.count = +v; saveCfg(); },
    wds: v => { cfg.words = +v; saveCfg(); },
    lvl: v => { cfg.level = v; saveCfg(); },
    mde: v => { cfg.mode = v; saveCfg(); sync(); },
    tch: v => { prog.touch = v === 'Firm' ? 'firm' : 'normal'; saveProg(); },
    vce: v => { voiceCfg.name = (voiceChoices().find(x => x[0] === v) || ['', ''])[1]; prog.voice = voiceCfg.name; saveProg(); say('This is the voice you selected.'); },
    dkc: v => { prog.dark = v; saveProg(); applyDarkColor(); }
  };
  app.querySelectorAll('.c-dd').forEach(dd => {
    const btn = dd.querySelector('.c-dd-btn'), valEl = dd.querySelector('.c-dd-val'), menu = dd.querySelector('.c-dd-menu');
    btn.onclick = e => {
      e.stopPropagation();
      if (btn.disabled) return;
      const open = !dd.classList.contains('open');
      closeAllDropdowns();
      dd.classList.remove('up');
      if (open) {
        const r = dd.getBoundingClientRect();
        const h = Math.min(220, menu.scrollHeight + 12);
        if (window.innerHeight - r.bottom < h + 16 && r.top > h + 16) dd.classList.add('up');   // open upwards near the screen bottom
      }
      dd.classList.toggle('open', open);
      const card = dd.closest('.card');
      if (card) card.classList.toggle('has-dd-open', open);
      btn.setAttribute('aria-expanded', String(open));
    };
    dd.querySelectorAll('.c-dd-opt').forEach(opt => {
      opt.onclick = e => {
        e.stopPropagation();
        const chosen = opt.dataset.val;
        dd.dataset.value = chosen;
        valEl.textContent = chosen;
        dd.querySelectorAll('.c-dd-opt').forEach(o => {
          const on = o === opt;
          o.classList.toggle('selected', on);
          o.setAttribute('aria-selected', String(on));
        });
        closeAllDropdowns();
        if (handlers[dd.id]) handlers[dd.id](chosen);
      };
    });
  });
  document.getElementById('elv').onclick = () => showVoiceSetup();
  sync();
}

function showPdf(n) {
  stopAudio();
  scrollTopApp();
  const back = '<button class="sec" type="button" data-pback>Back</button>';
  app.innerHTML = `<div class="card"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><h2 style="margin:0">Original PDF ${esc(n)}</h2>${back}</div><div class="muted" style="margin:6px 0 10px">${esc(pdfTitle(n))}</div><div id="pbar" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 10px"><button class="sec" id="zout" type="button" aria-label="Zoom out">\u2212</button><span id="zlab" class="muted" style="min-width:52px;text-align:center">100%</span><button class="sec" id="zin" type="button" aria-label="Zoom in">+</button><button class="sec" id="zfit" type="button">Fit</button><button class="sec" id="zsmall" type="button">Small</button><button class="sec" id="pshare" type="button">Share / Print</button></div><div id="pscroll" style="overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y;height:70vh;border-radius:12px;background:#fff"><div id="ppages" style="width:100%;margin:0 auto"></div></div><div id="pmsg" class="muted" style="margin-top:8px"></div><div class="muted" style="margin-top:6px;font-size:12px">Zoom with + / \u2212 or pinch with two fingers. Share / Print opens your phone\u2019s share sheet (Print, Save to Files, AirDrop\u2026) and keeps you inside the app.</div><div style="margin-top:12px;text-align:center">${back}</div></div>`;
  app.querySelectorAll('[data-pback]').forEach(b => { b.onclick = () => home(); });
  const sc = document.getElementById('pscroll'), box = document.getElementById('ppages'), lab = document.getElementById('zlab');
  let zoom = 1;
  const setZoom = z => {
    z = Math.max(0.4, Math.min(4, z));
    const cx = sc.scrollWidth ? (sc.scrollLeft + sc.clientWidth / 2) / sc.scrollWidth : 0.5;
    const cy = sc.scrollHeight ? (sc.scrollTop + sc.clientHeight / 2) / sc.scrollHeight : 0;
    zoom = z;
    box.style.width = (zoom * 100) + '%';
    lab.textContent = Math.round(zoom * 100) + '%';
    sc.scrollLeft = cx * sc.scrollWidth - sc.clientWidth / 2;
    sc.scrollTop = cy * sc.scrollHeight - sc.clientHeight / 2;
  };
  document.getElementById('zin').onclick = () => setZoom(zoom + 0.25);
  document.getElementById('zout').onclick = () => setZoom(zoom - 0.25);
  document.getElementById('zfit').onclick = () => setZoom(1);
  document.getElementById('zsmall').onclick = () => setZoom(0.6);
  let pz = null;
  const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  sc.addEventListener('touchstart', e => { if (e.touches.length === 2) pz = { d: dist(e.touches), z: zoom }; }, { passive: true });
  sc.addEventListener('touchmove', e => { if (pz && e.touches.length === 2) { e.preventDefault(); setZoom(pz.z * dist(e.touches) / pz.d); } }, { passive: false });
  sc.addEventListener('touchend', e => { if (e.touches.length < 2) pz = null; });
  // Pages are images pdf/NN-1.png, pdf/NN-2.png ... (made from the PDF). If page 1 is missing, show the PDF file itself.
  let page = 1;
  const useFile = () => {
    ['zout', 'zin', 'zfit', 'zsmall'].forEach(id => { const b = document.getElementById(id); b.disabled = true; b.style.opacity = '.45'; });
    sc.innerHTML = `<iframe title="Original PDF ${esc(n)}" src="${pdfUrl(n)}" style="display:block;width:100%;height:100%;border:0"></iframe>`;
    document.getElementById('pmsg').textContent = 'Page images are not in the app folder yet (pdf/' + n + '-1.png), so the PDF file is shown directly. Zoom may be limited.';
    if (typeof fetch !== 'function') return;
    fetch(pdfUrl(n), { headers: { Range: 'bytes=0-0' }, cache: 'no-store' }).then(r => {
      if (r.status !== 404) return;
      sc.style.display = 'none';
      document.getElementById('pshare').style.display = 'none';
      document.getElementById('pmsg').textContent = 'This PDF is not in the app folder yet (add ' + pdfUrl(n) + ' on GitHub).';
    }).catch(() => { });
  };
  const addPage = () => {
    const im = new Image();
    im.alt = 'Page ' + page;
    im.style.cssText = 'display:block;width:100%;margin:0 0 6px';
    im.onload = () => { box.appendChild(im); page++; addPage(); };
    im.onerror = () => { if (page === 1) useFile(); };
    im.src = 'pdf/' + n + '-' + page + '.png';
  };
  addPage();
  // Share / Print: the phone's share sheet (has Print, Save to Files...) with the PDF file; stays inside the app.
  if (!document.getElementById('pdfprintcss')) {
    const st = document.createElement('style');
    st.id = 'pdfprintcss';
    st.textContent = '@media print{body *{visibility:hidden!important}#ppages,#ppages *{visibility:visible!important}#ppages{position:absolute!important;left:0;top:0;width:100%!important}#pscroll{height:auto!important;overflow:visible!important}}';
    document.head.appendChild(st);
  }
  let shareFile = null;
  if (typeof fetch === 'function' && typeof File === 'function') {
    fetch(pdfUrl(n)).then(r => (r.ok ? r.blob() : null)).then(bl => { if (bl) shareFile = new File([bl], n + '.pdf', { type: 'application/pdf' }); }).catch(() => { });
  }
  document.getElementById('pshare').onclick = () => {
    const msg = document.getElementById('pmsg');
    msg.textContent = '';
    if (coarse() && shareFile && navigator.canShare && navigator.canShare({ files: [shareFile] })) {
      navigator.share({ files: [shareFile], title: 'Original PDF ' + n }).catch(e => { if (!e || e.name !== 'AbortError') msg.textContent = 'Could not open the share sheet. Please try again.'; });
    } else if (page > 1) {
      window.print();   // no share sheet here: print the page images
    } else {
      msg.textContent = 'Share / Print is not available for this PDF right now.';
    }
  };
}
function showPdfChooser(nums) {
  stopAudio();
  scrollTopApp();
  app.innerHTML = `<div class="card"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><h2 style="margin:0">Original PDFs</h2><button class="sec" id="cback" type="button">Back</button></div><p class="muted" style="margin:8px 0 12px">Mode is set to Original. Pick a PDF to open:</p>${nums.map(n => `<button class="item" type="button" data-pn="${esc(n)}"><span class="fnum" aria-hidden="true">${esc(n)}</span><span class="ftxt"><span class="t">${esc(pdfTitle(n))}</span></span></button>`).join('')}</div>`;
  document.getElementById('cback').onclick = () => home();
  app.querySelectorAll('[data-pn]').forEach(b => { b.onclick = () => showPdf(b.dataset.pn); });
}

const GUIDE_MORE = [["Dialogue: how to study one scene", "الحوار: إزاي تذاكر مشهد", "1. Press Play scene and just listen. 2. Tap each line, read the Arabic and check new words. 3. Listen again, then try Fill blanks. 4. Try Write. 5. Turn on Be Sam and answer aloud.", "1. دوس Play scene واسمع بس. 2. دوس على كل جملة واقرا الترجمة وشوف الكلمات الجديدة. 3. اسمع تاني وحل Fill blanks. 4. جرب Write. 5. شغل Be Sam ورد بصوتك."], ["Dialogue: voices and credits", "الحوار: الأصوات والرصيد", "With your ElevenLabs key the app tries to give each character a different voice. If the list does not load, paste a Voice ID on the card. Without a key, phone voices are used. New clips use credits, so start with one scene.", "مع مفتاح ElevenLabs التطبيق بيحاول يدي كل شخصية صوت مختلف. لو القايمة ما اتحملتش الصق Voice ID في الكارت. من غير مفتاح بيستخدم أصوات الموبايل. المقاطع الجديدة بتستهلك رصيد، فابدأ بمشهد واحد."], ["Dialogue: what is not saved", "الحوار: إيه اللي ما بيتحفظش", "Your voice is never recorded. Stars and typed text are cleared when the app reloads. Chosen voices and speed are saved on this device.", "صوتك ما بيتسجلش. النجوم واللي كتبته بيتمسحوا لما التطبيق يتحمل من جديد. الأصوات المختارة والسرعة بيتحفظوا على الجهاز."], ["Start in 3 steps", "ابدأ في 3 خطوات", "Open Settings, choose Mode and Level, then tap a PDF.", "افتح Settings، اختار الوضع والمستوى، وبعدين دوس على ملف."], ["A library that keeps growing", "مكتبة بتكبر على طول", "New PDFs can be added at any time. Each gets the next number (01, 02, 03 and onwards) and sentence numbers continue. Review, Search, Words and Due today include them automatically.", "تقدر تضيف ملفات جديدة في أي وقت. كل ملف بياخد الرقم اللي بعده (01 و02 و03 وهكذا)، وترقيم الجمل بيكمل، و Review والبحث و Words و Due today بيشملوه لوحدهم."], ["Levels", "المستويات", "Beginner removes short everyday words. Intermediate removes medium words. Advanced removes long, less common words. Choose 2, 3 or 4 blanks. Each round picks again.", "Beginner بيشيل كلمات قصيرة وسهلة. Intermediate كلمات متوسطة. Advanced كلمات طويلة وأقل شيوعًا. اختار 2 أو 3 أو 4 فراغات، وكل جولة بيختار من جديد."], ["Fill blanks", "املأ الفراغات", "Type the missing words and tap Check. Enter jumps to the next blank. Hint shows the first letter. Translate shows the Arabic. Capitals and punctuation are not mistakes.", "اكتب الكلمات الناقصة ودوس Check. زرار Enter بينقلك للفراغ اللي بعده. Hint بيوريك أول حرف، و Translate الترجمة. الحروف الكبيرة والترقيم مش غلط."], ["Dictation", "الإملاء", "Listen as many times as you like, then type the whole sentence. Missing and extra words are listed.", "اسمع أي عدد مرات واكتب الجملة كلها، وهتظهر لك الكلمات الناقصة والزيادة."], ["Mistakes and review", "الأخطاء والمراجعة", "Retry mistakes tests your wrong words plus new ones. A sentence you got wrong comes back in Due today after 1 day, then 3, 7, 14 and 30 days.", "Retry mistakes بيختبرك في الغلط ومعاه كلمات جديدة. الجملة اللي غلطت فيها بترجع في Due today بعد يوم، ثم 3 و7 و14 و30 يوم."], ["Voice and Fix voice", "الصوت وتصليحه", "With App voice on, a Fix voice button appears after a clip plays. Tap it if a word sounded wrong: a new, higher quality clip replaces it on this device. It uses ElevenLabs credits.", "لما App voice يكون شغال، بيظهر زرار Fix voice بعد تشغيل الصوت. لو كلمة طلعت غلط دوس عليه، وهيتعمل صوت جديد بجودة أعلى مكانه على الجهاز ده. ده بيستهلك من رصيد ElevenLabs."], ["Listen mode, hands free", "وضع الاستماع من غير لمس", "Tap Listen mode on the home screen, scroll inside the list to choose your PDFs, choose Once, Twice or Non-stop, and press the big round button. The same button pauses and resumes. You can then open another app. The small buttons go to the previous or next PDF, or stop. It uses only voices already saved or published, so it never uses credit, and clips without a voice are skipped. A phone call or another app's sound can pause it. Start it before you drive.", "دوس Listen mode في الشاشة الرئيسية، اختار الملفات (القايمة ليها سكرول لوحدها)، واختار Once (مرة) أو Twice (مرتين) أو Non-stop (لحد ما توقفه)، ودوس الزرار الدائري الكبير. نفس الزرار بيوقف مؤقت ويكمل. بعدها تقدر تفتح تطبيق تاني. والزراير الصغيرة بترجع للملف اللي فات، أو تنط للي بعده، أو توقف. بيستخدم الأصوات المتحفظة أو المنشورة بس، فمش بيسحب رصيد، والمقطع اللي ملوش صوت بيتخطاه. المكالمة أو صوت تطبيق تاني ممكن يوقفه. شغّله قبل ما تتحرك."], ["Dialogue in the background", "الحوار في الخلفية", "Play the whole scene or one scene, then you can minimise the app. The round button pauses and resumes, Stop ends it, the slider changes the speed, and you can choose Once, Twice or Non-stop. It needs a saved or published voice for every line; if one is missing, the app says so and you must keep it on screen. Role-play (Be Sam) needs the screen.", "شغّل المشهد كله أو مشهد واحد، وبعدها تقدر تصغّر التطبيق. الزرار الدائري بيوقف مؤقت ويكمل، و Stop بيقفل التشغيل، والشريط بيغير السرعة، وتقدر تختار Once أو Twice أو Non-stop. محتاج صوت محفوظ أو منشور لكل سطر، ولو فيه سطر ناقص التطبيق هيقولك ولازم تسيبه مفتوح قدامك. التمثيل (Be Sam) محتاج الشاشة."], ["Sound without internet", "الصوت من غير نت", "Published voice files are saved in their own storage, which app updates do not delete. Words and sentences download when the app opens; the dialogue voices download the first time you open them online. If a sound is not ready yet, the app waits a few seconds, then uses the phone voice. Do not clear the website data, or the saved sound is removed.", "ملفات الصوت المنشورة بتتحفظ في مكان لوحدها، وتحديث التطبيق مش بيمسحها. الكلمات والجمل بتنزل أول ما تفتح التطبيق، وأصوات الحوار بتنزل أول مرة تفتحها والنت شغال. لو الصوت لسه مجاش التطبيق بيستنى كام ثانية وبعدين يستخدم صوت الموبايل. متعملش مسح لبيانات الموقع، عشان ده بيمسح الصوت المتخزن."], ["Updates and Refresh", "التحديث", "The card at the top of the home screen shows the date and time of the last upload. The app checks when you come back to it. Refresh loads the newest version now. GitHub can take a few minutes to publish.", "فوق في الصفحة الرئيسية كارت فيه تاريخ ووقت آخر رفع. التطبيق بيتأكد لما ترجع له، و Refresh بيجيب أحدث نسخة فورًا. GitHub ممكن ياخد كام دقيقة عشان ينشر."], ["Phone and computer", "الموبايل والكمبيوتر", "iPhone: open in Safari, Share, Add to Home Screen. Computer: use the install icon in Chrome or Edge. After the first visit the app opens offline, and clips you already heard play offline too.", "على الآيفون: افتحه في Safari ثم Share ثم Add to Home Screen. على الكمبيوتر: دوس علامة التثبيت في Chrome أو Edge. بعد أول فتح التطبيق بيشتغل من غير نت، والمقاطع اللي سمعتها قبل كده بتشتغل كمان."]];
function showGuide() {
  stopAudio();
  scrollTopApp();
  const last = String(LIBRARY.length).padStart(2, '0');
  const tiles = [
    [268, "📚", "Your PDFs", `${last} sets now and more can be added. Tap Listen to hear any sentence.`, `عندك ${last} ملف دلوقتي وتقدر تزود. دوس Listen تسمع أي جملة.`],
    [330, "🎲", "Review", "Mix several PDFs in one round. Select all, Clear and live search included.", "اخلط كذا PDF في جولة واحدة، ومعاها Select all و Clear وبحث فوري."],
    [12, "🎯", "Due today", "Sentences that are ready to review, on a 1 · 3 · 7 · 14 · 30 day schedule.", "الجمل اللي جه ميعاد مراجعتها، على نظام 1 · 3 · 7 · 14 · 30 يوم."],
    [150, "✏️", "Fill blanks", "Type the missing words. Wrong ones come back in the retry, with new words added.", "اكتب الكلمات الناقصة. الغلط بيرجعلك تاني في الإعادة مع كلمات جديدة."],
    [200, "🎧", "Dictation", "Listen, then type the whole sentence. Missing and extra words are marked.", "اسمع واكتب الجملة كلها، والكلمات الناقصة أو الزيادة بتتعلّم."],
    [170, "🔤", "Words", "The key word of each sentence. Hear it, see its meaning, then open its sentence.", "أهم كلمة في كل جملة: اسمعها، شوف معناها، وافتح جملتها."],
    [45, "🔎", "Browse", "See every sentence with its translation. Tap to open it.", "شوف كل الجمل بترجمتها، ودوس على الجملة تفتحها."],
    [38, "⚡", "Speed", "Slow down or speed up the voice from 0.50x to 1.50x.", "بطّأ الصوت أو سرّعه من 0.50x إلى 1.50x."],
    [290, "👆", "Word tap", "Tap any word to see its meaning in a glass bubble and hear it spoken slowly.", "دوس على أي كلمة تشوف معناها وتسمعها ببطء."],
    [350, "🔁", "Retry mistakes", "Your wrong words return together with different new words for a full test.", "الكلمات اللي غلطت فيها ترجع مع كلمات جديدة في اختبار كامل."],
    [215, "📄", "Original", "Settings, then Mode, then Original: open the PDF page inside the app, zoom, share or print.", "من Settings ثم Mode ثم Original: افتح صفحة الـ PDF جوه التطبيق، كبّر، شارك أو اطبع."],
    [255, "⚙️", "Settings", "Tap the arrow to open it. Choose the number of sentences, words removed, level, mode and look.", "دوس على السهم تفتحها. اختار عدد الجمل والكلمات المشالة والمستوى والوضع والشكل."],
    [310, "🗣️", "Voice", "Pick a phone voice. This list is hidden while App voice is on.", "اختار صوت من أصوات الموبايل. القايمة دي بتختفي لما App voice يكون شغال."],
    [265, "🎙️", "App voice", "Use your own ElevenLabs key for a natural voice. Open it from Settings for the full steps.", "استخدم مفتاح ElevenLabs بتاعك عشان صوت طبيعي. افتحها من Settings وهتلاقي الخطوات كاملة."],
    [190, "📤", "Share my voice", "Inside App voice: make the voice files (they now include every single word you can tap in a sentence), save every one (big ones come in numbered parts) and upload them one at a time, so everyone hears the words, sentences and dialogues in the same voices. Voice by ElevenLabs (elevenlabs.io).", "من جوه App voice: اعمل ملفات الصوت (وبقت فيها كل كلمة تقدر تدوس عليها في أي جملة)، واحفظهم كلهم (الكبير بيتقسم لأجزاء مرقمة) وارفعهم واحد واحد، والكل هيسمع الكلمات والجمل والديالوج بنفس الأصوات. الصوت من ElevenLabs (elevenlabs.io)."],
    [172, "🎧", "Listen mode", "Choose one or more PDFs, choose how many times, press play. It reads the word, the sentence, then waits for you to repeat.", "اختار ملف أو أكتر، وحدد التكرار، ودوس زرار التشغيل. هيقرأ الكلمة وبعدين الجملة، ويستنى عشان تكررها."],
    [173, "💬", "Dialogue in background", "Press play in Dialogue, then use another app. Pause, choose the speed, and Once, Twice or Non-stop.", "شغّل الحوار وافتح تطبيق تاني. وقّف مؤقت، وحدد السرعة، و Once أو Twice أو Non-stop."],
    [175, "📶", "Offline sound", "Voice files are kept apart from the app, so an update does not remove them. Open the app and play each sound once with internet.", "ملفات الصوت متخزنة لوحدها، فالتحديث مش بيمسحها. افتح التطبيق وشغّل كل صوت مرة والنت شغال."],
    [100, "🆕", "Update", "At the top of the home screen: last update time and an Update button.", "فوق في الصفحة الرئيسية: وقت آخر تحديث وزرار Update."],
  ];
  const dtiles = [
    [225, "💬", "Open Dialogue", "Tap 💬 Dialogue at the top, then pick Beginner, Intermediate or Advanced.", "دوس 💬 Dialogue فوق، واختار Beginner أو Intermediate أو Advanced."],
    [35, "🌅", "Choose your story", "Choose Files 01–10, 11–20 or 21–30. Each is one connected story in 10 scenes.", "اختار Files 01–10 أو 11–20 أو 21–30. كل واحد قصة مترابطة في 10 مشاهد."],
    [285, "▶️", "Play", "The big player reads it all and shows who is speaking. Tap again to stop. Play scene reads one scene.", "المشغل الكبير بيقرا الحوار كله ويوريك مين بيتكلم. دوس تاني يقف. و Play scene بيشغل مشهد واحد."],
    [150, "🐢", "Speed", "Slide between the turtle and the rabbit. It only changes the dialogue.", "حرك الشريط بين السلحفاة والأرنب. بيغير سرعة الحوار بس."],
    [330, "👆", "Tap a sentence", "Its Arabic and tools open below it: Listen, Write and Fill blanks.", "تنزل تحتها الترجمة والأدوات: Listen و Write و Fill blanks."],
    [200, "🔤", "Tap a word", "In the open sentence, tap a word to see its meaning and hear it.", "في الجملة المفتوحة، دوس على كلمة تشوف معناها وتسمعها."],
    [170, "✍️", "Write", "The sentence hides and plays twice. Type it, then Check. Hear 3 times repeats it.", "الجملة بتستخبى وتتقال مرتين. اكتبها ودوس Check. و Hear 3 times بيكررها."],
    [350, "🎨", "Write: your result", "After Check you see Correct ✓ or Wrong ✗ and the right sentence. In your answer, red crossed out is a wrong or extra word, green underlined is a missed word.", "بعد Check هتشوف Correct ✓ أو Wrong ✗ والجملة الصح. في إجابتك: الأحمر المشطوب كلمة غلط أو زيادة (Extra)، والأخضر اللي تحته خط كلمة ناقصة (Missing)."],
    [12, "🧩", "Fill blanks", "Choose 1, 2 or 3 words from the list. They change each time.", "اختار من القايمة كلمة أو 2 أو 3. بتتغير كل مرة."],
    [100, "👇", "Close and continue", "Tap outside the box to close it. Continue appears for 4 seconds and plays from there.", "المس بره المربع يقفل. يظهر Continue لمدة 4 ثواني ويكمل من نفس المكان."],
    [265, "🎙️", "Characters and voices", "Voices shows a card for each main voice: choose one and press Try. New roles share these voices.", "زرار Voices بيطلع كارت لكل صوت أساسي: اختاره ودوس Try. الشخصيات الجديدة بتستخدم نفس الأصوات."],
    [310, "🎭", "Be Sam", "Sam's lines hide and the Arabic shows. Press Play, say your line, then see and hear it to compare.", "جمل Sam بتستخبى ويظهر لك العربي. دوس Play وقول جملتك بالإنجليزي، وبعدها تظهر وتسمعها وتقارن."],
    [45, "⭐", "Stars", "A correct Write or Fill blanks earns a star for that line.", "إجابة صح في Write أو Fill blanks تديك نجمة للجملة."],
    [190, "🔄", "Fix voice", "After Listen it shows for 3 seconds. Tap it to remake a bad clip.", "بعد Listen بيظهر 3 ثواني. دوس عليه يعمل الصوت الغلط من جديد."]
  ];
  const tileHtml = list => `<div class="ggrid">${list.map(([h, ico, t, en, arT]) => `<div class="gtile" style="--h:${h}"><div class="gico" aria-hidden="true">${ico}</div><div class="gtxt${guideLang === 'ar' ? ' ar' : ''}" dir="${guideLang === 'ar' ? 'rtl' : 'ltr'}"><b dir="ltr">${t}</b><span>${guideLang === 'ar' ? arT : en}</span></div></div>`).join('')}</div>`;
  const ar = guideLang === 'ar';
  app.innerHTML = `<div class="card guide-hero-card"><div class="guide-top"><div><span class="guide-kicker">Quick tour</span><h2 style="margin:4px 0 0">How to use English Quiz</h2></div><div style="display:flex;gap:8px"><button class="sec ico" id="glang" type="button">${ar ? 'English' : 'العربية'}</button><button class="sec ico" id="gback" type="button">Back</button></div></div><div class="gstrip" aria-hidden="true"><span>📚</span><i>›</i><span>✏️</span><i>›</i><span>🎧</span><i>›</i><span>🔁</span><i>›</i><span>🏆</span></div>${tileHtml(tiles)}<h2 style="margin:20px 0 8px" dir="${ar ? 'rtl' : 'ltr'}">${ar ? '💬 الحوار' : '💬 Dialogue'}</h2><div class="gstrip" aria-hidden="true"><span>💬</span><i>›</i><span>▶️</span><i>›</i><span>👆</span><i>›</i><span>🧩</span><i>›</i><span>⭐</span></div>${tileHtml(dtiles)}<h2 style="margin:20px 0 8px" dir="${ar ? 'rtl' : 'ltr'}">${ar ? 'الشرح بالتفصيل' : 'Full guide'}</h2>${GUIDE_MORE.map(g => `<details style="margin:0 0 10px;border-bottom:1px solid var(--line);padding-bottom:10px" dir="${ar ? 'rtl' : 'ltr'}"><summary style="cursor:pointer;font-weight:700">${g[ar ? 1 : 0]}</summary><p style="margin:8px 0 0">${g[ar ? 3 : 2]}</p></details>`).join('')}<div class="actions"><button class="main" id="gstart" type="button">Start practicing</button></div></div>`;
  document.getElementById('glang').onclick = () => { guideLang = ar ? 'en' : 'ar'; showGuide(); };
  document.getElementById('gback').onclick = () => home();
  document.getElementById('gstart').onclick = () => home();
}

/* ===================== Last update + Refresh ===================== */
// The date comes from the server (GitHub Pages), so it changes by itself after every upload.
const APP_FILES = ['./', 'index.html', 'style.css', 'data.js', 'app.js', 'dialogs.js', 'my-sentences.js', 'listen.js'];
let loadedStamp = 0;
async function serverStamp() {
  try {
    const all = await Promise.all(APP_FILES.map(f => fetch(f, { method: 'HEAD', cache: 'no-store' })));
    return Math.max(0, ...all.map(r => (r.ok && Date.parse(r.headers.get('Last-Modified'))) || 0));
  } catch (e) { return 0; }
}
let checkedAt = 0, offline = false;
function showStamp() {
  const card = document.getElementById('upcard');
  if (!card) return;
  const d = loadedStamp ? new Date(loadedStamp) : null, time = t => new Date(t).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  const set = (c, text) => { card.querySelector(c).textContent = text; };
  set('.um', d ? d.toLocaleString('en-US', { month: 'short' }) : '—');
  set('.ud', d ? d.getDate() : '–');
  set('.uw', d ? d.toLocaleString('en-US', { weekday: 'long' }) + ' · ' + time(d) : 'Checking…');
  set('.us', offline ? 'OFFLINE' : d ? 'UP TO DATE' : 'CHECKING');
  set('.uc', 'Last update' + (checkedAt ? ' · checked ' + time(checkedAt) : ''));
  card.classList.toggle('off', offline);
}
async function refreshApp() {
  const b = document.getElementById('refreshBtn');
  if (!(await serverStamp())) { offline = true; showStamp(); return; }
  try {
    for (const k of await caches.keys()) {
      if (!k.startsWith('sq-app')) continue;
      const c = await caches.open(k);
      for (const f of APP_FILES) await c.delete(f, { ignoreSearch: true });
    }
  } catch (e) { }
  location.reload();
}
async function checkUpdate() {
  const t = await serverStamp();
  offline = !t;
  if (!t) return showStamp();
  checkedAt = Date.now(); showStamp();
  if (!loadedStamp) { loadedStamp = t; showStamp(); }
  else if (t > loadedStamp && document.getElementById('upcard')) refreshApp();   // only from the home screen, never mid-quiz
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkUpdate(); });
document.head.insertAdjacentHTML('beforeend', `<style>#upcard{display:flex;align-items:center;gap:14px;padding:12px 14px;margin:0 0 14px;border-radius:28px;border:1.5px solid rgba(var(--dk),.45);background:linear-gradient(110deg,rgba(var(--dk),.24),rgba(var(--dk2),.08))}
#upcard .ucal{width:58px;flex:none;border-radius:14px;overflow:hidden;text-align:center;background:#fff;box-shadow:0 4px 12px #0002}
#upcard .um{background:rgb(var(--dk));color:var(--on-dk,#fff);font-weight:800;font-size:12px;padding:3px 0;text-transform:uppercase}
#upcard .ud{color:#16162a;font-weight:800;font-size:23px;line-height:36px}
#upcard .utxt{flex:1;min-width:0;line-height:1.35}
#upcard .us{font-size:11px;font-weight:800;letter-spacing:.08em;color:#16a34a}#upcard .us::before{content:'';display:inline-block;width:8px;height:8px;border-radius:50%;background:currentColor;margin-right:6px}#upcard.off .us{color:#d97706}
#upcard .uw{font-weight:800;font-size:16px}#upcard .uc{font-size:12px;opacity:.65}
#upcard button{flex:none;width:48px;height:48px;min-height:0;padding:0;margin:0;border:0;border-radius:50%;font-size:24px;color:var(--on-dk,#fff);background:linear-gradient(135deg,rgb(var(--dk)),rgb(var(--dk2)));box-shadow:0 4px 12px rgba(var(--dk),.4);cursor:pointer}
#upcard button{position:relative;width:60px;height:60px;background:none!important;box-shadow:none;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:transform .15s}
#upcard button::before{content:'';position:absolute;inset:0;border-radius:50%;background:conic-gradient(rgb(var(--dk)),rgb(var(--dk2)),#fff,rgb(var(--dk)));animation:upspin 4s linear infinite}
#upcard button::after{content:'';position:absolute;inset:4px;border-radius:50%;background:linear-gradient(135deg,rgb(var(--dk)),rgb(var(--dk2)))}
#upcard .uin,#upcard button small{position:relative;z-index:1;line-height:1}#upcard .uin svg{display:block}#upcard button small{font-size:8px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;margin-top:2px}
#upcard button:active{transform:scale(.9)}#upcard button.spin::before{animation-duration:.6s}#upcard button.spin .uin{animation:upspin .7s linear infinite}@keyframes upspin{to{transform:rotate(360deg)}}</style>`);
function versionFooter() {
  return `<div id="upcard"><div class="ucal"><div class="um">—</div><div class="ud">–</div></div><div class="utxt"><div class="us">CHECKING</div><div class="uw">…</div><div class="uc">Last update</div></div><button id="refreshBtn" type="button" aria-label="Refresh"><span class="uin"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14-4.5L4 9"/><path d="M4 4v5h5"/><path d="M4 13a8 8 0 0 0 14 4.5L20 15"/><path d="M20 20v-5h-5"/></svg></span><small>Update</small></button></div>`;
}

/* ===================== Home ===================== */
let searchOpen = false, searchQ = '', listOpen = true;
let settingsOpen = false;
/* Original PDFs live in the pdf/ folder as pdf/NN.pdf (same number as the app entry). */
const pdfNumOf = (e, i) => { const m = /^(\d+)/.exec(e.name); return m ? m[1] : String(i + 1).padStart(2, '0'); };
const PDF_NUMS = () => LIBRARY.map(pdfNumOf);
const pdfUrl = n => 'pdf/' + n + '.pdf';
function pdfTitle(n) {
  const i = PDF_NUMS().indexOf(n);
  return i < 0 ? '' : LIBRARY[i].name.replace(/^\d+\s*\u00b7\s*/, '');
}
const settingsSummary = () => 'Color · Touch · Voice';
function fileListHtml() {
  const q = searchQ.trim().toLowerCase();
  const items = LIBRARY.map((f, i) => ({ f, i })).filter(x => !q || x.f.name.toLowerCase().includes(q) || (/^\d+$/.test(q) && x.f.sentences.some(s => String(s.n) === q)));
  return items.length
    ? items.map(x => {
      const m = /^(\d+)\s*·\s*([\s\S]*)$/.exec(x.f.name);
      const num = m ? m[1] : String(x.i + 1).padStart(2, '0'), title = m ? m[2] : x.f.name;
      return `<button class="item" type="button" data-f="${x.i}"><span class="fnum" aria-hidden="true">${esc(num)}</span><span class="ftxt"><span class="t">${esc(title)}</span><span class="s">${x.f.sentences.length} sentences</span></span><span class="chev" aria-hidden="true">›</span></button>`;
    }).join('')
    : '<p class="muted">No PDF matches your search.</p>';
}
function bindFiles() {
  app.querySelectorAll('[data-f]').forEach(b => {
    b.onclick = () => {
      const E = LIBRARY[+b.dataset.f];
      openPicker(E.name, () => {
        sentences = withMeta(E);
        baseLabel = E.name;
        rounds = [];
        startQuiz(sentences.map(s => ({ s, forced: [], dictOnly: cfg.mode === 'Dictation' })), baseLabel);
      });
    };
  });
}
function home() {
  active = false;
  stopAudio();
  scrollTopApp();
  const n = dueList().length, acc = percent(prog.ok, prog.total);
  const draft = loadSession();
  const resumeHtml = draft ? `<div class="card resume-card"><div class="resume-title">Resume last quiz?</div><div class="muted">${esc(draft.baseLabel)} · Sentence ${(draft.idx || 0) + 1} of ${draft.quiz.length}</div><div class="row"><button class="main" id="resumeYes" type="button">Continue quiz</button><button class="sec" id="resumeNo" type="button">Dismiss</button></div></div>` : '';
  app.innerHTML = `${resumeHtml}<div class="stats"><span class="chip">🔥 Rounds <b>${prog.rounds}</b></span><span class="chip">🎯 Accuracy <b>${acc}%</b></span></div><div class="tiles"><button class="tile" id="review" type="button"><b>${emoLabel(EMOJI_ICONS.review, 'Review')}</b><span>Mix several PDFs</span></button><button class="tile alt" id="due" type="button"><b>${emoLabel(EMOJI_ICONS.due, 'Due today')}</b><span>${n} sentence${n === 1 ? '' : 's'} to review</span></button></div><button class="tile listen" id="listenBtn" type="button"><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="txt"><b>Listen mode</b><span>Hands-free, while you drive</span></span></button><div class="card"><div class="sechead"><button class="sec ico" id="arr" type="button" aria-label="Show or hide the list" aria-expanded="${listOpen}">${listOpen ? '▾' : '▸'}</button><h2>Your PDFs</h2><button class="sec ico" id="stg" type="button">${emoLabel(EMOJI_ICONS.search, 'Search')}</button></div><div id="sbox" style="display:${searchOpen ? 'block' : 'none'}"><input id="sq" class="field" type="search" placeholder="Search by file name…" value="${esc(searchQ)}" autocomplete="off"></div><div id="flist" style="display:${listOpen ? 'block' : 'none'}">${fileListHtml()}</div></div><div class="card"><div class="sechead" id="shead" style="cursor:pointer"><button class="sec ico" id="sarr" type="button" aria-label="Show or hide settings" aria-expanded="${settingsOpen}">${settingsOpen ? '▾' : '▸'}</button><h2>Settings</h2></div><div id="ssum" class="muted" style="margin-top:6px;display:${settingsOpen ? 'none' : 'block'}">${esc(settingsSummary())}</div><div id="sbody" style="display:${settingsOpen ? 'block' : 'none'}">${settingsHtml()}</div></div>`;
  bindSettings();
  const sArr = document.getElementById('sarr');
  document.getElementById('shead').onclick = () => {
    settingsOpen = !settingsOpen;
    document.getElementById('sbody').style.display = settingsOpen ? 'block' : 'none';
    sArr.textContent = settingsOpen ? '▾' : '▸';
    sArr.setAttribute('aria-expanded', String(settingsOpen));
    const sum = document.getElementById('ssum');
    sum.textContent = settingsSummary();
    sum.style.display = settingsOpen ? 'none' : 'block';
    if (!settingsOpen) closeAllDropdowns();
  };
  bindFiles();
  app.insertAdjacentHTML('afterbegin', versionFooter());
  document.getElementById('refreshBtn').onclick = async e => { const b = e.currentTarget; b.classList.add('spin'); offline = false; await refreshApp(); b.classList.remove('spin'); };
  showStamp();
  const rYes = document.getElementById('resumeYes'); if (rYes && draft) rYes.onclick = () => resumeSession(draft);
  const rNo = document.getElementById('resumeNo'); if (rNo) rNo.onclick = () => { clearSession(); home(); };
  document.getElementById('review').onclick = () => reviewSelect();
  document.getElementById('listenBtn').onclick = () => window.showListen();
  document.getElementById('due').onclick = () => {
    const d = dueList();
    if (!d.length) return;
    openPicker('Due today', () => {
      sentences = d;
      baseLabel = 'Due';
      rounds = [];
      startQuiz(sentences.map(s => ({ s, forced: [], dictOnly: cfg.mode === 'Dictation' })), baseLabel);
    });
  };
  const sq = document.getElementById('sq');
  document.getElementById('stg').onclick = () => {
    searchOpen = !searchOpen;
    document.getElementById('sbox').style.display = searchOpen ? 'block' : 'none';
    if (searchOpen) { listOpen = true; document.getElementById('flist').style.display = 'block'; document.getElementById('arr').textContent = '▾'; sq.focus(); document.getElementById('arr').setAttribute('aria-expanded', 'true'); }
  };
  document.getElementById('arr').onclick = () => {
    listOpen = !listOpen;
    document.getElementById('flist').style.display = listOpen ? 'block' : 'none';
    document.getElementById('arr').textContent = listOpen ? '▾' : '▸';
    document.getElementById('arr').setAttribute('aria-expanded', String(listOpen));
  };
  sq.oninput = () => { searchQ = sq.value; document.getElementById('flist').innerHTML = fileListHtml(); bindFiles(); };
}

let revSel = new Set();
function reviewSelect() {
  scrollTopApp();
  app.innerHTML = `<div class="card"><h2>Review — choose the PDFs to mix</h2><input id="rq" class="field" type="search" placeholder="Search by file name…" autocomplete="off"><div class="review-toolbar"><button class="sec ico" id="rall" type="button">Select all</button><button class="sec ico" id="rnone" type="button">Clear</button></div><div id="rlist"></div><p class="note" id="rcount"></p>${practiceHtml()}</div><div class="card"><h2>Settings</h2>${settingsHtml()}</div><div class="actions"><button class="main" id="rgo" type="button">Start review</button><button class="sec" id="rback" type="button">Back</button></div>`;
  bindSettings();
  const draw = () => {
    const f = document.getElementById('rq').value.trim().toLowerCase();
    const vis = LIBRARY.map((e, i) => ({ e, i })).filter(x => !f || x.e.name.toLowerCase().includes(f));
    document.getElementById('rlist').innerHTML = vis.map(x => `<label class="chk"><input type="checkbox" data-r="${x.i}"${revSel.has(x.i) ? ' checked' : ''}><span>${esc(x.e.name)}</span></label>`).join('');
    app.querySelectorAll('[data-r]').forEach(c => {
      c.onchange = () => {
        if (c.checked) revSel.add(+c.dataset.r);
        else revSel.delete(+c.dataset.r);
        document.getElementById('rcount').textContent = revSel.size + ' PDF(s) selected';
      };
    });
    document.getElementById('rcount').textContent = revSel.size + ' PDF(s) selected';
  };
  document.getElementById('rq').oninput = draw;
  document.getElementById('rall').onclick = () => { LIBRARY.forEach((_, i) => revSel.add(i)); draw(); };
  document.getElementById('rnone').onclick = () => { revSel.clear(); draw(); };
  document.getElementById('rback').onclick = () => home();
  document.getElementById('rgo').onclick = () => {
    if (!revSel.size) return;
    const ids = [...revSel].sort((a, b) => a - b);
    sentences = ids.flatMap(i => withMeta(LIBRARY[i]));
    baseLabel = `Review (${ids.length})`;
    rounds = [];
    startQuiz(sentences.map(s => ({ s, forced: [], dictOnly: cfg.mode === 'Dictation' })), baseLabel);
  };
  draw();
}

/* ===================== Quiz flow ===================== */
function startQuiz(list, label, isRetry) {
  if (cfg.mode === 'Original') {   // Original mode: open the PDF itself instead of a quiz
    const nums = [...new Set(list.map(x => { const i = LIBRARY.findIndex(e => e.sentences.some(t => t.n === x.s.n)); return i < 0 ? null : pdfNumOf(LIBRARY[i], i); }).filter(Boolean))].sort();
    if (nums.length === 1) return showPdf(nums[0]);
    if (nums.length) return showPdfChooser(nums);
  }
  mode = label;
  if (cfg.mode === 'Browse') { clearSession(); active = false; showBrowse(list.map(x => x.s)); return; }
  if (cfg.mode === 'Words') { clearSession(); active = false; showWords(list.map(x => x.s)); return; }
  const pick = isRetry ? shuffle(list) : shuffle(list).slice(0, cfg.count);
  quiz = pick.map(({ s, forced, avoid, dictOnly }) => {
    const tokens = tokenize(s.t);
    let rem;
    if (forced && forced.length) {
      // "Retry mistakes": the words that were wrong stay blank, and the round is topped up with
      // NEW words (different from the previous round) so it is a full test again.
      rem = new Set(forced);
      const need = Math.min(Math.max(cfg.words, forced.length), tokens.length);
      if (rem.size < need) {
        const skip = new Set([...forced, ...(avoid || [])]);
        pickBlankIdx(tokens, cfg.level, need - rem.size, skip).forEach(i => rem.add(i));
        if (rem.size < need) {                                         // short sentence: reuse earlier (correct) words only if there is no other choice
          pickBlankIdx(tokens, cfg.level, need - rem.size, new Set(forced)).forEach(i => rem.add(i));
        }
      }
    } else rem = new Set(pickBlankIdx(tokens, cfg.level, Math.min(cfg.words, tokens.length)));
    return { src: s, tokens, rem, full: s.t, num: s.n, bad: [], dictOnly: !!dictOnly || cfg.mode === 'Dictation' };
  });
  idx = 0;
  answers = [];
  dictAnswers = [];
  active = true;
  saveSession();
  if (cfg.mode === 'Dictation' || quiz.every(q => q.dictOnly)) showDict();
  else show();
}

const soundOn = q => HAS_TTS || hasAppVoice(q.full);
const speedHtml = () => `<label class="speed">Speed <input type="range" id="qspd" min="0.5" max="1.5" step="0.05" value="${voiceCfg.rate}"> <span id="qspv">${voiceCfg.rate.toFixed(2)}x</span></label>`;
const qhead = q => `<div class="qhead"><span>Sentence ${idx + 1} of ${quiz.length}</span><span class="pill">${esc((q.src && q.src.f) || '')}</span></div><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${quiz.length}" aria-valuenow="${idx}"><i style="width:${idx / quiz.length * 100}%"></i></div>`;
function bindSpeed() {
  const qs = document.getElementById('qspd');
  if (!qs) return;
  qs.oninput = () => { voiceCfg.rate = +qs.value; if (au) au.defaultPlaybackRate = au.playbackRate = voiceCfg.rate; document.getElementById('qspv').textContent = voiceCfg.rate.toFixed(2) + 'x'; };
  qs.onchange = () => { prog.rate = voiceCfg.rate; saveProg(); };
}
function bindExtras(q) {
  const tb = document.getElementById('trn');
  if (tb) tb.onclick = () => {
    const t = document.getElementById('trb'), on = t.style.display === 'none';
    t.style.display = on ? 'block' : 'none';
    t.textContent = on ? q.src.ar : '';
    tb.setAttribute('aria-expanded', String(on));
  };
  bindSpeed();
  bindSay();
  bindExit();
}
function showFeedback(good, html) {
  const fb = document.getElementById('fb');
  fb.style.display = 'block';
  fb.className = 'fb ' + (good ? 'ok' : 'bad');
  fb.innerHTML = html;
  buzz(good ? 12 : [18, 40, 18]);
  requestAnimationFrame(() => { if (fb.scrollIntoView) fb.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' }); });
}
function dismissKeyboard() {
  const ae = document.activeElement;
  if (coarse() && ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA')) ae.blur();
}

function fitBlank(b) {
  try {
    const pad = 24, len = (b.value || b.placeholder || '').length;
    b.style.width = Math.min(260, Math.max(110, len * 11 + pad)) + 'px';
  } catch (e) { }
}

function show() {
  scrollTopApp();
  shownAt = Date.now();
  const q = quiz[idx];
  if (!q) return home();
  if (q.dictOnly || cfg.mode === 'Dictation') return showDict();
  saveSession();
  const remList = q.tokens.map((_, i) => i).filter(i => q.rem.has(i));
  let sent = '';
  q.tokens.forEach((t, i) => {
    const gap = t.endsWith('\u2014') ? '' : ' ';
    if (q.rem.has(i)) {
      const { lead, trail } = splitTok(t);
      const pos = remList.indexOf(i);
      sent += `${esc(lead)}<input class="blank" data-i="${i}" type="text" inputmode="text" enterkeyhint="${pos < remList.length - 1 ? 'next' : 'done'}" autocomplete="off" autocapitalize="none" aria-label="Missing word ${pos + 1} of ${remList.length}">${esc(trail)}${gap}`;
    } else sent += `${renderClickableSentence(t)}${gap}`;
  });
  app.innerHTML = `${qhead(q)}<div class="card"><div class="sentence">${sent}</div><div id="trb" class="tr" dir="rtl" lang="ar" style="display:none"></div><div id="fb" class="fb" role="status" aria-live="polite" style="display:none"></div><div class="actions"><button class="main" id="next" type="button">Check</button><button class="sec ico" id="hint" type="button">${emoLabel(EMOJI_ICONS.hint, 'Hint')}</button>${q.src.ar ? `<button class="sec ico" id="trn" type="button" aria-expanded="false">${emoLabel(EMOJI_ICONS.translate, 'Translate')}</button>` : ''}${soundOn(q) ? `<button class="sec ico" type="button" data-say="${idx}">${emoLabel(EMOJI_ICONS.listen, 'Listen')}</button>` : ''}</div>${soundOn(q) ? speedHtml() : ''}${exitHtml()}</div>`;
  const card = app.querySelector('.card');
  bindWordPop(card, q.num);
  const blanks = [...app.querySelectorAll('.blank')];
  const nextBtn = document.getElementById('next');
  let checked = false, checkedAt = 0;
  blanks.forEach((b, bi) => {
    fitBlank(b);
    b.addEventListener('input', () => fitBlank(b));
    b.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      if (checked) { if (Date.now() - checkedAt > 450) nextBtn.click(); return; }   // a quick 2nd Enter must not skip the feedback
      if (blanks[bi + 1]) blanks[bi + 1].focus();
      else nextBtn.click();
    });
  });
  if (blanks[0]) blanks[0].focus();
  document.getElementById('hint').onclick = () => blanks.forEach(b => {
    const w = splitTok(q.tokens[+b.dataset.i]).core;
    b.placeholder = w.charAt(0).toLowerCase() + '…';
    fitBlank(b);
  });
  bindExtras(q);
  nextBtn.onclick = () => {
    if (checked) { idx++; idx < quiz.length ? show() : result(); return; }
    if (Date.now() - shownAt < guardMs()) return;
    const ans = {}, wrong = [];
    blanks.forEach(b => {
      const i = +b.dataset.i, right = splitTok(q.tokens[i]).core;
      ans[i] = b.value.trim();
      const good = sameAns(ans[i], right);
      // put the right word in the blank's place (green if correct, red if wrong) – tap it for its meaning
      const sp = document.createElement('span');
      sp.className = 'word-tok filled ' + (good ? 'good' : 'bad');
      sp.dataset.word = right;
      sp.textContent = right;
      b.replaceWith(sp);
      if (!good) wrong.push(`<div class="wl"><span class="wrong">${esc(ans[i] || '(empty)')}</span> → <span class="right">${esc(right)}</span></div>`);
    });
    answers[idx] = ans;
    checked = true;
    checkedAt = Date.now();
    saveSession();
    dismissKeyboard();
    bindWordPop(card, q.num);
    showFeedback(!wrong.length, wrong.length ? `<b>Wrong ✗</b>${wrong.join('')}` : '<b>Correct ✓</b>');
    nextBtn.textContent = idx === quiz.length - 1 ? 'Finish' : 'Next';
  };
}

function showBrowse(items) {
  stopAudio();
  scrollTopApp();
  const rows = items.map((s, i) => `<div class="lrow" data-num="${s.n}"><button class="ltext" type="button" data-l="${i}" aria-expanded="false"><span class="num">${s.n}</span><span>${renderClickableSentence(s.t)}</span></button><div class="lpanel" id="lp${i}" style="display:none">${s.ar ? `<div class="tr" dir="rtl" lang="ar">${esc(s.ar)}</div>` : ''}<div class="actions"><button class="sec ico" type="button" data-lp="${i}">${emoLabel(EMOJI_ICONS.listen, 'Listen')}</button></div></div></div>`).join('');
  app.innerHTML = `<div class="card"><div class="actions" style="margin-top:0"><button class="sec ico" id="lback" type="button">Back</button></div>${speedHtml()}<div class="lrows">${rows}</div></div>`;
  app.querySelectorAll('.lrow').forEach(row => bindWordPop(row, Number(row.dataset.num) || 0));
  app.querySelectorAll('.ltext').forEach(b => b.onclick = () => {
    const p = document.getElementById('lp' + b.dataset.l);
    const open = p.style.display === 'none';
    p.style.display = open ? 'block' : 'none';
    b.setAttribute('aria-expanded', String(open));
  });
  app.querySelectorAll('[data-lp]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    const s = items[+b.dataset.lp];
    playItem({ src: s, full: s.t });
  });
  document.getElementById('lback').onclick = () => { stopAudio(); home(); };
  bindSpeed();
}

/* ---------- Words: the key word of every sentence ---------- */
function sayPhrase(t) {
  const whole = String(t || '').trim();
  if (whole && hasAppVoice(phraseText(whole))) { elevenSay(phraseText(whole), () => phonePhrase(whole)); return; }
  stopAudio();
  phonePhrase(whole);
}
function phonePhrase(t) {
  const clean = String(t || '').trim();
  if (!clean) return;
  if (/^[A-Za-z'\u2019]+$/.test(clean)) sayWord(clean);                // one word: slow and clear
  else phoneSay(clean.replace(/\s*\/\s*/g, ', '));                          // phrase or "a / b": short pauses
}
function showWords(items) {
  stopAudio();
  scrollTopApp();
  const list = items.filter(s => WORDS[s.n]).sort((a, b) => a.n - b.n);
  const rows = list.map((s, i) => {
    const [w, ar] = WORDS[s.n];
    return `<div class="lrow" data-num="${s.n}" style="margin-bottom:12px"><div style="display:flex;align-items:flex-start;gap:10px"><span class="num">${i + 1}</span><div style="flex:1;min-width:0"><div style="font-weight:700;font-size:1.12em;line-height:1.3">${esc(w)}</div><div class="tr" dir="rtl" lang="ar">${esc(ar)}</div></div></div><div class="actions" style="margin-top:6px"><button class="sec ico" type="button" data-ws="${i}" aria-label="Hear the word">${emoLabel('🔊', 'Hear')}</button><button class="sec ico" type="button" data-wsent="${i}" aria-expanded="false">${emoLabel('📝', 'Sentence')}</button></div><div class="lpanel" id="wp${i}" style="display:none"><div style="line-height:1.55;margin:8px 0">${renderClickableSentence(s.t)}</div>${s.ar ? `<div class="tr" dir="rtl" lang="ar">${esc(s.ar)}</div>` : ''}<div class="actions"><button class="sec ico" type="button" data-wlisten="${i}">${emoLabel(EMOJI_ICONS.listen, 'Listen')}</button></div></div></div>`;
  }).join('');
  app.innerHTML = `<div class="card"><div class="actions" style="margin-top:0"><button class="sec ico" id="wback" type="button">Back</button><button class="sec ico" id="wall" type="button">${emoLabel('📝', 'Show all sentences')}</button></div>${speedHtml()}<div class="muted" style="margin:6px 0 12px">${list.length ? list.length + ' words. Tap Hear for the word, Sentence to see it with its translation.' : 'No words for these sentences yet.'}</div><div class="lrows">${rows}</div></div>`;
  app.querySelectorAll('.lpanel').forEach(p => bindWordPop(p, Number(p.closest('.lrow').dataset.num) || 0));   // tap a word of the sentence -> its meaning, inside the panel
  const setOpen = (i, open) => {
    const p = document.getElementById('wp' + i), b = app.querySelector(`[data-wsent="${i}"]`);
    p.style.display = open ? 'block' : 'none';
    b.setAttribute('aria-expanded', String(open));
    b.querySelector('.em-btn-inner > span:last-child').textContent = open ? 'Hide sentence' : 'Sentence';
  };
  app.querySelectorAll('[data-wsent]').forEach(b => b.onclick = () => setOpen(+b.dataset.wsent, b.getAttribute('aria-expanded') !== 'true'));
  app.querySelectorAll('[data-ws]').forEach(b => b.onclick = () => sayPhrase(WORDS[list[+b.dataset.ws].n][0]));
  app.querySelectorAll('[data-wlisten]').forEach(b => b.onclick = () => { const s = list[+b.dataset.wlisten]; playItem({ src: s, full: s.t }); });
  let allOpen = false;
  document.getElementById('wall').onclick = () => {
    allOpen = !allOpen;
    list.forEach((_, i) => setOpen(i, allOpen));
    document.querySelector('#wall .em-btn-inner > span:last-child').textContent = allOpen ? 'Hide all sentences' : 'Show all sentences';
  };
  document.getElementById('wback').onclick = () => { stopAudio(); home(); };
  bindSpeed();
}

/* ---------- Dictation ---------- */
function alignDictation(refText, userText) {
  const ref = words(refText);
  const mine = words(userText);
  const m = ref.length, n = mine.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = ref[i - 1] === mine[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  const matchedPairs = [];
  let i = m, j = n;
  while (i > 0 && j > 0) {
    if (ref[i - 1] === mine[j - 1]) { matchedPairs.push([i - 1, j - 1]); i--; j--; }
    else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
    else j--;
  }
  matchedPairs.reverse();
  const matchedRef = new Set(matchedPairs.map(p => p[0]));
  const matchedMine = new Set(matchedPairs.map(p => p[1]));
  const missing = ref.filter((_, k) => !matchedRef.has(k));
  const extra = mine.filter((_, k) => !matchedMine.has(k));
  return { exact: missing.length === 0 && extra.length === 0 && m > 0, matched: matchedPairs.length, total: m, missing, extra };
}

function showDict() {
  scrollTopApp();
  shownAt = Date.now();
  saveSession();
  const q = quiz[idx];
  if (!q) return home();
  const existing = typeof dictAnswers[idx] === 'string' ? dictAnswers[idx] : '';
  app.innerHTML = `${qhead(q)}<div class="card"><p class="muted" style="margin:0 0 10px">Listen, then type the whole sentence. Punctuation and case do not matter.</p><div class="actions" style="margin-top:0"><button id="pl" type="button">${emoLabel(EMOJI_ICONS.listen, 'Listen')}</button><button class="sec ico" id="hn" type="button">${emoLabel(EMOJI_ICONS.hint, 'Hint')}</button>${q.src.ar ? `<button class="sec ico" id="trn" type="button" aria-expanded="false">${emoLabel(EMOJI_ICONS.translate, 'Translate')}</button>` : ''}</div>${speedHtml()}<div id="trb" class="tr" dir="rtl" lang="ar" style="display:none"></div><textarea id="dt" class="field" rows="3" style="margin-top:12px" autocomplete="off" aria-label="Type the sentence you hear">${esc(existing)}</textarea><p class="muted" id="hh" style="margin:0"></p><div id="fb" class="fb" role="status" aria-live="polite" style="display:none"></div><div id="rd" class="sentence" style="display:none;margin-top:10px"></div><div class="actions"><button class="main" id="next" type="button">Check</button></div>${exitHtml()}</div>`;
  const card = app.querySelector('.card');
  const dt = document.getElementById('dt'), nb = document.getElementById('next');
  let checked = false, checkedAt = 0;
  document.getElementById('pl').onclick = () => playItem(q);
  document.getElementById('hn').onclick = () => {
    document.getElementById('hh').textContent = q.tokens.map(t => { const c = splitTok(t).core; return c ? c.charAt(0) + '…' : ''; }).filter(Boolean).join(' ');
  };
  bindExtras(q);
  dt.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || e.shiftKey) return;
    e.preventDefault();
    if (!checked) nb.click();
    else if (Date.now() - checkedAt > 450) nb.click();
  });
  nb.onclick = () => {
    if (checked) { idx++; if (idx < quiz.length) showDict(); else resultDict(); return; }
    if (Date.now() - shownAt < guardMs()) return;
    const userVal = dt.value.trim();
    dictAnswers[idx] = userVal;
    dt.readOnly = true;
    checked = true;
    checkedAt = Date.now();
    const g = alignDictation(q.full, userVal);
    q.bad = g.exact ? [] : [0];
    saveSession();
    dismissKeyboard();
    const rd = document.getElementById('rd');
    rd.style.display = 'block';
    rd.innerHTML = renderClickableSentence(q.full);
    bindWordPop(card, q.num);
    if (g.exact) showFeedback(true, `<b>Correct ✓</b> (${g.matched}/${g.total})`);
    else {
      const parts = [`<div class="wl right">${esc(q.full)}</div>`];
      if (g.missing.length) parts.push(`<div class="wl">Missing: <span class="right">${esc(g.missing.join(', '))}</span></div>`);
      if (g.extra.length) parts.push(`<div class="wl">Extra: <span class="wrong">${esc(g.extra.join(', '))}</span></div>`);
      showFeedback(false, `<b>Wrong ✗</b> (${g.matched}/${g.total})${parts.join('')}`);
    }
    nb.textContent = idx === quiz.length - 1 ? 'Finish' : 'Next';
  };
  playItem(q);
}

function resultDict() {
  let ok = 0, total = 0, errs = '';
  quiz.forEach((q, n) => {
    const userVal = typeof dictAnswers[n] === 'string' ? dictAnswers[n] : '';
    const g = alignDictation(q.full, userVal);
    ok += g.matched;
    total += g.total;
    q.bad = g.exact ? [] : [0];
    if (!g.exact) {
      errs += `<div class="err mcard"><div class="muted">Sentence #${q.num} (${g.matched}/${g.total})</div><div class="right">${esc(q.full)}</div><div class="wl"><span class="wrong">${esc(userVal || '(empty)')}</span></div>${g.missing.length ? `<div class="wl">Missing: <span class="right">${esc(g.missing.join(', '))}</span></div>` : ''}${g.extra.length ? `<div class="wl">Extra: <span class="wrong">${esc(g.extra.join(', '))}</span></div>` : ''}</div>`;
    }
  });
  result({ ok, total, errs, isDict: true });
}

/* ---------- Result ---------- */
function confetti(host) {
  if (reduced() || !host) return;
  const em = ['🎉', '✨', '⭐', '💜', '🎊', '🌟'];
  const wrap = document.createElement('div');
  wrap.className = 'confetti';
  wrap.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 26; i++) {
    const s = document.createElement('span');
    s.textContent = em[i % em.length];
    s.style.setProperty('--x', (Math.random() * 100).toFixed(1) + '%');
    s.style.setProperty('--d', (Math.random() * 0.6).toFixed(2) + 's');
    s.style.setProperty('--r', Math.round(Math.random() * 360 - 180) + 'deg');
    s.style.setProperty('--s', (0.8 + Math.random() * 0.9).toFixed(2));
    wrap.appendChild(s);
  }
  host.appendChild(wrap);
  setTimeout(() => wrap.remove(), 3200);
}

function result(pre) {
  active = false;
  stopAudio();
  scrollTopApp();
  clearSession();
  let total = 0, ok = 0, errs = '', isDict = false;
  if (pre) { total = pre.total; ok = pre.ok; errs = pre.errs; isDict = !!pre.isDict; }
  else quiz.forEach((q, n) => {
    q.bad = [];
    q.rem.forEach(i => {
      total++;
      const right = splitTok(q.tokens[i]).core, mine = (answers[n] && answers[n][i]) || '';
      if (sameAns(mine, right)) ok++;
      else { q.bad.push(i); errs += `<div class="err mcard"><div class="muted">Sentence #${q.num}</div><div class="right">${esc(right)}</div><div class="wrong">${esc(mine || '(empty)')}</div><div class="muted ctx">${esc(q.full)}</div></div>`; }
    });
  });
  const pct = percent(ok, total);
  rounds.push({ mode: mode + ' · ' + (isDict ? 'Dictation' : cfg.mode), ok, total, pct });
  recordProgress(ok, total);
  const hasBad = quiz.some(q => q.bad && q.bad.length);
  const medal = pct >= 90 ? '🏆' : pct >= 70 ? '🎉' : pct >= 40 ? '💪' : '🌱';
  app.innerHTML = `<div class="card hero"><div class="medal" aria-hidden="true">${medal}</div><div class="sub">Your score</div><div class="ring" style="--p:${pct}"><span class="score-box"><span class="score">${ok}</span><span class="score-of">out of ${total}</span></span></div><div class="sub pct">${pct}%</div><div class="actions"><button class="main" id="again" type="button">Retake quiz</button>${hasBad ? '<button class="sec" id="retry" type="button">Retry mistakes</button>' : ''}<button class="sec" id="newpdf" type="button">Choose another PDF</button></div></div><div class="card"><h2>${hasBad ? 'Mistakes' : 'No mistakes.'}</h2>${errs}</div><div class="card rounds"><h2>Rounds this session</h2>${rounds.map((r, i) => `<div><span>${i + 1}. ${esc(r.mode)}</span><span>${r.ok}/${r.total} (${r.pct}%)</span></div>`).join('')}</div>`;
  if (pct >= 80) { confetti(app.querySelector('.hero')); buzz([14, 30, 14, 30, 26]); }
  document.getElementById('again').onclick = () => startQuiz(sentences.map(s => ({ s, forced: [], dictOnly: isDict })), baseLabel);
  const rb = document.getElementById('retry');
  if (rb) rb.onclick = () => startQuiz(quiz.filter(q => q.bad && q.bad.length).map(q => ({ s: q.src, forced: isDict ? [] : q.bad, avoid: isDict ? [] : Array.from(q.rem), dictOnly: isDict })), 'Retry mistakes', true);
  document.getElementById('newpdf').onclick = () => home();
}

/* ===================== Start (+ offline support) ===================== */
home();
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { }); });
}
setTimeout(loadSharedVoice, 300);   // let the screen appear first
// Ask the browser not to clear the saved sound by itself when the phone is short of space.
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { }); } catch (e) { }
checkUpdate();
