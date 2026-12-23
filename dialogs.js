/* Dialogues: one connected story for every 10 files. Add the next one to DIALOGS. [brackets] = blank. */
const DIALOGS = [{ title: 'Files 01–10 · A busy day', lines: [
['Maya','Hi, Sam! You look [sleepy]. Did you [wake up] late?','أهلًا يا سام! شكلك نعسان. صحيت متأخر؟'],
['Sam','Yes. My [alarm] clock rang, but I stayed in [bed].','أيوه. المنبه رن بس فضلت في السرير.'],
['Maya','Did you still take a [shower]?','برضه أخدت دش؟'],
['Sam','A [quick] one. Then I [got dressed] and made some [coffee].','دش سريع. وبعدين لبست وعملت قهوة.'],
['Maya','Good. What is on your [schedule] [today]?','كويس. إيه جدولك النهارده؟'],
['Sam','I have a [delivery] at ten and an [appointment] at two.','عندي توصيلة الساعة عشرة وميعاد الساعة اتنين.'],
['Maya','Do you have the [address]?','معاك العنوان؟'],
['Sam','Yes, and the [phone number]. But I [need help] with the [directions].','أيوه، ورقم التليفون. بس محتاج مساعدة في الاتجاهات.'],
['Maya','There is a lot of [traffic], so there may be a [delay].','الزحمة كتير، فممكن يبقى فيه تأخير.'],
['Sam','Then I will send the customer an [update].','يبقى هبعت للعميل تحديث.'],
['Maya','Is your car okay? Do you need a [gas station]?','عربيتك تمام؟ محتاج بنزينة؟'],
['Sam','Yes. I also need a [parking spot] near the building.','أيوه. ومحتاج كمان مكان ركن جنب المبنى.'],
['Maya','Do not forget your [driver\'s license] and [insurance].','ما تنساش رخصتك والتأمين.'],
['Sam','I have them. After work, I will go to the [grocery store].','معايا. بعد الشغل هروح محل البقالة.'],
['Maya','Keep the [receipt]. You may need a [refund].','خلي الإيصال. ممكن تحتاج ترجع فلوسك.'],
['Sam','Good idea. Is the bill [due date] [tomorrow]?','فكرة كويسة. ميعاد دفع الفاتورة بكرة؟'],
['Maya','Yes. It is [urgent], so I will send you a [reminder].','أيوه. الموضوع مستعجل، فهبعت لك تذكير.'],
['Sam','[Thank you]! Can we [catch up] in a café tonight?','شكرًا! نتقابل ندردش في كافيه بالليل؟'],
['Maya','Sure. Please [confirm] the time after your [shift].','أكيد. أكد لي الميعاد بعد ورديتك.'],
]}];
(function () {
  const clean = t => String(t).toLowerCase().replace(/[^a-z0-9]/g, '');
  const plain = t => t.replace(/[\[\]]/g, '');
  let box, mode, d, run = 0;
  const el = (tag, props, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const btn = (label, fn) => el('button', { type: 'button', className: 'sec ico', textContent: label, onclick: fn });
  const halt = () => { run++; stopAudio(); if (window.speechSynthesis) speechSynthesis.cancel(); };
  const busy = () => !getAu().paused || (window.speechSynthesis && speechSynthesis.speaking);
  async function playAll() {
    halt(); const mine = run, wait = ms => new Promise(r => setTimeout(r, ms));
    for (const l of d.lines) {
      say(plain(l[1]));
      for (let i = 0; i < 30 && !busy() && run === mine; i++) await wait(200);   // wait for it to start
      while (busy() && run === mine) await wait(200);
      await wait(400);
      if (run !== mine) return;
    }
  }
  function draw() {
    halt();
    const bar = el('div', { className: 'row' }, ...['Read', 'Listen', 'Fill blanks'].map(m => btn((m === mode ? '● ' : '') + m, () => { mode = m; draw(); })), btn('Close', () => { halt(); box.remove(); }));
    const body = el('div', {}), score = el('b', {});
    d.lines.forEach(([who, en, ar], i) => {
      const line = el('p', { dir: 'ltr' }, el('b', { textContent: who + ': ' }));
      const text = el('span', {});
      if (mode === 'Fill blanks') en.split(/(\[[^\]]+\])/).forEach(part => {
        if (part[0] !== '[') return text.append(part);
        const a = part.slice(1, -1), inp = el('input', { className: 'blank', autocapitalize: 'off' });
        inp.dataset.a = a; inp.style.width = Math.max(4, a.length + 2) + 'ch'; text.append(inp);
      });
      else { text.textContent = plain(en); if (mode === 'Listen') text.hidden = true; }
      const tr = el('div', { textContent: ar, dir: 'rtl', hidden: true, className: 'muted' });
      line.append(text, el('br', {}), btn('🔊', () => { halt(); say(plain(en)); }), ' ', btn('عربي', () => { tr.hidden = !tr.hidden; }));
      if (mode === 'Listen') line.append(' ', btn('Show text', () => { text.hidden = !text.hidden; }));
      body.append(line, tr);
    });
    const foot = el('div', { className: 'row' });
    if (mode === 'Fill blanks') foot.append(btn('Check', () => {
      const all = [...body.querySelectorAll('input')]; let ok = 0;
      all.forEach(x => { const good = clean(x.value) === clean(x.dataset.a); ok += good; x.style.background = good ? '#1f9d5533' : '#d6334433'; x.placeholder = x.dataset.a; if (!good) x.title = x.dataset.a; if (!good && x.value) x.value += ' → ' + x.dataset.a; else if (!good) x.value = '→ ' + x.dataset.a; x.style.width = x.value.length + 2 + 'ch'; x.readOnly = true; });
      score.textContent = ok + ' / ' + all.length;
    }), score, btn('Try again', draw));
    else foot.append(btn('▶ Play all', playAll), btn('■ Stop', halt));
    box.replaceChildren(el('h2', { textContent: d.title }), bar, foot, body);
  }
  const open = btn('💬', () => {
    d = DIALOGS[0]; mode = 'Read';
    box = el('div', { id: 'dlg' });
    box.style.cssText = 'position:fixed;inset:0;z-index:60;overflow:auto;background:var(--bg,#fff);background-color:Canvas;color:CanvasText;padding:calc(16px + env(safe-area-inset-top,0px)) 16px calc(40px + env(safe-area-inset-bottom,0px))';
    document.body.append(box); draw();
  });
  open.setAttribute('aria-label', 'Dialogue practice'); open.textContent = '💬 Dialogue';
  document.querySelector('.top-actions').prepend(open);
})();
