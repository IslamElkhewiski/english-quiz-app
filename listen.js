/* English Quiz. Copyright (c) 2026 Black Stone. All rights reserved. */
/* Listen mode: plays whole PDFs hands-free (word, sentence, a pause to repeat it).
   Each PDF is joined in memory into one long track, so it keeps going without timers
   while another app is on screen. Voice files are only read, never changed, and no credit is used. */
(function () {
  const RATE = 44100, sel = new Set();
  let au = null, queue = [], pos = 0, round = 0, repeat = 'once', token = 0, url = '', ready = new Map();

  const $ = id => document.getElementById(id);
  const status = t => { if ($('lstat')) $('lstat').textContent = t; };
  const ICON = { play: 'M8 5v14l11-7z', pause: 'M7 5h4v14H7zM13 5h4v14h-4z', prev: 'M6 5h3v14H6zM20 5v14L10 12z', next: 'M15 5h3v14h-3zM4 5l10 7-10 7z', stop: 'M7 7h10v10H7z' };
  const svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;
  const bars = '<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';
  const label = () => {   // one round button plays and pauses; the bars move only while sound is on
    const b = $('lplay'), on = !!(au && !au.paused && queue.length);
    if (!b) return;
    b.innerHTML = svg(on ? 'pause' : 'play');
    b.setAttribute('aria-label', on ? 'Pause' : 'Play');
    $('ldeck').classList.toggle('on', on);
  };

  function wav(parts) {
    const n = parts.reduce((s, p) => s + p.length, 0), v = new DataView(new ArrayBuffer(44 + n * 2));
    const text = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
    text(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); text(8, 'WAVEfmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, RATE, true); v.setUint32(28, RATE * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    text(36, 'data'); v.setUint32(40, n * 2, true);
    let o = 44;
    parts.forEach(p => p.forEach(x => { v.setInt16(o, Math.max(-1, Math.min(1, x)) * 32767, true); o += 2; }));
    return new Blob([v.buffer], { type: 'audio/wav' });
  }
  const quiet = sec => new Float32Array(Math.round(sec * RATE));

  // A clip saved on this phone for your voice (includes Fix voice), else the published one. Never calls ElevenLabs.
  // Joins clips into one track: [{ blob, gap(seconds of clip) }] -> { blob, starts (seconds) }.
  window.joinTrack = async items => {
    const ctx = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, RATE), parts = [], starts = [];
    let n = 0;
    for (const it of items) {
      const buf = await it.blob.arrayBuffer();
      const d = await new Promise((ok, no) => ctx.decodeAudioData(buf, a => ok(a.getChannelData(0)), no));
      const q = quiet(it.gap(d.length / RATE));
      starts.push(n / RATE); parts.push(d, q); n += d.length + q.length;
    }
    return { blob: wav(parts), starts };
  };
  window.silentTrack = () => wav([quiet(0.2)]);

  const clip = async t => (elevenOn() && await localBlob(elevenCfg().voice, t)) || sharedBlob(t);

  async function build(i) {
    if (!sharedVoice || voiceLoading) await loadSharedVoice();
    const ctx = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, RATE);
    const decode = async b => {
      const buf = await b.arrayBuffer();
      return new Promise((ok, no) => ctx.decodeAudioData(buf, a => ok(a.getChannelData(0)), no));
    };
    const parts = [];
    let missing = 0;
    for (const s of LIBRARY[i].sentences) {
      const w = WORDS[s.n];
      for (const [t, isWord] of [[w && phraseText(w[0]), true], [s.t, false]]) {
        if (!t) continue;
        const b = await clip(t);
        if (!b) { missing++; continue; }
        const d = await decode(b);
        parts.push(d, quiet(isWord ? 0.8 : d.length / RATE + 1.5));   // after the sentence: time to repeat it
      }
    }
    return { blob: parts.length ? wav(parts) : null, missing };
  }
  function prepare(i) {
    if (!ready.has(i)) ready.set(i, build(i).catch(e => { ready.delete(i); throw e; }));
    return ready.get(i);
  }
  // Which file comes after the current one: [position, round], or null at the end.
  function after() {
    if (pos + 1 < queue.length) return [pos + 1, round];
    if (repeat === 'always' || (repeat === 'twice' && round === 0)) return [0, round + 1];
    return null;
  }

  async function playAt(p, r, tok, skipped = 0) {
    pos = p; round = r;
    const i = queue[pos], name = LIBRARY[i].name;
    status('Preparing ' + name + '…');
    let t;
    try { t = await prepare(i); } catch (e) { if (tok === token) status('Could not prepare the sound. Tap Play to try again.'); return; }
    if (tok !== token) return;
    const nx = after();
    if (!t.blob) {
      if (nx && skipped < queue.length) return playAt(nx[0], nx[1], tok, skipped + 1);
      stop(); status('No saved voice for this choice. Use App voice → Make voice file first.'); return;
    }
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(t.blob);
    au.src = url;
    au.defaultPlaybackRate = au.playbackRate = voiceCfg.rate;
    status((pos + 1) + ' / ' + queue.length + ' · ' + name + (t.missing ? ' · ' + t.missing + ' clip(s) without voice were skipped' : ''));
    if ('mediaSession' in navigator && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: name, artist: 'English Quiz' });
    au.play().catch(() => { if (tok === token) label(); });
    // keep only this file and the next one in memory, and get the next one ready early
    [...ready.keys()].forEach(k => { if (k !== i && !(nx && k === queue[nx[0]])) ready.delete(k); });
    if (nx) prepare(queue[nx[0]]).catch(() => { });
  }

  function start() {
    if (!sel.size) { status('Choose at least one PDF.'); return; }
    stop(); stopAudio();
    queue = [...sel].sort((a, b) => a - b);
    controls();
    if (!au) {
      au = new Audio();
      au.onended = () => {
        if (!queue.length || au.src !== url) return;
        const nx = after();
        if (nx) playAt(nx[0], nx[1], token); else { stop(); status('Finished.'); }
      };
      au.onplay = au.onpause = label;
    }
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
    // iPhone only lets sound start from a tap: play a moment of silence now, the real track follows
    const first = URL.createObjectURL(wav([quiet(0.2)]));
    au.src = first; au.play().catch(() => { });
    playAt(0, 0, token);
  }
  function stop() {
    token++; queue = []; ready.clear();
    if (au) au.pause();
    try { if (navigator.audioSession) navigator.audioSession.type = 'auto'; } catch (e) { }
    label(); status(sel.size ? sel.size + ' PDF(s) selected' : 'Choose PDFs below.');
  }
  function toggle() { if (!au || !queue.length) return; if (au.paused) au.play().catch(() => { }); else au.pause(); }
  function skip(step) {
    if (!queue.length) return;
    au.pause(); token++;
    playAt((pos + step + queue.length) % queue.length, round, token);
  }
  function controls() {   // lock screen buttons; set on every start because the dialogue uses them too
    if (!('mediaSession' in navigator)) return;
    const on = (a, f) => { try { navigator.mediaSession.setActionHandler(a, f); } catch (e) { } };
    on('play', toggle); on('pause', toggle); on('nexttrack', () => skip(1)); on('previoustrack', () => skip(-1));
  }
  window.stopListen = stop;

  window.showListen = function () {
    stop(); stopAudio(); scrollTopApp();
    const btn = (id, cls, icon, name) => `<button class="${cls}" type="button" id="${id}" aria-label="${name}">${svg(icon)}</button>`;
    const rep = [['once', 'Once'], ['twice', 'Twice'], ['always', 'Non-stop']].map(([v, t]) => `<button class="seg-b" type="button" data-rep="${v}" aria-pressed="${repeat === v}">${t}</button>`).join('');
    app.innerHTML = `<div class="card deck" id="ldeck"><h2>Listen mode</h2>${bars}<p id="lstat" role="status">Choose PDFs below, then press play before you drive.</p><div class="transport">${btn('lprev', 'sec round', 'prev', 'Previous PDF')}${btn('lplay', 'round big', 'play', 'Play')}${btn('lnext', 'sec round', 'next', 'Next PDF')}${btn('lstop', 'sec round', 'stop', 'Stop')}</div><div class="seg" role="group" aria-label="Repeat">${rep}</div></div><div class="card"><div class="review-toolbar"><button class="sec ico" type="button" id="lall">Select all</button><button class="sec ico" type="button" id="lnone">Clear</button></div><div class="picklist">${LIBRARY.map((e, i) => `<label class="pick"><input type="checkbox" data-l="${i}"${sel.has(i) ? ' checked' : ''}><span class="tick">✓</span><span>${esc(e.name)}</span></label>`).join('')}</div><div class="actions"><button class="sec" type="button" id="lback">Back</button></div></div>`;
    const boxes = () => app.querySelectorAll('[data-l]');
    boxes().forEach(c => c.onchange = () => { if (c.checked) sel.add(+c.dataset.l); else sel.delete(+c.dataset.l); stop(); });
    app.querySelectorAll('[data-rep]').forEach(b => b.onclick = () => {
      repeat = b.dataset.rep;
      app.querySelectorAll('[data-rep]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    });
    $('lall').onclick = () => { boxes().forEach(c => { c.checked = true; sel.add(+c.dataset.l); }); stop(); };
    $('lnone').onclick = () => { boxes().forEach(c => { c.checked = false; }); sel.clear(); stop(); };
    $('lplay').onclick = () => queue.length ? toggle() : start(); $('lstop').onclick = stop;
    $('lprev').onclick = () => skip(-1); $('lnext').onclick = () => skip(1);
    $('lback').onclick = () => { stop(); home(); };
  };
})();
