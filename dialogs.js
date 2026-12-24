/* Dialogues (files 01–10), one per level. Each turn: [speaker, [english, arabic], …] */
const DIALOGS = {
Beginner: { title: 'A simple morning', turns: [
['Maya',['Good morning, Sam!','صباح الخير يا سام!'],['Did you wake up early today?','صحيت بدري النهارده؟']],
['Sam',['No, I did not.','لا، ما صحيتش بدري.'],['My alarm clock rang, but I stayed in bed.','المنبه رن بس فضلت في السرير.']],
['Maya',['Are you still sleepy?','لسه نعسان؟']],
['Sam',['A little.','شوية.'],['I will take a quick shower.','هاخد دش سريع.'],['Water wakes me up.','المية بتفوقني.']],
['Maya',['Good idea.','فكرة كويسة.'],['I will make some warm coffee.','هعمل قهوة دافية.']],
['Sam',['Thank you!','شكرًا!'],['Can I have some toast too?','ممكن توست كمان؟']],
['Maya',['Sure.','أكيد.'],['The toast is in the kitchen.','التوست في المطبخ.'],['Did you make your bed?','رتبت سريرك؟']],
['Sam',['Yes, I did.','أيوه رتبته.'],['My room looks tidy now.','أوضتي بقت مترتبة.']],
['Maya',['What will you do today?','هتعمل إيه النهارده؟']],
['Sam',['I will go to the grocery store.','هروح محل البقالة.'],['We need rice, soup and vegetables.','محتاجين رز وشوربة وخضار.']],
['Maya',['Do you have cash or a card?','معاك كاش ولا كارت؟']],
['Sam',['I have a card.','معايا كارت.'],['I will keep the receipt.','هحتفظ بالإيصال.']],
['Maya',['Great.','عظيم.'],['See you tonight!','أشوفك بالليل!']],
]},
Intermediate: { title: 'A delivery day', turns: [
['Sam',['Excuse me, Maya, I need help with my schedule.','لو سمحتي يا مايا، محتاج مساعدة في جدولي.'],['I have a delivery at ten and an appointment at two.','عندي توصيلة الساعة عشرة وميعاد الساعة اتنين.']],
['Maya',['Do you have the address and the phone number?','معاك العنوان ورقم التليفون؟']],
['Sam',['I have the address, but the directions are not clear.','معايا العنوان بس الاتجاهات مش واضحة.'],['Also, the traffic is terrible this morning.','وكمان الزحمة وحشة جدًا الصبح ده.']],
['Maya',['Then there may be a delay.','يبقى ممكن يحصل تأخير.'],['You should send the customer an update before you leave.','المفروض تبعت للعميل تحديث قبل ما تمشي.']],
['Sam',['Good point.','عندك حق.'],['I will also check the tracking number and ask for a signature.','وكمان هراجع رقم التتبع وأطلب توقيع.']],
['Maya',['Is your car ready for the trip?','عربيتك جاهزة للمشوار؟']],
['Sam',['Almost.','تقريبًا.'],['I need to stop at a gas station and find a parking spot near the building.','محتاج أقف في بنزينة وألاقي ركنة قريبة من المبنى.']],
['Maya',['Do not forget your driver\'s license and your insurance.','ما تنساش رخصتك والتأمين.'],['Last week you left them at home.','الأسبوع اللي فات سيبتهم في البيت.']],
['Sam',['I remember.','فاكر.'],['This time they are in my bag.','المرة دي هما في شنطتي.']],
['Maya',['What if the customer is not available?','ولو العميل مش موجود؟']],
['Sam',['I will call him and reschedule the delivery.','هكلمه وأحدد ميعاد تاني للتوصيلة.'],['It is the company policy.','دي سياسة الشركة.']],
['Maya',['Great.','تمام.'],['Call me when you finish, and we can catch up in a café.','كلمني لما تخلص ونتقابل ندردش في كافيه.']],
]},
Advanced: { title: 'An urgent problem at work', turns: [
['Maya',['Sam, have you seen the notice from the manager?','سام، شفت الإشعار اللي من المدير؟'],['There is an urgent issue with yesterday\'s delivery.','فيه مشكلة مستعجلة في توصيلة امبارح.']],
['Sam',['Not yet.','لسه لأ.'],['I assumed everything had gone smoothly because the customer did not complain.','افترضت إن كله مشي تمام لأن العميل ما اشتكاش.']],
['Maya',['Apparently, he submitted an inquiry this morning and requested a refund.','الظاهر إنه بعت استفسار الصبح وطلب استرداد فلوسه.'],['According to him, the package arrived damaged.','وهو بيقول إن الطرد وصل متضرر.']],
['Sam',['That is strange.','غريبة.'],['I took a photo of it and received a signature, so I have proof.','أنا صورته وأخدت توقيع، يعني معايا إثبات.']],
['Maya',['Excellent.','ممتاز.'],['Please attach every document and confirm the total amount on the receipt.','لو سمحت أرفق كل المستندات وأكد المبلغ الإجمالي في الإيصال.']],
['Sam',['I can do that after my shift.','أقدر أعمل كده بعد ورديتي.'],['Is there a deadline?','فيه آخر ميعاد؟']],
['Maya',['Unfortunately, it is due today.','للأسف آخره النهارده.'],['If we miss it, the company may charge an extra fee.','ولو فاتنا، الشركة ممكن تحسب رسوم زيادة.']],
['Sam',['In that case, it becomes my top priority.','في الحالة دي تبقى أول أولوياتي.'],['I will postpone the maintenance appointment until tomorrow.','هأجل ميعاد الصيانة لبكرة.']],
['Maya',['Make sure you follow the procedure.','اتأكد إنك ماشي على الإجراء.'],['Last time, we lost a case because one detail was missing.','المرة اللي فاتت خسرنا شكوى عشان تفصيلة واحدة كانت ناقصة.']],
['Sam',['I will double-check the instructions and ask for feedback before I send the report.','هراجع التعليمات تاني وأطلب رأيك قبل ما أبعت التقرير.']],
['Maya',['That would improve our performance and save us a lot of time.','ده هيحسن أداءنا ويوفر علينا وقت كتير.'],['I will send you a reminder at five.','هبعت لك تذكير الساعة خمسة.']],
['Sam',['I appreciate your assistance.','مقدر مساعدتك.'],['Without you, I would have missed it completely.','من غيرك كان هيفوتني خالص.']],
]}};
const GLOSS = {"sam": "سام", "rang": "رنّ", "idea": "فكرة", "too": "كمان", "maya": "مايا", "ten": "عشرة", "clear": "واضح", "terrible": "وحش جدًا", "send": "يبعت", "point": "نقطة", "trip": "مشوار", "almost": "تقريبًا", "find": "يلاقي", "forget": "ينسى", "remember": "يفتكر", "company": "شركة", "caf": "كافيه", "café": "كافيه", "seen": "شاف", "yet": "لسه", "assumed": "افترضت", "smoothly": "بسلاسة", "complain": "يشتكي", "apparently": "الظاهر", "submitted": "قدّم", "requested": "طلب", "according": "حسب كلام", "arrived": "وصل", "damaged": "متضرر", "strange": "غريب", "photo": "صورة", "received": "استلمت", "excellent": "ممتاز", "please": "لو سمحت", "attach": "يرفق", "unfortunately": "للأسف", "becomes": "بيبقى", "postpone": "يأجل", "until": "لحد", "lost": "خسرنا", "detail": "تفصيلة", "double-check": "يراجع تاني", "report": "تقرير", "improve": "يحسّن", "lot": "كتير", "completely": "خالص"};
(function () {
  const $ = (tag, cls, ...kids) => { const n = document.createElement(tag); n.className = cls; n.append(...kids); return n; };
  const btn = (label, fn, cls) => { const b = $('button', cls || '', label); b.type = 'button'; b.onclick = fn; return b; };
  const norm = t => String(t).toLowerCase().replace(/[^a-z0-9]/g, '');
  const SKIP = new Set('the and you are was but for not did had has this that with your his him our its will can may'.split(' '));
  const meaning = w => { const k = w.toLowerCase().replace(/’/g, "'"); if (GLOSS[k]) return GLOSS[k]; const m = lookupWordAr(k); return m.startsWith('كلمة (') ? 'مفيش معنى محفوظ' : m; };
  let box, level = 'Beginner', run = 0, pop, role = false;
  const lastPick = {}, done = new Set();
  const SCENE = { Beginner: ['🌅', 'The kitchen, 7:00 in the morning', '#f59e0b,#ec4899'], Intermediate: ['🚚', 'On the road, before a delivery', '#0ea5e9,#4f46e5'], Advanced: ['🚨', 'At work: a customer wants a refund', '#7c3aed,#be123c'] };
  const star = en => { done.add(en); const m = box.querySelector('.meter'), all = DIALOGS[level].turns.flatMap(t => t.slice(1)), n = all.filter(x => done.has(x[0])).length;
    if (m) { m.firstChild.style.width = n / all.length * 100 + '%'; m.nextSibling.textContent = '⭐ ' + n + ' / ' + all.length + (n === all.length ? ' · Scene complete 🎉' : ''); }
    box.querySelectorAll('.s').forEach(x => x.classList.toggle('won', done.has(x.dataset.en))); };
  const halt = () => { run++; stopAudio(); if (window.speechSynthesis) speechSynthesis.cancel(); if (box) box.querySelectorAll('.playing').forEach(x => x.classList.remove('playing')); };
  const busy = () => !getAu().paused || !!(window.speechSynthesis && speechSynthesis.speaking);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function play(list, times = 1) {          // list of [element, english]
    halt(); const mine = run;
    for (const [node, en] of list) for (let t = 0; t < times; t++) {
      node.classList.add('playing'); node.scrollIntoView({ block: 'nearest' });
      speak(en, whoOf(node));
      for (let i = 0; i < 75 && !busy() && run === mine; i++) await wait(200);
      while (busy() && run === mine) await wait(150);
      if (run !== mine) return;
      await wait(times > 1 ? 1500 : 250); node.classList.remove('playing');
      if (run !== mine) return;
    }
  }
  async function acting(all) {
    halt(); const mine = run;
    for (const [node, en] of all) {
      node.classList.add('playing'); node.scrollIntoView({ block: 'center' });
      if (node.closest('.turn').classList.contains('b')) await wait(1500 + en.split(' ').length * 550);   // your turn
      else { speak(en, 'Maya'); for (let i = 0; i < 75 && !busy() && run === mine; i++) await wait(200); while (busy() && run === mine) await wait(150); }
      if (run !== mine) return;
      node.classList.remove('playing', 'hide2');
    }
  }
  const VK = 'sentencequiz-dlg-voices';
  const picked = () => { try { return JSON.parse(localStorage.getItem(VK)) || {}; } catch (e) { return {}; } };
  const keep = (who, id) => { try { localStorage.setItem(VK, JSON.stringify({ ...picked(), [who]: id })); } catch (e) { } };
  function phone(text, who) {          // no ElevenLabs: two phone voices, different pitch
    if (!window.speechSynthesis) return;
    const en = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)), u = new SpeechSynthesisUtterance(text);
    const v = en.find(x => (who === 'Maya' ? /samantha|female|zira|jenny|aria/i : /daniel|\bmale|david|guy|alex|fred/i).test(x.name)) || en[who === 'Maya' ? 0 : 1] || en[0];
    if (v) u.voice = v;
    u.lang = 'en-US'; u.pitch = who === 'Maya' ? 1.2 : 0.8; u.rate = voiceCfg.rate || 1;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }
  function speak(text, who) {
    const id = picked()[who];
    if (id && elevenCfg().key) elevenSay(text, () => phone(text, who), id);
    else if (elevenOn()) say(text);
    else phone(text, who);
  }
  const whoOf = node => node.closest('.turn').classList.contains('b') ? 'Sam' : 'Maya';
  function menu(label, items) {        // rounded drop-down list
    const list = $('div', 'list'); list.hidden = true;
    const head = btn(label + ' ▾', () => { list.hidden = !list.hidden; });
    items.forEach(([text, fn]) => list.append(btn(text, () => { list.hidden = true; fn(head); })));
    return $('div', 'menu', head, list);
  }
  async function voices(area) {
    if (area.childNodes.length) return area.replaceChildren();
    const key = elevenCfg().key;
    if (!key) return area.replaceChildren($('small', '', 'Add your ElevenLabs key in Settings > App voice first. Now using two phone voices.'));
    let list = [], note = '';
    try { const r = await fetch(ELEVEN_API + 'voices', { headers: { 'xi-api-key': key } }); if (!r.ok) throw new Error(r.status); list = (await r.json()).voices; }
    catch (e) { note = 'Could not load the list (' + e.message + '). Paste a Voice ID from ElevenLabs instead.'; }
    area.replaceChildren($('small', '', note));
    ['Maya', 'Sam'].forEach(who => {
      const id = picked()[who], cur = list.find(v => v.voice_id === id);
      if (list.length) area.append(menu(who + ': ' + (cur ? cur.name : 'choose voice'), list.map(v => [v.name, head => { keep(who, v.voice_id); head.textContent = who + ': ' + v.name + ' ▾'; speak('Hi, I am ' + who + '.', who); }])));
      else { const i = $('input', ''); i.placeholder = who + ' Voice ID'; i.value = id || ''; i.onchange = () => { keep(who, i.value.trim()); speak('Hi, I am ' + who + '.', who); }; area.append(i); }
    });
  }
  function word(w, node) {
    const span = $('span', 'w', w);
    span.onclick = e => {
      if (!node) return;
      if (node.classList.contains('open')) e.stopPropagation(); else return;
      if (pop) pop.remove();
      const clean = w.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, '');
      pop = $('span', 'word-pop', $('span', 'word-pop-ar', meaning(clean))); pop.dir = 'rtl';
      span.append(pop); halt(); sayWord(clean);
      const r = pop.getBoundingClientRect(), dx = r.left < 8 ? 8 - r.left : r.right > innerWidth - 8 ? innerWidth - 8 - r.right : 0;
      if (dx) { pop.style.marginLeft = dx + 'px'; pop.style.setProperty('--arrow-x', 'calc(50% - ' + dx + 'px)'); } setTimeout(() => pop && pop.remove(), 2500);
    };
    return span;
  }
  function blanks(en, n) {
    const parts = en.split(' '), pool = parts.map((p, i) => i).filter(i => { const w = norm(parts[i]); return w.length >= 3 && !SKIP.has(w); });
    let pick, key, tries = 0;
    do { pick = shuffle(pool.slice()).slice(0, n); key = pick.slice().sort().join(); } while (key === lastPick[en] && ++tries < 20);
    lastPick[en] = key;
    const chosen = new Set(pick), inputs = [], line = $('div', 'en');
    parts.forEach((p, i) => {
      if (!chosen.has(i)) return line.append(p + ' ');
      const [, a, core, z] = p.match(/^([^A-Za-z0-9]*)(.*?)([^A-Za-z0-9]*)$/);
      const inp = $('input', ''); inp.style.width = core.length + 3 + 'ch'; inp.autocapitalize = 'off'; inp.dataset.a = core;
      inputs.push(inp); line.append(a, inp, z + ' ');
    });
    const res = $('div', 'res');
    const check = btn('Check', () => {
      let ok = 0; inputs.forEach(x => { const good = norm(x.value) === norm(x.dataset.a); ok += good; x.className = good ? 'ok' : 'no'; });
      if (ok === inputs.length) star(en);
      res.textContent = ok + ' / ' + inputs.length + (ok < inputs.length ? ' · ' + inputs.map(x => x.dataset.a).join(', ') : ' ✓');
    }, 'go');
    return $('div', '', line, check, res);
  }
  function panel(en, ar, sent) {
    const area = $('div', ''), tr = $('div', 'ar', ar); tr.dir = 'rtl';
    const dictation = () => {
      const t = $('textarea', ''); t.rows = 2; t.placeholder = 'Write what you hear…'; t.autocapitalize = 'off'; t.spellcheck = false;
      const res = $('div', 'res');
      area.replaceChildren(t, btn('▶ Hear 3 times', () => play([[sent, en]], 3), 'go'), btn('Check', () => {
        const good = norm(t.value) === norm(en); t.className = good ? 'ok' : 'no';
        const got = t.value.split(/\s+/).map(norm), miss = en.split(' ').filter(w => !got.includes(norm(w)));
        if (good) star(en);
        res.textContent = good ? '✓ صح' : en + (miss.length ? '  (ناقص: ' + miss.join(' ') + ')' : '  (راجع الترتيب أو الزيادة)');
      }, 'go'), res);
      sent.classList.add('hide'); play([[sent, en]], 2);
    };
    const listen = btn('🔊 Listen', () => play([[sent, en]])); listen.dataset.say = '1';   // lets "Fix voice" appear beside it
    const back = () => btn('← Back to dialogue', () => { halt(); sent.classList.remove('open', 'hide'); box_.remove(); sent.scrollIntoView({ block: 'center' }); }, 'back');
    const tools = $('div', 'tools', listen, btn('✍️ Write', () => { dictation(); area.append(back()); }),
      menu('🧩 Fill blanks', [1, 2, 3].map(n => [n + (n > 1 ? ' words' : ' word'), () => { halt(); sent.classList.add('hide'); area.replaceChildren(blanks(en, n), back()); }])));
    const box_ = $('div', 'panel', tr, tools, area);
    return box_;
  }
  function draw() {
    halt();
    const all = [], body = $('div', 'paper');
    DIALOGS[level].turns.forEach(([who, ...list]) => {
      const text = $('div', 'text'), turn = $('div', 'turn ' + (who === 'Maya' ? 'a' : 'b'), $('div', 'who', (who === 'Maya' ? '👩 ' : '👨 ') + who), text);
      list.forEach(([en, ar]) => {
        const sent = $('span', 's' + (role && who === 'Sam' ? ' hide2' : '')); sent.dataset.en = en; en.split(' ').forEach(w => sent.append(word(w, sent), ' '));
        all.push([sent, en]); text.append(sent);
        sent.onclick = () => {
          const was = sent.classList.contains('open');
          body.querySelectorAll('.panel').forEach(p => p.remove()); body.querySelectorAll('.s').forEach(s => s.classList.remove('open', 'hide')); halt();
          if (!was) { sent.classList.add('open'); turn.append(panel(en, ar, sent)); }
        };
      });
      if (role && who === 'Sam') turn.append(btn('👀 Show my line', () => text.querySelectorAll('.s').forEach(x => x.classList.remove('hide2'))));
      body.append(turn);
    });
    const tabs = $('div', 'tabs', ...Object.keys(DIALOGS).map(l => btn(l, () => { level = l; draw(); }, l === level ? 'on' : '')));
    const head = $('div', 'head', $('div', 'top', $('div', '', $('h2', '', DIALOGS[level].title), $('small', '', 'Topics from files 01–10')), btn('✕', () => { halt(); box.remove(); })), tabs,
      $('div', 'tools', btn('▶ Play all', () => role ? acting(all) : play(all), 'go'), btn('■ Stop', halt), btn('🎙 Voices', () => voices(box.querySelector('.vbox'))), btn(role ? '🎭 Role-play: on' : '🎭 Be Sam', () => { role = !role; draw(); }, role ? 'on' : '')), $('small', '', 'Tap a sentence for tools. Tap a word in it for its meaning.'));
    const [icon, place, colors] = SCENE[level], cover = $('div', 'cover', $('div', 'icon', icon), $('b', '', place));
    cover.style.background = 'linear-gradient(135deg,' + colors + ')';
    head.append($('div', 'vbox'), cover, $('div', 'meter', $('i', '')), $('small', '', ''));
    box.replaceChildren(head, body); box.scrollTop = 0; star('');
  }
  const css = document.createElement('style');
  css.textContent = `#dlg{--bg:#f6f7fb;--card:#fff;--ink:#1c1e33;--soft:#6b6f8a;--line:#e3e5f0;--acc:#4f46e5;--hi:#ecebff;position:fixed;inset:0;z-index:60;overflow:auto;background:var(--bg);color:var(--ink);padding:env(safe-area-inset-top,0px) 14px calc(40px + env(safe-area-inset-bottom,0px))}
#dlg.dk{--bg:#0f1020;--card:#191a2e;--ink:#eef0ff;--soft:#9da1c2;--line:#2c2e4a;--acc:#8b8dff;--hi:#2a2b52}
#dlg .head,#dlg .paper{max-width:680px;margin:0 auto}#dlg .head{padding:12px 0}#dlg .top{display:flex;justify-content:space-between;align-items:center}#dlg h2{margin:0;font-size:20px;color:var(--ink);text-transform:none;letter-spacing:0}
#dlg button{font:600 14px Inter,sans-serif;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:999px;padding:8px 14px;box-shadow:none;width:auto;min-height:0;margin:0;cursor:pointer}
#dlg button.on,#dlg button.go{background:var(--acc);color:#fff;border-color:var(--acc)}#dlg .tabs,#dlg .tools{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}#dlg small{color:var(--soft)}
#dlg .paper{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:6px 16px;direction:ltr;text-align:left}#dlg .turn{padding:12px 0;border-bottom:1px solid var(--line)}#dlg .turn:last-child{border:0}
#dlg .who{font-weight:800;font-size:13px;color:var(--acc)}#dlg .b .who{color:#0d9488}#dlg .text,#dlg .en{font-size:19px;line-height:1.9}
#dlg .s{border-radius:6px;cursor:pointer;padding:2px 0}#dlg .s.open,#dlg .s.playing{background:var(--hi)}#dlg .s.hide{filter:blur(6px);user-select:none;pointer-events:none}#dlg .w{position:relative}
#dlg .pop{position:absolute;bottom:100%;left:0;z-index:2;white-space:nowrap;background:var(--ink);color:var(--bg);font-size:14px;line-height:1.4;padding:5px 10px;border-radius:8px;direction:rtl}
#dlg .panel{background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:12px;margin-top:8px}#dlg .ar{font:600 17px Cairo,sans-serif;text-align:right}
#dlg input,#dlg textarea{font:600 17px Inter,sans-serif;color:var(--ink);background:var(--card);border:2px solid var(--line);border-radius:10px;padding:4px 8px;margin:0 2px;max-width:100%}#dlg textarea{width:100%;box-sizing:border-box;margin:0 0 8px}
#dlg .ok{border-color:#16a34a}#dlg .no{border-color:#dc2626}#dlg button.go{margin:4px 6px 0 0}#dlg .res{margin-top:8px;font-weight:600}`;
  css.textContent += `#dlg .cover{display:flex;align-items:center;gap:12px;color:#fff;border-radius:18px;padding:14px 16px;margin:10px 0}#dlg .icon{font-size:34px}
#dlg .meter{height:8px;background:var(--line);border-radius:9px;overflow:hidden;margin:8px 0 4px}#dlg .meter i{display:block;height:100%;width:0;background:#f59e0b;transition:width .4s}
#dlg .paper{background:none;border:0;padding:0}#dlg .turn{background:var(--card);border:1px solid var(--line);border-radius:18px 18px 18px 4px;padding:10px 14px;margin:0 24px 10px 0}#dlg .turn:last-child{border:1px solid var(--line)}
#dlg .turn.b{border-radius:18px 18px 4px 18px;margin:0 0 10px 24px;background:var(--hi)}#dlg .b .s.open,#dlg .b .s.playing{background:var(--card)}
#dlg .s.won{text-decoration:underline 2px #f59e0b;text-underline-offset:5px}#dlg .s.hide2{filter:blur(6px)}`;
  css.textContent += `#dlg .menu{position:relative;display:inline-block}#dlg .list{position:absolute;top:calc(100% + 6px);left:0;z-index:5;min-width:170px;max-height:260px;overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:6px;box-shadow:0 12px 30px #0003}
#dlg .list[hidden]{display:none}#dlg .list button{display:block;width:100%;text-align:left;border:0;border-radius:12px}#dlg .vbox{display:flex;flex-wrap:wrap;gap:8px}#dlg .vbox:not(:empty){margin:8px 0}#dlg button.back{display:block;margin-top:12px}
#dlg .w .word-pop{position:absolute;top:auto;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);display:inline-flex;white-space:nowrap;max-width:none}`;
  document.head.append(css);
  const open = btn('💬 Dialogue', () => {
    box = $('div', document.documentElement.dataset.theme === 'dark' ? 'dk' : ''); box.id = 'dlg';
    document.body.append(box); draw();
  }, 'sec ico');
  document.querySelector('.top-actions').prepend(open);
})();
