// Saved PDFs. Each entry holds the sentences and their Arabic translations (n = sentence number).
const LIBRARY = [
  {
    name: '01 · Everyday Spoken Routine – Part 1 (1–10)', tr: ["امبارح بالليل اتفرجت على حلقة من مسلسلي المفضل. المهم، خليني أحكيلك عن روتيني اليومي.", "عادة بصحى حوالي الساعة 7:30 لما المنبه بيرن. وساعات موبايلي بيطلع صوت وهو جنب المخدة.", "الشمس بتدخل من الشباك وبتنور أوضتي كلها فبعرف إن وقت بداية اليوم جه.", "مش بقوم على طول. بفضل مستلقي على ضهري في السرير حوالي خمس دقايق بهدوء.", "ببص للسقف، وأزق البطانية برجلي، وأحاول أبدأ أتحرك.", "قبل ما أقف، بتمطى شوية وبرفع دراعاتي لفوق عشان أفوق جسمي.", "بعد كده بقعد على طرف السرير، وبعدها بقف.", "أخيرًا بخرج من السرير حوالي الساعة 7:45 وبمشي بره أوضتي عشان أبدأ يومي.", "على طول برتب سريري وبظبط الملايات والمخدات عشان شكله يبقى مرتب.", "عادة باخد دش سريع الصبح، لكن في الويك إند ساعات باخد حمام دافي في البانيو لما يكون عندي وقت أكثر."], audio: { url: 'audio/01.mp3', segs: [[0, 7.95], [9.2, 18.7], [19.95, 25.95], [27.15, 32.3], [33.5, 38.05], [39.25, 44.5], [45.7, 49.1], [50.3, 56.9], [58.1, 63.15], [64.35, 71.35]] }, sentences: [
      { n: 1, t: "Last night, I watched one episode of my favorite show. Anyway, let me tell you about my daily routine." },
      { n: 2, t: "I usually wake up around 7:30 when my alarm clock rings. Sometimes, my phone makes a sound right next to my pillow." },
      { n: 3, t: "The sun comes in through the window and lights up my whole room, so I know it's time to start the day." },
      { n: 4, t: "I don't get up right away. I lie in bed on my back for about five quiet minutes." },
      { n: 5, t: "I stare up at the ceiling, kick off my blanket, and try to get moving." },
      { n: 6, t: "Before I stand up, I stretch a little and reach my arms up to wake my body up." },
      { n: 7, t: "Next, I sit up on the edge of the bed and then stand up." },
      { n: 8, t: "I finally get out of bed at around 7:45 and walk out of my bedroom to start my day." },
      { n: 9, t: "Right away, I make my bed by fixing the sheets and pillows so it looks neat." },
      { n: 10, t: "I usually take a quick shower in the morning, but on weekends I sometimes have a warm bath when I have more time." }
    ]
  },
  {
    name: '02 · Everyday Spoken Routine – Part 2 (11–20)', tr: ["هنا في كاليفورنيا الناس غالبا بتقول take a shower بينما في بريطانيا ممكن تسمع have a shower أو have a bath.", "لما بدخل آخد دش بستخدم صابون لجسمي وشامبو لشعري.", "بعد الدش، بغسل سناني وبلبس هدوم نضيفة.", "قبل ما تخرج من البيت، أختي بتاخد خمس دقايق تحط شوية مكياج.", "بما إن جو الصبح بيكون ساقع شوية، بعمل كوباية شاي أو قهوة دافية.", "بعد الفطار، بنضف المطبخ وبرتب الصالة قبل ما أي حد ييجي يزورني.", "على الغدا الخفيف، غالبا باكل شوربة سخنة مع توست، أو شوية رز وخضار طازة.", "بعد شوية، بقابل صاحبي في كافيه نشرب قهوة ونتكلم ونعرف أخبار بعض.", "بالليل بروح أشتري طلبات البيت. وبعدها ببعت لصاحبي: «إيه سهرت لوقت متأخر امبارح؟»", "كل واحد مشغول في حياته، وعشان كده وجود روتين يومي بسيط بيساعدني أنظم وقتي."], audio: { url: 'audio/02.mp3', segs: [[7.00, 17.00], [18.00, 23.00], [24.00, 29.00], [30.00, 36.00], [37.00, 42.00], [42.00, 49.00], [50.00, 56.00], [57.00, 62.00], [63.00, 73.00], [74.00, 81.00]] }, sentences: [
      { n: 11, t: "Here in California, people usually say \"take a shower,\" while in the UK, you may also hear \"have a shower\" or \"have a bath.\"" },
      { n: 12, t: "When I hop in the shower, I use soap for my body and shampoo for my hair." },
      { n: 13, t: "After my shower, I brush my teeth and get dressed in clean clothes." },
      { n: 14, t: "Before heading out the door, my sister takes five minutes to put on some makeup." },
      { n: 15, t: "Since the morning air feels a bit chilly, I make a cup of warm tea or coffee." },
      { n: 16, t: "After breakfast, I clean the kitchen and tidy up the living room before anyone comes over." },
      { n: 17, t: "For a light lunch, I usually go for hot soup with toast, or some rice and fresh vegetables." },
      { n: 18, t: "Later on, I meet up with a buddy in a café to grab coffee and catch up." },
      { n: 19, t: "In the evening, I do the shopping for groceries. Later, I text my friend, \"Hey, did you have a late night yesterday?\"" },
      { n: 20, t: "Everyone is busy with their own lives, so having a simple daily routine really helps me stay organized." }
    ]
  },
  {
    name: '03 · Everyday Spoken Routine – Part 3 (21–30)', tr: ["عادة باخد دش أول ما أصحى عشان أحس بالنظافة، خصوصًا لما أكون لسه نعسان.", "المية الدافية بتفوقني، وبتخليني أحس بحيوية أكتر وبتساعدني أبدأ يومي بنشاط.", "في الأيام اللي بروح فيها الجيم أو بمشي في الشمس بعرق جدًا، فعشان كده باخد شاور سريع بعدها.", "في الويك إند، لما بيكون عندي وقت أكتر، بحب أخد حمام في البانيو وأقعد في حوض كبير مليان مية دافية عشان أسترخي.", "بضيف رغوة للمية وبستمتع بالهدوء. الموضوع مريح جدًا للأعصاب بعد أسبوع طويل.", "مع ذلك، معنديش وقت أخد حمام في البانيو كل يوم، فالدش السريع اللي مدته خمس دقايق بيكون مناسب جدًا.", "صباح يوم السبت، ببدأ التنضيف والترتيب عشان أخلص شغل البيت بدري.", "أمي دايمًا بتقولي: «رتب سريرك قبل ما تخرج من أوضتك». قصدها إني أظبط السرير عشان الأوضة يكون شكلها مرتب.", "بفرد البطانية وبظبط المخدات عشان أوضتي تبان مرتبة ومنعشة.", "بعد العشا على طول، بخلص غسل المواعين عشان الحوض يفضل فاضي والمطبخ يفضل نضيف."], audio: { url: 'audio/03.mp3', segs: [[9.00, 16.00], [17.00, 24.00], [25.00, 32.00], [33.00, 40.00], [41.00, 47.00], [48.00, 54.00], [55.00, 61.00], [62.00, 71.00], [71.00, 78.00], [78.00, 85.00]] }, sentences: [
      { n: 21, t: "I usually take a shower first thing in the morning to feel clean, especially when I'm still sleepy." },
      { n: 22, t: "The warm water wakes me up, makes me feel more alive, and helps me feel ready to say hello to the day." },
      { n: 23, t: "On days when I hit the gym or walk in the sun, I get really sweaty, so I take a quick rinse afterward." },
      { n: 24, t: "On weekends, when I have more time, I like to have a bath and sit in a big tub of warm water to unwind." },
      { n: 25, t: "I add bubbles to the water and enjoy the quiet. It's really calming after a long week." },
      { n: 26, t: "I don't have time for a bath every day, though, so a quick five-minute shower works just fine." },
      { n: 27, t: "On Saturday morning, I start cleaning and tidying so I can get the housework done early." },
      { n: 28, t: "My mom always tells me, \"Make your bed before you leave your room.\" She means I should fix your bed so the room looks neat." },
      { n: 29, t: "I pull the blanket straight and fix the pillows, so my room looks tidy and fresh." },
      { n: 30, t: "Right after dinner, I finish washing the dishes so the sink stays empty and the kitchen stays clean." }
    ]
  },
  {
    name: '04 · California Life (31–40)', tr: ["أهلاً، كيف تسير الأمور اليوم؟ أنا فقط آخذ قهوة سريعة.", "لو سمحت، هل يمكنني المرور بجانبك لأصل إلى الممر؟", "شكرًا جزيلاً لك على إمساك الباب لي، أنا أقدر ذلك.", "على الرحب والسعة! أتمنى لك يومًا سعيدًا وقيادة آمنة.", "أين تقع أقرب محطة وقود بأسعار معقولة في هذه المنطقة؟", "كم يبلغ إجمالي سعر هذا بعد إضافة ضريبة مبيعات كاليفورنيا؟", "أحتاج إلى مساعدة في معرفة أي مخرج على الطريق السريع يتجه نحو وسط المدينة.", "هل خدمة الطلب من السيارة لا تزال مفتوحة في وقت متأخر الليلة، أم أغلقوا مبكرًا؟", "الزحام على طريق 405 جنوني اليوم، لذا سأقضي مشاويري غدًا.", "هل تقبلون الدفع عبر أبل باي، أم الدفع نقدًا أو بالبطاقة فقط؟"], audio: { url: 'audio/04.mp4', segs: [[0, 4.2], [5.05, 9.9], [10.7, 15.35], [16.3, 20.4], [21.15, 26.1], [26.95, 31.6], [32.4, 37.7], [38.35, 43.6], [44.35, 50.65], [51.5, 56.1]] }, sentences: [
      { n: 31, t: "Hey, how's it going today? Just grabbing a quick coffee." },
      { n: 32, t: "Excuse me, can I squeeze right past you to get to the aisle?" },
      { n: 33, t: "Thank you so much for holding the door for me, I appreciate it." },
      { n: 34, t: "You're welcome! Have a good one and drive safe." },
      { n: 35, t: "Where is the nearest gas station with decent prices around here?" },
      { n: 36, t: "How much is this coming out to after California sales tax?" },
      { n: 37, t: "I need help figuring out which freeway exit goes toward downtown." },
      { n: 38, t: "Is the drive-thru still open late tonight, or did they close early?" },
      { n: 39, t: "Traffic on the 405 is crazy today, so I'll run my errands tomorrow." },
      { n: 40, t: "Do you guys take Apple Pay, or is it strictly cash or card?" }
    ]
  },
  {
    name: '05 · California Life (41–50)', tr: ["عذرًا، أين توجد دورة المياه، وهل أحتاج إلى رقم سري للدخول؟", "أرسل لي عنوان الشارع الدقيق في رسالة نصية لأضعه في نظام الملاحة.", "ما هو أفضل رقم هاتف للتواصل معك عليه إذا تأخرت عن الموعد؟", "حجزت موعدًا في الصباح الباكر في إدارة المرور حتى لا أنتظر في الطابور.", "تأكد من أن معك رخصة قيادة كاليفورنيا أو إثبات هوية ساري المفعول.", "دعني أراجع جدول مواعيدي للأسبوع القادم لأرى متى أكون متفرغًا للقاء.", "أرسل لي دبوس الموقع الخاص بك على الخريطة لأعرف أين أوقف السيارة.", "هل يوجد أي موقف سيارات متاح في الشارع بالقرب من المبنى الآن؟", "في حالة حدوث طارئ خطير على الطريق توقف على جانب الطريق واتصل بـ 911.", "وصلني للتو تأكيد برسالة نصية بأن طلبي الإلكتروني جاهز للاستلام."], audio: { url: 'audio/05.mp4', segs: [[0, 4.37], [5.71, 10.99], [12.24, 16.23], [17.27, 22.52], [23.8, 29.02], [30.1, 34.78], [36.16, 40.15], [41.29, 45.98], [47.21, 53.1], [54.46, 60.2]] }, sentences: [
      { n: 41, t: "Excuse me, where is the restroom, and do I need a key code?" },
      { n: 42, t: "Text me the exact street address so I can plug it into my GPS." },
      { n: 43, t: "What's the best phone number to reach you at if I'm running late?" },
      { n: 44, t: "I booked an early morning appointment at the DMV so I don't wait in line." },
      { n: 45, t: "Make sure you have your California driver's license or valid ID on you." },
      { n: 46, t: "Let me check my schedule for next week and see when I'm free to meet." },
      { n: 47, t: "Drop me a pin for your location so I know where to park." },
      { n: 48, t: "Is there any street parking available near the building right now?" },
      { n: 49, t: "In case of a serious emergency on the road, pull over and call 911." },
      { n: 50, t: "I just got a text confirmation that my online order is ready for pickup." }
    ]
  },
  {
    name: '06 · Day 2 – Shopping & Services (51–60)', tr: ["أنا رايح السوبر ماركت بسرعة قبل ما يقفل عشان أجيب مية وفاكهة.", "لو سمحت، زيت الزيتون في أنهي ممر؟", "بص على تاريخ الصلاحية على علبة اللبن قبل ما تحطها في العربية.", "بتاخد خصم عند الكاشير لو دخلت رقم تليفونك.", "خلي الإيصال جوه الشنطة تحسبًا لو المقاس ما طلعش مظبوط.", "رحت مكتب خدمة العملاء عشان أسترجع فلوس الحاجة دي.", "سواق التوصيل ساب الأكل قدام باب الشقة بالظبط.", "راجعت رقم التتبع، وشحنة أمازون بتاعتي خرجت للتوصيل النهارده.", "شركة الشحن ما قدرتش تسيب الطرد لأنها كانت محتاجة إمضاء.", "خلينا نقف في البنزينة دي، الأسعار هنا أرخص بكتير من اللي على الطريق السريع."], audio: { url: 'audio/06.mp4', segs: [[0, 5.24], [5.6, 9.35], [9.67, 14.56], [14.9, 18.86], [19.26, 23.41], [23.78, 28.49], [28.84, 32.84], [33.18, 38.82], [39.16, 43.72], [44.08, 49.78]] }, sentences: [
      { n: 51, t: "I'm running to the grocery store before it closes to grab some water and fruit." },
      { n: 52, t: "Excuse me, what aisle is the olive oil in?" },
      { n: 53, t: "Check the expiration date on the milk carton before you put it in the cart." },
      { n: 54, t: "You get a discount at checkout if you enter your phone number." },
      { n: 55, t: "Keep the receipt in the bag in case the size doesn't fit." },
      { n: 56, t: "I went to the customer service desk to get a refund on this item." },
      { n: 57, t: "The delivery driver left the food right by the front door." },
      { n: 58, t: "I checked the tracking number, and my Amazon package is out for delivery today." },
      { n: 59, t: "UPS couldn't leave the package because it required a signature." },
      { n: 60, t: "Let's stop at that gas station; prices here are way cheaper than on the freeway." }
    ]
  },
  {
    name: '07 · Day 2 – Driving & Services (61–70)', tr: ["الزحمة على طريق 405 واقفة تمامًا دلوقتي.", "الركنة في الشارع صعبة هنا، فدّور على مكان في الجراج.", "حط العنوان على الخرائط وامشي ورا الاتجاهات.", "آسف على التأخير، كان فيه حادثة قافلة حارتين.", "المنطقة دي أمان وهادية وقريبة من البحر.", "عندي معاد في إدارة المرور الأسبوع الجاي عشان أجدد رخصة السواقة.", "خلي كارت التأمين في درج العربية تحسبًا لو وقفتك الشرطة.", "عربيتي محتاجة صيانة دورية وتغيير زيت.", "ورشة السمكرة ادتني تقدير مجاني لتكلفة تصليح الإكصدام.", "اتبع التعليمات اللي على الشاشة عشان تدفع في الدفع الذاتي."], audio: { url: 'audio/07.mp4', segs: [[0.09, 4.19], [5.46, 10.18], [11.45, 14.82], [16.0, 20.04], [21.27, 24.88], [26.26, 31.18], [32.38, 37.44], [38.56, 42.44], [43.44, 47.28], [48.46, 52.87]] }, sentences: [
      { n: 61, t: "Traffic on the 405 is bumper-to-bumper right now." },
      { n: 62, t: "Street parking is tough here, so look for a parking spot in the structure." },
      { n: 63, t: "Put the address into Maps and follow the directions." },
      { n: 64, t: "Sorry for the delay—there was an accident blocking two lanes." },
      { n: 65, t: "This neighborhood is safe, quiet, and close to the beach." },
      { n: 66, t: "I have an appointment at the DMV next week to renew my driver's license." },
      { n: 67, t: "Keep your insurance card in the glove box just in case you get pulled over." },
      { n: 68, t: "My car is due for routine maintenance and an oil change." },
      { n: 69, t: "The body shop gave me a free estimate for fixing the bumper." },
      { n: 70, t: "Follow the instructions on the screen to pay at the self-checkout." }
    ]
  },
  {
    name: '08 · Day 3 – Communication & Daily Operations (71–80)', tr: ["ابعتلي الأوقات اللي فاضي فيها عشان نظبط معاد نتقابل.", "اضطريت أغير معاد دكتور الأسنان ليوم الخميس الجاي.", "بطاقة هوية كاليفورنيا سارية شرط أساسي عشان تفتح حساب.", "راجع سياسة الإرجاع بتاعة المحل قبل ما تشيل التيكت من على اللبس.", "الممرضة شرحتلي خطوات التسجيل والدخول في العيادة.", "أوبر دايماً بيطلب منك تسيب تقييم سريع بعد المشوار.", "اتصلت بمكتب الإدارة عشان أستفسر بسرعة عن ركنة الضيوف.", "اضغط صفر لو محتاج مساعدة من أحد ممثلي الخدمة.", "سيب بيانات تواصلك هنا وأنا هبعتلك العنوان في رسالة.", "ابعتلي رسالة طمني أول ما تعدي الزحمة."], audio: { url: 'audio/08.mp4', segs: [[0.3, 4.2], [5.0, 9.2], [10.0, 14.5], [15.2, 19.3], [20.0, 24.4], [25.1, 29.2], [30.0, 34.5], [35.2, 39.4], [40.1, 44.2], [44.9, 49.2]] }, sentences: [
      { n: 71, t: "Text me your availability so we can set up a time to meet." },
      { n: 72, t: "I had to reschedule my dentist appointment to next Thursday." },
      { n: 73, t: "A valid California ID is a basic requirement to open an account." },
      { n: 74, t: "Check the store's return policy before you rip off the tags." },
      { n: 75, t: "The nurse walked me through the check-in procedure at the clinic." },
      { n: 76, t: "Uber always asks you to leave quick feedback after your ride." },
      { n: 77, t: "I called the leasing office with a quick inquiry about guest parking." },
      { n: 78, t: "Press zero if you need assistance from a representative." },
      { n: 79, t: "Drop your contact info here and I'll text you the address." },
      { n: 80, t: "Shoot me a quick update once you get past the traffic." }
    ]
  },
  {
    name: '09 · Day 3 – Communication, Schedule & Daily Operations (81–90)', tr: ["عندي مشكلة في الكارت عند ماكينة البنزين، ومش راضي يقبل الدفع.", "اتصل بصاحب البيت فورًا، تسريب المية ده موضوع طارئ.", "محتاج تصريح أو إذن عشان تركن في الشارع ده طول الليل.", "اعمل سكان للمستند بتليفونك وابعته على الإيميل.", "احفظ سكرين شوت إيصال الدفع تحسبًا لو طلبوا إثبات.", "بياخدوا رسوم إضافية لو دفعت الإيجار بالكريدت كارد.", "المبلغ الإجمالي طلع أعلى مما توقعت بعد الضريبة.", "فعّل الدفع التلقائي عشان ما يفوتكش آخر ميعاد لفاتورة الكهرباء.", "الإدارة لزّقت إشعار على بابنا بخصوص قطع المية بكرة.", "حطيت تذكير على تليفوني عشان تنضيف الشارع بكرة الصبح."], audio: { url: 'audio/09.mp3', segs: [[4.8, 8.65], [9.6, 13.35], [13.8, 17.95], [18.7, 22.35], [23.2, 27.65], [28.6, 32.95], [33.7, 37.95], [38.7, 42.95], [43.8, 48.35], [49.5, 54.35]] }, sentences: [
      { n: 81, t: "I'm having an issue with my card at the pump—it won't go through." },
      { n: 82, t: "Call the landlord right away—this leak is urgent." },
      { n: 83, t: "You need a permit or permission to park on this street overnight." },
      { n: 84, t: "Scan the document on your phone and email it over." },
      { n: 85, t: "Save the receipt of payment screenshot in case they ask for proof." },
      { n: 86, t: "They charge an extra fee if you pay your rent with a credit card." },
      { n: 87, t: "The total amount came out higher than I expected after tax." },
      { n: 88, t: "Set up autopay so you never miss your electric bill due date." },
      { n: 89, t: "Management taped a notice on our door about water shutoff tomorrow." },
      { n: 90, t: "I put a reminder on my phone for street sweeping tomorrow morning." }
    ]
  }
];

function validateLibrary() {
  if (!Array.isArray(LIBRARY)) return;
  LIBRARY.forEach((entry, i) => {
    const sLen = Array.isArray(entry.sentences) ? entry.sentences.length : 0;
    if (Array.isArray(entry.tr) && entry.tr.length !== sLen) {
      console.warn(`[LIBRARY ${i}] tr length mismatch (${entry.tr.length} vs ${sLen})`);
    }
    if (entry.audio && Array.isArray(entry.audio.segs)) {
      const segs = entry.audio.segs;
      if (segs.length !== sLen) console.warn(`[LIBRARY ${i}] segs length mismatch (${segs.length} vs ${sLen})`);
      segs.forEach((seg, si) => {
        if (!Array.isArray(seg) || seg.length !== 2 || seg[1] <= seg[0]) {
          console.warn(`[LIBRARY ${i}] invalid seg at ${si}:`, seg);
        }
        if (si > 0 && seg[0] < segs[si - 1][1]) {
          console.warn(`[LIBRARY ${i}] overlapping seg at ${si}: ${segs[si - 1]} -> ${seg}`);
        }
      });
    }
  });
}
validateLibrary();

const app = document.getElementById('app');
let sentences = [], quiz = [], idx = 0, answers = [], rounds = [], mode = 'Full quiz', prevRem = {};
let cfg = { count: 10, words: 4, level: 'Advanced', mode: 'Fill blanks', auto: false };
const HAS_TTS = 'speechSynthesis' in window;

const EMOJI_ICONS = {
  listen: '🎧', hint: '✨', translate: '🌍', review: '🎲',
  due: '🎯', search: '🔎', loop: '🔁', exit: '🚪'
};

const emoTag = (emoji, extraClass = '') => `<span class="em-ico ${extraClass}" aria-hidden="true">${emoji}</span>`;
const emoLabel = (emoji, text, extraClass = '') => `<span class="em-btn-inner"><span class="em-ico ${extraClass}" aria-hidden="true">${emoji}</span><span>${text}</span></span>`;

(function injectCreativeEmojiMotion() {
  if (document.getElementById('creative-emoji-motion')) return;
  const st = document.createElement('style');
  st.id = 'creative-emoji-motion';
  st.textContent = `
    .em-btn-inner { display: inline-flex; align-items: center; gap: 6px; vertical-align: middle; }
    .em-ico { display: inline-block; transition: transform .22s cubic-bezier(.34, 1.56, .64, 1), filter .2s ease; transform-origin: center; will-change: transform; }
    button, .tile { position: relative; box-shadow: 0 3px 0 rgba(0, 0, 0, .22), 0 6px 14px rgba(0, 0, 0, .10); transition: transform .16s cubic-bezier(.34, 1.56, .64, 1), box-shadow .16s ease, filter .18s ease; }
    button:hover, .tile:hover { transform: translateY(-2px); box-shadow: 0 5px 0 rgba(0, 0, 0, .25), 0 10px 18px rgba(0, 0, 0, .14); }
    button:hover .em-ico, .tile:hover .em-ico { transform: scale(1.22) rotate(-6deg); filter: drop-shadow(0 2px 4px rgba(0, 0, 0, .25)); }
    button:active, .tile:active, button.is-pressed { transform: translateY(2px) scale(.985) !important; box-shadow: 0 1px 0 rgba(0, 0, 0, .25), 0 2px 6px rgba(0, 0, 0, .12) !important; }
    button:active .em-ico, .tile:active .em-ico, button.is-pressed .em-ico { transform: scale(1.32) rotate(8deg) !important; }
    .c-dd { position: relative; display: block; width: 100%; }
    .c-dd-btn { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 10px; border-radius: 16px !important; padding: 9px 14px; font: inherit; color: inherit; background: rgba(var(--dk, 139,141,255), .12); border: 1px solid rgba(var(--dk, 139,141,255), .35); box-shadow: 0 3px 0 rgba(var(--dk, 139,141,255), .32), 0 6px 14px rgba(0, 0, 0, .14) !important; cursor: pointer; text-align: left; }
    .c-dd-btn:hover { border-color: rgba(var(--dk2, 176,125,255), .7); background: rgba(var(--dk, 139,141,255), .18); }
    .c-dd-btn:disabled { opacity: .45; cursor: not-allowed; transform: none !important; box-shadow: none !important; }
    .c-dd-arr { display: inline-block; font-size: 12px; transition: transform .24s cubic-bezier(.34, 1.56, .64, 1); }
    .c-dd.open .c-dd-arr { transform: rotate(180deg) scale(1.15); }
    .c-dd-menu { position: absolute; left: 0; right: 0; top: calc(100% + 7px); z-index: 90; padding: 6px; border-radius: 20px; background: var(--card, #171726); border: 1px solid rgba(var(--dk2, 176,125,255), .45); box-shadow: 0 14px 30px rgba(0, 0, 0, .42), 0 0 0 1px rgba(var(--dk, 139,141,255), .15); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); transform-origin: top center; opacity: 0; transform: translateY(-8px) scale(.94); pointer-events: none; transition: opacity .2s ease, transform .24s cubic-bezier(.34, 1.56, .64, 1); }
    :root[data-theme="light"] .c-dd-menu { background: #ffffff; box-shadow: 0 14px 28px rgba(45, 35, 85, .18), 0 0 0 1px rgba(var(--dk, 139,141,255), .2); }
    .c-dd.open .c-dd-menu { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }
    .c-dd-opt { width: 100%; display: flex; align-items: center; justify-content: space-between; border: 0; background: transparent; color: inherit; font: inherit; padding: 8px 12px; border-radius: 13px !important; box-shadow: none !important; transform: none !important; cursor: pointer; text-align: left; transition: background-color .16s ease, transform .18s cubic-bezier(.34, 1.56, .64, 1) !important; }
    .c-dd-opt:hover { background: rgba(var(--dk, 139,141,255), .2) !important; transform: translateX(3px) !important; box-shadow: none !important; }
    .c-dd-opt.selected { background: rgba(var(--dk, 139,141,255), .28) !important; font-weight: 600; }
    .c-dd-opt.selected::after { content: '✓'; font-size: 12px; opacity: .9; }
    .em-pulse { animation: emPulsePop 1.1s ease-in-out infinite; }
    .em-spin { animation: emSpinSlow 2.6s linear infinite; }
    @keyframes emPulsePop { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.24) rotate(-5deg); } }
    @keyframes emSpinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  `;
  document.head.appendChild(st);
})();

function closeAllDropdowns() {
  document.querySelectorAll('.c-dd.open').forEach(dd => {
    dd.classList.remove('open');
    const b = dd.querySelector('.c-dd-btn');
    if (b) b.setAttribute('aria-expanded', 'false');
  });
}
document.addEventListener('click', e => {
  const insideDd = e.target.closest && e.target.closest('.c-dd');
  document.querySelectorAll('.c-dd.open').forEach(dd => {
    if (dd !== insideDd) { dd.classList.remove('open'); const b = dd.querySelector('.c-dd-btn'); if (b) b.setAttribute('aria-expanded', 'false'); }
  });
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAllDropdowns(); });

function bindPressPop() {
  app.querySelectorAll('button, .tile').forEach(el => {
    if (el.classList.contains('c-dd-opt')) return;
    el.addEventListener('pointerdown', () => {
      el.classList.add('is-pressed');
      const ic = el.querySelector('.em-ico');
      if (ic) { ic.classList.remove('em-pulse'); void ic.offsetWidth; ic.classList.add('em-pulse'); setTimeout(() => ic.classList.remove('em-pulse'), 900); }
    }, { passive: true });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => el.addEventListener(ev, () => el.classList.remove('is-pressed'), { passive: true }));
  });
}

function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a }
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const NUMW = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, hundred: 100 };
const MERGE = { 'i am': 'im', 'you are': 'youre', 'we are': 'were', 'they are': 'theyre', 'it is': 'its', 'that is': 'thats', 'what is': 'whats', 'how is': 'hows', 'where is': 'wheres', 'there is': 'theres', 'here is': 'heres', 'he is': 'hes', 'she is': 'shes', 'let us': 'lets', 'do not': 'dont', 'does not': 'doesnt', 'did not': 'didnt', 'could not': 'couldnt', 'would not': 'wouldnt', 'should not': 'shouldnt', 'is not': 'isnt', 'are not': 'arent', 'was not': 'wasnt', 'were not': 'werent', 'will not': 'wont', 'can not': 'cant', 'i have': 'ive', 'you have': 'youve', 'we have': 'weve', 'they have': 'theyve', 'i will': 'ill', 'you will': 'youll' };
const words = s => {
  const raw = s.toLowerCase().replace(/['\u2018\u2019]/g, '').split(/[^a-z0-9]+/).filter(Boolean).map(w => w === 'cannot' ? 'cant' : w);
  const isW = w => Object.prototype.hasOwnProperty.call(NUMW, w);
  const num = raw.map(w => /^\d+$/.test(w) ? { v: +w, word: false } : (isW(w) ? { v: NUMW[w], word: true } : null));
  const isNum = j => num[j] !== null || (raw[j] === 'oh' && ((j > 0 && num[j - 1] !== null) || (j + 1 < raw.length && num[j + 1] !== null)));
  const out = [];
  for (let i = 0; i < raw.length;) {
    if (!isNum(i)) { out.push(raw[i]); i++; continue }
    const run = []; let j = i;
    while (j < raw.length && isNum(j)) { run.push(num[j] || { v: 0, word: true }); j++ }
    const m = [];
    for (const c of run) {
      const l = m[m.length - 1];
      if (l && l.word && c.word && ((l.v >= 20 && l.v <= 90 && l.v % 10 === 0 && c.v >= 1 && c.v <= 9) || (l.v >= 100 && l.v % 100 === 0 && c.v >= 1 && c.v < 100))) l.v += c.v;
      else if (l && l.word && c.word && c.v === 100 && l.v >= 1 && l.v <= 9) l.v *= 100;
      else m.push({ v: c.v, word: c.word });
    }
    out.push(m.map(x => String(x.v)).join(''));
    i = j;
  }
  const res = [];
  for (let k = 0; k < out.length; k++) {
    if (k + 1 < out.length && MERGE[out[k] + ' ' + out[k + 1]]) { res.push(MERGE[out[k] + ' ' + out[k + 1]]); k++ } else res.push(out[k]);
  }
  return res;
};

let voiceCfg = { name: '', rate: 1 };
function enVoices() {
  if (!HAS_TTS) return [];
  const sc = v => {
    const n = v.name; let s = 0;
    if (/natural/i.test(n)) s += 100; if (/neural/i.test(n)) s += 90; if (/premium/i.test(n)) s += 80; if (/enhanced/i.test(n)) s += 70; if (/siri/i.test(n)) s += 60; if (/google/i.test(n)) s += 40;
    if (/samantha|ava|allison|daniel|karen|moira|serena|zoe|evan|nathan|jenny|aria|guy|sonia|libby/i.test(n)) s += 30;
    if (/compact|espeak|fred|albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|junior|kathy|organ|princess|ralph|trinoids|whisper|zarvox/i.test(n)) s -= 80;
    if (/^en[-_]US/i.test(v.lang)) s += 5;
    return s;
  };
  return speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)).sort((a, b) => sc(b) - sc(a));
}
function pickVoice() { const l = enVoices(); return l.find(v => v.name === voiceCfg.name) || l[0] || null }
function say(text) {
  if (!HAS_TTS) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice();
    if (v) u.voice = v; u.lang = v ? v.lang : 'en-US'; u.rate = voiceCfg.rate;
    speechSynthesis.speak(u);
  } catch (e) { }
}

let au = null, audioTok = 0, audioTimer = null, baseLabel = 'Full quiz', shownAt = 0;
const guardMs = () => (typeof window.__guardMs === 'number' ? window.__guardMs : 350);
const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
function withAudio(E) { return E.sentences.map((s, i) => ({ ...s, ar: (E.tr || [])[i] || '', f: E.name, u: E.audio ? E.audio.url : null, a: E.audio ? (E.audio.segs[i] || null) : null })) }
function getAu() { if (!au) { au = new Audio(); au.preload = 'auto' } return au }
function unlockAudio() {
  try {
    if (au && !au.paused && au.dataset.src) return;
    const a = getAu(); a.muted = true; a.dataset.src = ''; a.src = SILENT;
    const p = a.play();
    if (p && p.then) p.then(() => { if (a.dataset.src === '') { a.pause() } a.muted = false }).catch(() => { a.muted = false });
  } catch (e) { }
}
let audioUnlocked = false;
const unlockOnce = () => { if (audioUnlocked) return; audioUnlocked = true; unlockAudio();['pointerdown', 'keydown'].forEach(e => document.removeEventListener(e, unlockOnce, true)) };
['pointerdown', 'keydown'].forEach(e => document.addEventListener(e, unlockOnce, true));

const MAX_BLOB_CACHE = 6;
const blobCache = new Map();
async function blobFor(url) {
  if (blobCache.has(url)) {
    const objUrl = blobCache.get(url);
    blobCache.delete(url);
    blobCache.set(url, objUrl);
    return objUrl;
  }
  const r = await fetch(url);
  if (!r.ok) throw new Error('Audio fetch failed: ' + r.status);
  const objUrl = URL.createObjectURL(await r.blob());
  blobCache.set(url, objUrl);
  if (blobCache.size > MAX_BLOB_CACHE) {
    const [oldestKey, oldestUrl] = blobCache.entries().next().value;
    blobCache.delete(oldestKey);
    try { URL.revokeObjectURL(oldestUrl); } catch (e) { }
  }
  return objUrl;
}
function stopAudio() { audioTok++; clearInterval(audioTimer); if (au) try { au.pause() } catch (e) { } }
function playItem(q) {
  const url = q.src.u;
  if (HAS_TTS) try { speechSynthesis.cancel() } catch (e) { }
  stopAudio();
  if (!(url && q.src.a)) { say(q.full); return }
  const tok = audioTok, a = getAu(), [s, e] = q.src.a;
  const startPos = Math.max(0, s - 0.15);
  a.muted = false;
  const fallback = () => { if (tok === audioTok) say(q.full) };
  const begin = () => {
    if (tok !== audioTok) return;
    const canSeek = !!(a.seekable && a.seekable.length && a.seekable.end(a.seekable.length - 1) >= e - 0.1);
    if (!canSeek && a.dataset.blob !== '1') {
      blobFor(url).then(u => { if (tok !== audioTok) return; a.dataset.blob = '1'; a.src = u; a.addEventListener('loadedmetadata', begin, { once: true }); a.load() }).catch(fallback);
      return;
    }
    const go = () => {
      if (tok !== audioTok) return;
      a.playbackRate = voiceCfg.rate;
      a.play().then(() => {
        if (tok !== audioTok) return;
        a.playbackRate = voiceCfg.rate;
        clearInterval(audioTimer);
        audioTimer = setInterval(() => { if (tok !== audioTok || a.paused || a.currentTime >= e) { clearInterval(audioTimer); if (tok === audioTok) { a.pause(); a.currentTime = e } } }, 25);
      }).catch(fallback);
    };
    if (Math.abs(a.currentTime - startPos) < 0.04) go();
    else { a.addEventListener('seeked', go, { once: true }); a.currentTime = startPos }
  };
  a.onerror = fallback;
  if (a.dataset.src === url && a.readyState >= 1) begin();
  else { a.dataset.src = url; a.dataset.blob = ''; a.src = url; a.addEventListener('loadedmetadata', begin, { once: true }); a.load() }
}

const SKEY = 'sentencequiz-progress', SESSION_KEY = 'sentencequiz-active-session', DAY = 864e5, STEPS = [1, 3, 7, 14, 30];
let storageWarningShown = false;

function notifyStorageIssue() {
  if (storageWarningShown) return;
  storageWarningShown = true;
  const note = document.createElement('div');
  note.className = 'card';
  note.style.cssText = 'position:fixed;bottom:14px;left:14px;right:14px;z-index:200;margin:0 auto;max-width:640px;border-color:var(--bad)';
  note.textContent = 'تعذر حفظ التقدم محليًا (قد تكون مساحة التخزين ممتلئة).';
  document.body.appendChild(note);
  setTimeout(() => note.remove(), 4000);
}
function safeSetStorage(key, value) {
  try { localStorage.setItem(key, value); return true; }
  catch (e) { notifyStorageIssue(); return false; }
}

const OLDFILES = { '1-10.pdf': ['01 · Everyday Spoken Routine – Part 1 (1–10)', 0], '11-20.pdf': ['02 · Everyday Spoken Routine – Part 2 (11–20)', 0], '21-30.pdf': ['03 · Everyday Spoken Routine – Part 3 (21–30)', 0], 'California Daily Life \u2013 Part 1': ['04 · California Life (31–40)', 30], 'California Daily Life \u2013 Part 2': ['05 · California Life (41–50)', 30], 'Day 2 \u2013 Part 1': ['06 · Day 2 – Shopping & Services (51–60)', 50] };
function migrateKey(k) {
  const i = k.lastIndexOf('#');
  if (i < 0) return k;
  const m = OLDFILES[k.slice(0, i)];
  const n = Number(k.slice(i + 1));
  return (m && Number.isFinite(n)) ? m[0] + '#' + (n + m[1]) : k;
}

function readProg() {
  let p = { due: {}, rounds: 0, ok: 0, total: 0, dark: 'Violet' };
  try {
    const r = localStorage.getItem(SKEY) || localStorage.getItem(`${SKEY}::guest`);
    if (r) { const o = JSON.parse(r); if (o && typeof o === 'object') p = Object.assign(p, o); }
  } catch (e) { }
  if (!p.due || typeof p.due !== 'object') p.due = {};
  if (!p.use || typeof p.use !== 'object') p.use = {};
  if (!p.dark) p.dark = 'Violet';
  for (const k of ['rounds', 'ok', 'total']) if (typeof p[k] !== 'number' || !isFinite(p[k])) p[k] = 0;
  if ((p.ver || 1) < 2) {
    ['due', 'use'].forEach(f => { const o = p[f] || {}, n = {}; Object.keys(o).forEach(k => { n[migrateKey(k)] = o[k] }); p[f] = n });
    p.ver = 2;
    safeSetStorage(SKEY, JSON.stringify(p));
  }
  return p;
}

let prog = readProg();
prog.use = prog.use || {}; prevRem = prog.use;
function saveProg() { safeSetStorage(SKEY, JSON.stringify(prog)); }

function saveSession() {
  if (!quiz || !quiz.length || idx >= quiz.length) return;
  const payload = {
    savedAt: Date.now(), baseLabel, mode, cfgMode: cfg.mode, idx, answers, sentences,
    quiz: quiz.map(q => ({ src: q.src, tokens: q.tokens, rem: Array.from(q.rem || []), full: q.full, num: q.num, bad: q.bad || [], dictOnly: !!q.dictOnly }))
  };
  safeSetStorage(SESSION_KEY, JSON.stringify(payload));
}
function clearSession() { try { localStorage.removeItem(SESSION_KEY); localStorage.removeItem(`${SESSION_KEY}::guest`); } catch (e) { } }
function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY) || localStorage.getItem(`${SESSION_KEY}::guest`);
    if (!raw) return null;
    const p = JSON.parse(raw);
    if (!p || !Array.isArray(p.quiz) || !p.quiz.length) return null;
    const curIdx = Math.min(Math.max(0, +p.idx || 0), p.quiz.length - 1);
    return {
      savedAt: +p.savedAt || Date.now(), baseLabel: p.baseLabel || 'Full quiz', mode: p.mode || p.baseLabel || 'Full quiz',
      cfgMode: p.cfgMode || cfg.mode, idx: curIdx, answers: Array.isArray(p.answers) ? p.answers : [],
      sentences: Array.isArray(p.sentences) ? p.sentences : [],
      quiz: p.quiz.map(q => ({ ...q, rem: new Set(Array.isArray(q.rem) ? q.rem : []) }))
    };
  } catch (e) { return null; }
}
function resumeSession(s) {
  sentences = s.sentences; baseLabel = s.baseLabel; mode = s.mode;
  quiz = s.quiz; idx = s.idx; answers = s.answers; rounds = [];
  if (s.cfgMode && s.cfgMode !== 'Browse') cfg.mode = s.cfgMode;
  const isDict = quiz.some(q => q.dictOnly) || cfg.mode === 'Dictation';
  if (isDict) showDict(); else show();
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saveSession(); });

const HOLD_MS = 200, FIRM_SEL = 'button,.w,label.chk';
document.documentElement.style.setProperty('--hold', HOLD_MS + 'ms');
const firmOn = () => prog.touch === 'firm';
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
  const held = performance.now() - pr.t, moved = Math.hypot((e.clientX || pr.x) - pr.x, (e.clientY || pr.y) - pr.y);
  if (held < HOLD_MS || moved > 14) { e.preventDefault(); e.stopImmediatePropagation() }
}, true);

const CTRL = 'input,textarea,select,button,label,a';
let tapStart = null;
document.addEventListener('pointerdown', e => { tapStart = { x: e.clientX, y: e.clientY, ctrl: !!e.target.closest(CTRL) } }, true);
document.addEventListener('pointerup', e => {
  if (!tapStart || tapStart.ctrl) return;
  if (Math.hypot(e.clientX - tapStart.x, e.clientY - tapStart.y) > 10) return;
  const a = document.activeElement;
  if (a && (a.classList.contains('blank') || a.id === 'dt')) a.blur();
}, true);

const DARK_COLORS = { Violet: ['139,141,255', '176,125,255', '#0b0b1a'], Orange: ['255,122,0', '255,176,32', '#000'], Green: ['0,214,125', '0,240,170', '#00140a'], Blue: ['30,110,255', '0,190,255', '#fff'], Red: ['232,35,70', '255,110,80', '#fff'], Pink: ['255,45,146', '255,120,190', '#fff'] };
function applyDarkColor() {
  const c = DARK_COLORS[prog.dark] || DARK_COLORS.Violet, r = document.documentElement.style;
  r.setProperty('--dk', c[0]); r.setProperty('--dk2', c[1]); r.setProperty('--on-dk', c[2]);
}
function effTheme() { return prog.theme || ((window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light') }
function applyTheme() {
  try {
    const t = effTheme();
    document.documentElement.setAttribute('data-theme', t);
    const b = document.getElementById('theme');
    if (b) {
      b.textContent = t === 'dark' ? '☀️' : '🌙';
      b.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      b.setAttribute('aria-pressed', String(t === 'dark'));
      b.onclick = () => { prog.theme = effTheme() === 'dark' ? 'light' : 'dark'; saveProg(); applyTheme() };
    }
    const gb = document.getElementById('guideBtn');
    if (gb) gb.onclick = () => showGuide();
  } catch (e) { }
}
applyDarkColor();
applyTheme();

function recordProgress(ok, total) {
  const now = Date.now(); prog.rounds++; prog.ok += ok; prog.total += total;
  quiz.forEach(q => {
    const k = q.src.f + '#' + q.src.n, d = prog.due[k];
    if (q.bad.length) prog.due[k] = { box: 0, next: now + DAY * STEPS[0] };
    else if (d && d.next <= now) { const b = d.box + 1; if (b >= STEPS.length) delete prog.due[k]; else prog.due[k] = { box: b, next: now + DAY * STEPS[b] } }
  });
  saveProg();
}
function dueList() { const now = Date.now(); return LIBRARY.flatMap(withAudio).filter(s => { const d = prog.due[s.f + '#' + s.n]; return d && d.next <= now }) }
function bindSay() {
  app.querySelectorAll('[data-say]').forEach(b => b.onclick = () => {
    const ic = b.querySelector('.em-ico');
    if (ic) { ic.classList.add('em-pulse'); setTimeout(() => ic.classList.remove('em-pulse'), 1400) }
    playItem(quiz[+b.dataset.say]);
  });
}

function exitHtml() {
  return `<div class="row"><button class="sec ico exit-trigger" id="exit" type="button">${emoLabel(EMOJI_ICONS.exit, 'Exit')}</button></div>
  <div id="exitbox" class="exitbox exit-sheet" role="dialog" aria-live="polite">
    <div class="exit-sheet-head"><span class="exit-badge" aria-hidden="true">⚡</span><div><div class="exit-title">Leave this round?</div><div class="exit-sub">Your current answers in this session won't be saved.</div></div></div>
    <div class="row"><button id="exityes" class="exit-yes" type="button">Yes, exit</button><button class="sec exit-no" id="exitno" type="button">Stay</button></div>
  </div>`;
}
function bindExit() {
  const exBtn = document.getElementById('exit'), box = document.getElementById('exitbox');
  if (!exBtn || !box) return;
  exBtn.onclick = () => {
    const ic = exBtn.querySelector('.em-ico');
    if (ic) { ic.classList.remove('exit-swing'); void ic.offsetWidth; ic.classList.add('exit-swing'); }
    const open = !box.classList.contains('is-open');
    box.style.display = open ? 'flex' : 'none';
    requestAnimationFrame(() => box.classList.toggle('is-open', open));
  };
  document.getElementById('exitno').onclick = () => { box.classList.remove('is-open'); box.style.display = 'none'; };
  document.getElementById('exityes').onclick = () => { try { if (HAS_TTS) speechSynthesis.cancel() } catch (e) { } stopAudio(); clearSession(); home(); };
}

function settingsHtml() {
  const dd = (id, vals, cur) => {
    const opts = vals.map(v => `<button type="button" role="option" aria-selected="${String(v) == String(cur)}" class="c-dd-opt${String(v) == String(cur) ? ' selected' : ''}" data-val="${esc(String(v))}">${esc(String(v))}</button>`).join('');
    return `<div class="c-dd" id="${id}" data-value="${esc(String(cur))}"><button type="button" class="c-dd-btn" aria-expanded="false" aria-haspopup="listbox"><span class="c-dd-val">${esc(String(cur))}</span><span class="c-dd-arr">▾</span></button><div class="c-dd-menu" role="listbox">${opts}</div></div>`;
  };
  return `<div class="setgrid"><div class="setitem"><span>Sentences</span>${dd('cnt', [5, 10, 20], cfg.count)}</div><div class="setitem"><span>Words removed</span>${dd('wds', [2, 3, 4], cfg.words)}</div><div class="setitem"><span>Level</span>${dd('lvl', ['Beginner', 'Intermediate', 'Advanced'], cfg.level)}</div><div class="setitem"><span>Mode</span>${dd('mde', ['Fill blanks', 'Dictation', 'Read', 'Browse'], cfg.mode)}</div><div class="setitem"><span>Touch</span>${dd('tch', ['Normal', 'Firm'], prog.touch === 'firm' ? 'Firm' : 'Normal')}</div><div class="setitem"><span>Dark color</span>${dd('dkc', Object.keys(DARK_COLORS), prog.dark || 'Violet')}</div></div>`;
}
function bindSettings() {
  const ddHandlers = {};
  const setDdDisabled = (id, disabled) => { const dd = document.getElementById(id); if (!dd) return; const btn = dd.querySelector('.c-dd-btn'); if (btn) { btn.disabled = !!disabled; if (disabled) btn.setAttribute('aria-expanded', 'false') } if (disabled) dd.classList.remove('open'); };
  const sync = () => { const m = cfg.mode; setDdDisabled('cnt', m === 'Read' || m === 'Browse'); setDdDisabled('wds', m !== 'Fill blanks'); setDdDisabled('lvl', m !== 'Fill blanks'); };
  app.querySelectorAll('.c-dd').forEach(dd => {
    const btn = dd.querySelector('.c-dd-btn'), valEl = dd.querySelector('.c-dd-val');
    btn.onclick = e => { e.stopPropagation(); if (btn.disabled) return; const willOpen = !dd.classList.contains('open'); closeAllDropdowns(); dd.classList.toggle('open', willOpen); btn.setAttribute('aria-expanded', String(willOpen)); };
    dd.querySelectorAll('.c-dd-opt').forEach(opt => {
      opt.onclick = e => {
        e.stopPropagation(); const chosen = opt.dataset.val; dd.dataset.value = chosen; valEl.textContent = chosen;
        dd.querySelectorAll('.c-dd-opt').forEach(o => { const sel = o === opt; o.classList.toggle('selected', sel); o.setAttribute('aria-selected', String(sel)); });
        dd.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); if (ddHandlers[dd.id]) ddHandlers[dd.id](chosen);
      };
    });
  });
  ddHandlers.cnt = v => { cfg.count = +v }; ddHandlers.wds = v => { cfg.words = +v }; ddHandlers.lvl = v => { cfg.level = v };
  ddHandlers.dkc = v => { prog.dark = v; saveProg(); applyDarkColor() }; ddHandlers.tch = v => { prog.touch = v === 'Firm' ? 'firm' : 'normal'; saveProg() }; ddHandlers.mde = v => { cfg.mode = v; sync() };
  sync();
}

function showGuide() {
  stopAudio();
  const steps = [
    { n: '01', badge: 'Start', title: 'Pick a set or mix lessons', desc: 'Select any PDF under <strong>Your PDFs</strong> to jump straight in, or mix multiple parts with <strong>Review</strong> and <strong>Due today</strong>.', tip: 'Tap a lesson row to begin immediately', ui: `<div class="guide-stage"><div class="guide-mini-row"><span class="guide-pill-row spot-ring">01 · Everyday Spoken Routine (1–10)</span><button class="tile" type="button" tabindex="-1" style="padding:7px 12px;pointer-events:none">${emoLabel(EMOJI_ICONS.review, 'Review')}</button><button class="tile alt" type="button" tabindex="-1" style="padding:7px 12px;pointer-events:none">${emoLabel(EMOJI_ICONS.due, 'Due today')}</button></div></div>` },
    { n: '02', badge: 'Customize', title: 'Shape your mode & difficulty', desc: 'Switch between <strong>Fill blanks</strong>, <strong>Dictation</strong>, <strong>Read</strong>, and <strong>Browse</strong> in <strong>Settings</strong>, and tune word count or level.', tip: 'Live sync with your current settings', ui: `<div class="guide-stage"><div class="guide-mini-row"><span class="pill spot-ring">Mode: ${esc(cfg.mode)}</span><span class="pill">Level: ${esc(cfg.level)}</span><span class="pill">Sentences: ${esc(String(cfg.count))}</span></div></div>` },
    { n: '03', badge: 'Practice', title: 'Listen, tap any word, or translate', desc: 'Use <strong>Listen</strong> for audio, <strong>Hint</strong> for first-letter cues, <strong>Translate</strong> for Arabic meaning, and tap any word to hear &amp; inspect it.', tip: 'Type your answer, then press Check or Enter', ui: `<div class="guide-stage"><div class="guide-mini-row" style="margin-bottom:10px"><button class="sec ico spot-ring" type="button" tabindex="-1" style="pointer-events:none">${emoLabel(EMOJI_ICONS.listen, 'Listen')}</button><button class="sec ico" type="button" tabindex="-1" style="pointer-events:none">${emoLabel(EMOJI_ICONS.hint, 'Hint')}</button><button class="sec ico" type="button" tabindex="-1" style="pointer-events:none">${emoLabel(EMOJI_ICONS.translate, 'Translate')}</button></div><div class="guide-quote">"I usually <span class="guide-hl">wake up</span> around 7:30..."</div></div>` },
    { n: '04', badge: 'Mastery', title: 'Retry mistakes & stay on schedule', desc: 'After a round, tap <strong>Retry mistakes</strong> to drill missed items right away, then check <strong>Due today</strong> for spaced repetition.', tip: 'Missed sentences return at 1, 3, 7, 14 & 30 days', ui: `<div class="guide-stage"><div class="guide-mini-row"><button type="button" tabindex="-1" style="padding:7px 14px;pointer-events:none">Retake quiz</button><button class="sec spot-ring" type="button" tabindex="-1" style="padding:7px 14px;pointer-events:none">Retry mistakes</button><button class="tile alt" type="button" tabindex="-1" style="padding:7px 12px;pointer-events:none">${emoLabel(EMOJI_ICONS.due, 'Due today')}</button></div></div>` }
  ];
  app.innerHTML = `<div class="card guide-hero-card">
    <div class="guide-top"><div><span class="guide-kicker">Interactive Walkthrough</span><h2 style="margin:4px 0 0">How to use Sentence Quiz</h2><p class="muted" style="margin:4px 0 0;font-size:13.5px">Four quick steps to get the most out of every session.</p></div><button class="sec ico" id="gback" type="button">Back</button></div>
    <div class="guide-stepper" role="tablist" aria-label="Guide steps">${steps.map((s, i) => `<button type="button" role="tab" aria-selected="${i === 0}" class="guide-tab${i === 0 ? ' active' : ''}" data-gstep="${i}"><span>${s.n}</span><small>${s.badge}</small></button>`).join('')}</div>
    <div class="guide-grid">${steps.map((s, i) => `<article class="guide-box${i === 0 ? ' is-focus' : ''}" data-gcard="${i}"><div class="guide-box-head"><span class="guide-num">${s.n}</span><span class="guide-badge">${s.badge}</span></div><h3 class="guide-title">${s.title}</h3><p class="guide-desc">${s.desc}</p>${s.ui}<div class="guide-tip">✦ ${s.tip}</div></article>`).join('')}</div>
    <div class="actions" style="margin-top:18px"><button class="main" id="gstart" type="button">Start practicing now</button><button class="sec" id="greview" type="button">${emoLabel(EMOJI_ICONS.review, 'Mix PDFs')}</button></div>
  </div>`;
  bindPressPop();
  const tabs = [...app.querySelectorAll('[data-gstep]')], cards = [...app.querySelectorAll('[data-gcard]')];
  const focusStep = i => { tabs.forEach((t, idx) => { const on = idx === i; t.classList.toggle('active', on); t.setAttribute('aria-selected', String(on)); }); cards.forEach((c, idx) => c.classList.toggle('is-focus', idx === i)); if (cards[i]) cards[i].scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
  tabs.forEach(t => t.onclick = () => focusStep(+t.dataset.gstep));
  document.getElementById('gback').onclick = () => home(); document.getElementById('gstart').onclick = () => home(); document.getElementById('greview').onclick = () => reviewSelect();
}

let searchOpen = false, searchQ = '', listOpen = true;
function fileListHtml() {
  const q = searchQ.trim().toLowerCase();
  const items = LIBRARY.map((f, i) => ({ f, i })).filter(x => !q || x.f.name.toLowerCase().includes(q) || (/^\d+$/.test(q) && x.f.sentences.some(s => String(s.n) === q)));
  return items.length ? items.map(x => `<button class="item" type="button" data-f="${x.i}"><span><span class="t">${esc(x.f.name)}</span>${x.f.audio ? `<span class="badge">${emoTag(EMOJI_ICONS.listen)} AUDIO ${(x.f.name.match(/^\d+/) || [''])[0]}</span>` : ''}<span class="s">${x.f.sentences.length} sentences${x.f.tr ? ' · with translation' : ''}</span></span><span class="chev">›</span></button>`).join('') : '<p class="muted">No PDF matches your search.</p>';
}
function bindFiles() {
  app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const E = LIBRARY[+b.dataset.f]; sentences = withAudio(E); baseLabel = E.name; rounds = []; startQuiz(sentences.map(s => ({ s, forced: [] })), baseLabel); });
}
function home() {
  const n = dueList().length, acc = prog.total ? Math.round(prog.ok / prog.total * 100) : 0;
  const draft = loadSession();
  const resumeHtml = draft ? `<div class="card resume-card"><div><span class="guide-kicker">Saved progress</span><div class="resume-title">Resume last quiz?</div><div class="muted">${esc(draft.baseLabel)} · Sentence ${draft.idx + 1} of ${draft.quiz.length}</div></div><div class="row" style="margin-top:10px"><button class="main" id="resumeYes" type="button">Continue quiz</button><button class="sec" id="resumeNo" type="button">Dismiss</button></div></div>` : '';
  app.innerHTML = `${resumeHtml}
  <div class="stats"><span class="chip">Rounds <b>${prog.rounds}</b></span><span class="chip">Accuracy <b>${acc}%</b></span></div>
  <div class="tiles"><button class="tile" id="review" type="button"><b>${emoLabel(EMOJI_ICONS.review, 'Review')}</b><span>Mix several PDFs</span></button><button class="tile alt" id="due" type="button"><b>${emoLabel(EMOJI_ICONS.due, 'Due today')}</b><span>${n} sentence${n === 1 ? '' : 's'} to review</span></button></div>
  <div class="card"><div class="sechead"><button class="sec ico" id="arr" type="button" aria-label="Show or hide the list">${listOpen ? '▾' : '▸'}</button><h2>Your PDFs</h2><button class="sec ico" id="stg" type="button">${emoLabel(EMOJI_ICONS.search, 'Search')}</button></div>
  <div id="sbox" style="display:${searchOpen ? 'block' : 'none'}"><input id="sq" class="field" type="search" placeholder="Search by file name…" value="${esc(searchQ)}" autocomplete="off"></div>
  <div id="flist" style="display:${listOpen ? 'block' : 'none'}">${fileListHtml()}</div></div>
  <div class="card"><h2>Settings</h2>${settingsHtml()}</div>
  <p class="note">To add a new PDF, add its sentences, translation and audio timings to LIBRARY in app.js.</p>`;
  bindSettings(); bindFiles(); bindPressPop();
  const rYes = document.getElementById('resumeYes'); if (rYes && draft) rYes.onclick = () => resumeSession(draft);
  const rNo = document.getElementById('resumeNo'); if (rNo) rNo.onclick = () => { clearSession(); home(); };
  document.getElementById('review').onclick = () => reviewSelect();
  const sq = document.getElementById('sq');
  document.getElementById('due').onclick = () => { const d = dueList(); if (!d.length) { document.querySelector('#due span').textContent = 'Nothing due right now'; return } sentences = d; baseLabel = 'Due'; rounds = []; startQuiz(sentences.map(s => ({ s, forced: [] })), baseLabel); };
  document.getElementById('stg').onclick = () => { searchOpen = !searchOpen; document.getElementById('sbox').style.display = searchOpen ? 'block' : 'none'; if (searchOpen) { setList(true); sq.focus() } else { searchQ = ''; sq.value = ''; document.getElementById('flist').innerHTML = fileListHtml(); bindFiles(); bindPressPop() } };
  const setList = v => { listOpen = v; document.getElementById('flist').style.display = v ? 'block' : 'none'; document.getElementById('arr').textContent = v ? '▾' : '▸' };
  document.getElementById('arr').onclick = () => setList(!listOpen);
  sq.oninput = () => { searchQ = sq.value; document.getElementById('flist').innerHTML = fileListHtml(); bindFiles(); bindPressPop(); setList(true) };
}

const T1 = new Set('a about after again all also always am an and any are as at away back be because been before being between but by came can come could day did do does did done down each even every first for from get getting give go going good got had has have he her here him his how i if in into is it its just knew know last like little long look made make makes many may me more most much my never new next no not now of off on one only or other our out over own people said saw say says see she should so some still such take than that the their them then there these they thing think this those thought through time to too took two under up us use used very want was way we well went were what when where which while who why will with would year yes you your'.split(' '));
const T2 = new Set('able above accept across act actually add address afraid afternoon against age ago agree ahead air alive allow almost alone along already although among angry animal another answer anyone anything anyway appear apple area arm around arrive ask attention aunt baby bad bag bake ball bank basket bath battery beach bear beat beautiful become bed begin behind believe bell below belt best better big bike bill bird birth birthday bit bite black blanket blood blow blue board boat body bone book boot born borrow both bottom bowl box boy brain brave bread break breakfast bridge bright bring broken brother brown brush bubble bucket build burn business busy button buy cabin cake call camera candle car card care careful carpet carry case castle cat catch cause cell chain chair chalk chance change cheap check cheese chest chicken child chocolate choose church circle city class clean clear clever climb clock close cloth clothes cloud club coat coffee coin cold collect color comb company complete computer consider contain continue cook cool copy corner cost count country course cousin cover crazy cream cross crowd cry cup cut dad daily dance danger dark date daughter dead deal dear decide deep dentist describe desk dessert die different difficult dinner direction dirt dirty discover dish distance ditch doctor dog doll dollar door double draw drawer dream dress drink drive drop drum dry duck during dust ear early earn earth east easy eat edge egg eight elbow elevator else empty end enemy energy engine enjoy enough enter entire escape evening ever everyone everything exactly example exercise expect explain eye face fact fail fair fall family fan far farm fashion fast fat father fear feed feel feet fellow fence festival fever few field fight fill film final find fine finger finish fire fish five fix flag flash flat flight floor flower fly fog fold follow food fool foot force forest forget forgive fork form forward four free fresh fridge friend frog front fruit full fun funny future game garage garden gas gate giant gift girl glad glass glove glue goal goat gold grandfather grandmother grass great green ground group grow guess guest gun guy habit hair half hammer hand handle hang happen happy hard hat hate head hear heart heat heavy hello help hero hide high hill hit hold hole holiday home honey hope horse hospital hot hotel hour house however hundred hungry hunt hunter hurry hurt husband ice idea important inside interest internet invite iron island jacket jar jeans job join juice jump keep key kick kid kill kind king kiss kitchen knee knife knock ladder lady lake lamp land language large late laugh lay lazy lead leaf learn leave left leg lemon less lesson let letter level library lie life lift light line lion lip list listen live lock lonely lose lot love low lunch machine mad magic mail main man map mark market marry mask match matter meal mean meat medicine meet middle might mile milk million mind minute mirror miss mistake model moment money monkey month moon morning mother mountain mouse mouth move movie mud music must nail name napkin near neat neck need neighbor news nice night nine nobody noise noisy noon north nose note nothing notice number nurse nut ocean office often oil old once onion open orange order outside oven pack pad page pain paint pair pants paper parcel parent park part party pass passport past pay peace pen pencil pepper perhaps person pet phone piano pick picture pie piece pig pillow pink pipe place plan plane plant plate play please pocket point police pool poor pot potato pound pour power pray prepare present pretty price prince prize problem promise proud pull puppy purple push put quarrel quarter queen question quick quiet quite rabbit race radio rain rainbow rat reach read ready real really reason receive record red remember remove rent repeat reply rest rice rich ride right ring rise river road rock room rope round rubber rule ruler run sad safe sail salad salt same sand save scared scene school scissors sea season seat second secret seem sell send sense serve set seven several shadow shake shape share sharp sheep shelf shine ship shirt shoe shoot shop short shot shoulder show shower shut shy sick side sign silent silver simple sing sink sister sit six size skin skirt sky sleep sleepy slice slow small smart smell smile smoke snack snake snow soap soccer sock sofa soft soldier somebody someone something sometimes son song soon sorry sound soup south space speak special speed spend spider spoon sport spot spring square stage stair stamp stand star start state station stay steal step stick stomach stone stop store storm story straight strange street strong student study stuff subway suddenly sugar suit summer sun supper sure surprise sweater sweet swim swing table tail talk tall tank tape taste tax tea teach teacher team television tell ten tent test thank thick thief thin third thirsty thirty though thousand three throw thumb ticket tie tiger tiny tired today together toilet tomato tomorrow tonight tool tooth top touch tourist toward towel tower town toy trade traffic train trash travel tray tree trick trip trouble truck true trust truth try tube turkey turn twenty twin type umbrella uncle understand uniform until useful usual vacation vegetable village visit voice wait wake walk wall wallet war warm wash watch water wave wear weather week weight welcome west wet white whole wide wife wild win wind window wing winter wish within without wolf woman wonder wood word worker world worry wrist write wrong yard yellow yesterday young zero'.split(' '));
function forms(w) { const f = [w];['s', 'es', 'ed', 'd', 'ing', 'ly', 'er', 'est'].forEach(x => { if (w.endsWith(x) && w.length > x.length + 2) { const b = w.slice(0, -x.length); f.push(b, b + 'e'); if (/(.)\1$/.test(b)) f.push(b.slice(0, -1)) } }); if (/(ies|ied)$/.test(w)) f.push(w.slice(0, -3) + 'y'); return f }
const inSet = (S, w) => forms(w).some(x => S.has(x));
const CONTR = new Set('im youre theyre were hes shes its thats whats hows wheres theres heres lets ive youve weve theyve ill youll dont doesnt didnt couldnt wouldnt shouldnt isnt arent wasnt werent wont cant hey let'.split(' '));
const isSimple = w => inSet(T1, w) || CONTR.has(w);
const FUNC = new Set('a an the and or but so of to in on at by for with from as is am are be was were been it its i me my you your he him his she her we us our they them their this that these those do does did can will would'.split(' '));
function candidatesCore(tokens, level) {
  const base = tokens.map((t, i) => ({ i, w: norm(t), t })).filter(x => x.w.length >= 2 && !/[\d\u2014]/.test(x.t));
  const pick = f => base.filter(f).map(x => x.i);
  if (level === 'Beginner') { const easy = pick(x => inSet(T1, x.w) || inSet(T2, x.w)); return easy.length >= cfg.words ? easy : pick(() => true) }
  const mid = pick(x => !isSimple(x.w) && x.w.length >= 3);
  if (level === 'Intermediate') return mid.length ? mid : pick(() => true);
  let adv = pick(x => !isSimple(x.w) && x.w.length >= 4);
  if (adv.length < cfg.words * 2) adv = adv.concat(pick(x => !isSimple(x.w) && x.w.length === 3));
  if (adv.length < cfg.words * 2) adv = adv.concat(pick(x => isSimple(x.w) && !CONTR.has(x.w) && !FUNC.has(x.w) && x.w.length >= 4 && !adv.includes(x.i)));
  if (adv.length < cfg.words) {
    const bad = w => CONTR.has(w) ? 2 : (FUNC.has(w) ? 1 : 0);
    const rest = base.filter(x => !adv.includes(x.i)).sort((a, b) => (bad(a.w) - bad(b.w)) || (b.w.length - a.w.length));
    for (const x of rest) { if (adv.length >= cfg.words) break; adv.push(x.i) }
  }
  return adv.length ? adv : (mid.length ? mid : pick(() => true));
}
function candidates(tokens, level) {
  const c = candidatesCore(tokens, level);
  if (level === 'Advanced' || c.length >= cfg.words * 2) return c;
  const extra = tokens.map((t, i) => ({ i, w: norm(t), t })).filter(x => x.w.length >= 2 && !/[\d\u2014]/.test(x.t) && !c.includes(x.i)).sort((a, b) => b.w.length - a.w.length);
  return c.concat(extra.slice(0, cfg.words * 2 - c.length).map(x => x.i));
}

let revSel = new Set(), revOpen = true;
function startReview() { const ids = [...revSel].sort((a, b) => a - b); sentences = ids.flatMap(i => withAudio(LIBRARY[i])); baseLabel = 'Review (' + ids.length + ' PDF' + (ids.length === 1 ? '' : 's') + ')'; rounds = []; startQuiz(sentences.map(s => ({ s, forced: [] })), baseLabel); }
function reviewSelect() {
  app.innerHTML = `<div class="card"><div class="sechead"><button class="sec ico" id="rarr" type="button" aria-label="Show or hide the list">${revOpen ? '▾' : '▸'}</button><h2>Review — choose the PDFs to mix</h2></div><input id="rq" class="field" type="search" placeholder="Search by file name…" autocomplete="off"><div class="row" style="margin:0 0 6px"><button class="sec ico" id="rall" type="button">Select all</button><button class="sec ico" id="rnone" type="button">Clear</button></div><div id="rlist" style="display:${revOpen ? 'block' : 'none'}"></div><p class="note" id="rcount"></p></div><div class="card"><h2>Settings</h2>${settingsHtml()}</div><div class="actions"><button class="main" id="rgo" type="button">Start review</button><button class="sec" id="rback" type="button">Back</button></div>`;
  bindSettings(); bindPressPop();
  const count = () => { document.getElementById('rcount').textContent = revSel.size + ' PDF' + (revSel.size === 1 ? '' : 's') + ' selected' };
  const visible = () => { const f = document.getElementById('rq').value.trim().toLowerCase(); return LIBRARY.map((e, i) => ({ e, i })).filter(x => !f || x.e.name.toLowerCase().includes(f)) };
  const draw = () => { document.getElementById('rlist').innerHTML = visible().map(x => `<label class="chk"><input type="checkbox" data-r="${x.i}"${revSel.has(x.i) ? ' checked' : ''}><span>${esc(x.e.name)} <small>· ${x.e.sentences.length} sentences</small></span></label>`).join('') || '<p class="muted">No PDF matches your search.</p>'; app.querySelectorAll('[data-r]').forEach(c => c.onchange = () => { if (c.checked) revSel.add(+c.dataset.r); else revSel.delete(+c.dataset.r); count() }); count(); };
  const setOpen = v => { revOpen = v; document.getElementById('rlist').style.display = v ? 'block' : 'none'; document.getElementById('rarr').textContent = v ? '▾' : '▸' };
  document.getElementById('rarr').onclick = () => setOpen(!revOpen); document.getElementById('rq').oninput = () => { setOpen(true); draw() };
  document.getElementById('rall').onclick = () => { visible().forEach(x => revSel.add(x.i)); draw() }; document.getElementById('rnone').onclick = () => { revSel.clear(); draw() };
  document.getElementById('rback').onclick = () => home(); document.getElementById('rgo').onclick = () => { if (!revSel.size) { document.getElementById('rcount').textContent = 'Choose at least one PDF first.'; return } startReview(); };
  draw();
}

function mixPick(list, count) {
  const g = {}; shuffle(list).forEach(x => { (g[x.s.f] = g[x.s.f] || []).push(x) });
  const keys = Object.keys(g); if (keys.length < 2) return shuffle(list).slice(0, count);
  const out = []; let last = null;
  while (out.length < count && keys.some(k => g[k].length)) {
    let opts = keys.filter(k => g[k].length); if (opts.length > 1 && last && Math.random() > 0.25) opts = opts.filter(k => k !== last);
    let r = Math.random() * opts.reduce((a, k) => a + g[k].length, 0), k = opts[opts.length - 1];
    for (const o of opts) { r -= g[o].length; if (r < 0) { k = o; break } }
    out.push(g[k].pop()); last = k;
  }
  return out;
}

function startQuiz(list, label) {
  mode = label;
  if (cfg.mode === 'Browse') { clearSession(); showBrowse(list.map(x => x.s)); return }
  prog.rn = (prog.rn || 0) + 1;
  const isDictRetry = list.length > 0 && list.every(x => x.dictOnly);
  const pick = mixPick(list, cfg.mode === 'Read' ? list.length : cfg.count);
  quiz = pick.map(({ s, forced, dictOnly }) => {
    const tokens = s.t.split(' '), cand = candidates(tokens, cfg.level), need = Math.min(cfg.words, cand.length);
    const first = shuffle(forced.filter(i => cand.includes(i))).slice(0, need), left = need - first.length;
    const key = s.f + '#' + s.n, U = prevRem[key] || {};
    const tier = i => cfg.level === 'Advanced' ? (isSimple(norm(tokens[i])) ? 3 : (inSet(T2, norm(tokens[i])) ? 1 : 0) + (norm(tokens[i]).length < 4 ? 1 : 0)) : 0;
    const rest = shuffle(cand.filter(i => !first.includes(i))).sort((a, b) => ((U[a] || 0) - (U[b] || 0)) || (tier(a) - tier(b))).slice(0, left);
    if (cfg.mode !== 'Read' && cfg.mode !== 'Dictation' && !dictOnly) { first.concat(rest).forEach(i => { U[i] = prog.rn }); prevRem[key] = U }
    return { src: s, tokens, rem: new Set(first.concat(rest)), full: s.t, num: s.n, bad: [], dictOnly: !!dictOnly };
  });
  saveProg(); idx = 0; answers = []; saveSession();
  if (isDictRetry) showDict(); else show();
}

const GLOSS = { "5-minute": "خمس دقايق", "7:30": "سبعة ونص", "7:45": "سبعة وخمسة وأربعين", "911": "رقم الطوارئ", "a": "أداة نكرة (واحد)", "about": "عن / حوالي", "add": "يضيف", "address": "عنوان", "after": "بعد", "air": "الجو", "aisle": "ممر بين الرفوف", "alarm": "منبه", "alive": "حيّ / نشيط", "also": "أيضًا / برضه", "always": "دايمًا", "amazon": "أمازون", "an": "أداة نكرة (واحد)", "and": "و", "any": "أي", "anyone": "أي حد", "anyway": "المهم / على أي حال", "apple": "أبل", "appointment": "موعد", "appreciate": "بقدّر", "are": "يكونوا (للجمع)", "arms": "دراعين", "around": "حوالي / حوالين", "at": "عند / في", "available": "متاح", "away": "بعيد / (right away = فورًا)", "back": "ضهر", "bag": "شنطة", "bath": "حمام (استحمام)", "because": "لأن", "bed": "سرير", "bedroom": "أوضة النوم", "before": "قبل", "best": "أفضل", "big": "كبير", "bit": "شوية", "blanket": "بطانية", "body": "جسم", "booked": "حجزت", "breakfast": "فطار", "brush": "يغسل بالفرشاة / يفرّش", "bubbles": "فقاقيع", "buddy": "صاحب", "building": "مبنى", "busy": "مشغول", "by": "جنب / عند", "cafe": "كافيه", "café": "كافيه", "california": "كاليفورنيا", "call": "اتصل", "calming": "مريح للأعصاب", "can": "يقدر / ممكن", "card": "كارت", "cart": "عربية التسوق", "carton": "علبة كرتون", "case": "حالة", "cash": "كاش", "catch": "يلحق / يمسك", "ceiling": "سقف", "cheaper": "أرخص", "check": "يراجع / يتأكد", "checked": "راجعت", "checkout": "الكاشير / الدفع", "chill": "هادي / مريح", "chilly": "ساقع شوية", "clean": "نظيف", "cleaned": "نضّفت", "cleaning": "تنضيف", "clock": "ساعة", "close": "يقفل", "closes": "بيقفل", "clothes": "هدوم", "code": "رمز / كود", "coffee": "قهوة", "comes": "بتيجي / بتدخل", "coming": "جاي", "confirmation": "تأكيد", "couldn't": "ما قدرش", "crazy": "مجنون / زحمة جدًا", "cup": "كوباية", "customer": "عميل", "daily": "يومي", "date": "تاريخ", "day": "يوم", "decent": "معقول / كويس", "delivery": "توصيل", "desk": "مكتب", "did": "فعل مساعد للماضي", "dinner": "عشا", "discount": "خصم", "dishes": "مواعين", "dmv": "إدارة المرور", "do": "يعمل / فعل مساعد", "doesn't": "مش (للمفرد)", "don't": "ما (نفي)", "door": "باب", "down": "لتحت", "downtown": "وسط البلد", "dressed": "لابس", "drive": "يسوق", "drive-thru": "خدمة الطلب من العربية", "driver": "سواق", "driver's": "بتاع السواق", "drop": "يبعت / يرمي", "early": "بدري", "edge": "طرف / حافة", "emergency": "طوارئ", "empty": "فاضي", "enjoy": "يستمتع", "enter": "يدخل", "episode": "حلقة", "errands": "مشاوير", "especially": "خصوصًا", "evening": "مساء", "every": "كل", "everyone": "كل واحد", "exact": "دقيق", "excuse": "لو سمحت / عذرًا", "exit": "مخرج", "expiration": "انتهاء الصلاحية", "eyes": "عيون", "favorite": "مفضل", "feel": "يحس", "feels": "بيبقى / بيحس", "feet": "رجلين", "figuring": "أعرف / أكتشف", "finally": "أخيرًا", "fine": "تمام", "first": "أول", "fit": "يظبط (مقاس)", "five": "خمسة", "fix": "يظبط", "fixing": "بظبّط", "flat": "مفرود", "food": "أكل", "for": "لـ / عشان", "free": "متفرغ", "freeway": "طريق سريع", "fresh": "فريش / طازة", "friend": "صاحب", "front": "قدام", "fruit": "فاكهة", "gas": "بنزين", "get": "يجيب / ياخد / يوصل", "go": "يروح", "goes": "بيروح / متجه", "going": "رايح / ماشي", "good": "كويس", "got": "جاب / وصل / بقى", "gps": "نظام ملاحة", "grab": "أجيب بسرعة", "grabbing": "باخد بسرعة", "groceries": "مشتريات البقالة", "grocery": "بقالة", "guys": "يا جماعة", "gym": "جيم", "hair": "شعر", "have": "عنده / ياخد", "having": "وجود", "heading": "متجه / خارج", "hear": "يسمع", "hello": "أهلاً", "help": "مساعدة", "helps": "بيساعد", "here": "هنا", "hey": "هاي", "hitting": "رايح (الجيم)", "holding": "ماسك", "hop": "يقفز / يدخل بسرعة", "hot": "سخن", "housework": "شغل البيت", "how": "إزاي / كام", "how's": "إزاي (how is)", "i": "أنا", "i'll": "أنا هـ", "i'm": "أنا (am)", "id": "هوية", "if": "لو", "in": "في", "into": "جوه", "is": "يكون (للمفرد)", "it": "هو / هي (لغير العاقل)", "it's": "هو / هي (it is)", "item": "حاجة / سلعة", "just": "بس / لسه / توّي", "keep": "يحتفظ / يخلّي", "key": "مفتاح / رمز", "kick": "يرفس / يشيل / يزق", "kitchen": "مطبخ", "knock": "يخبط / يخلّص", "know": "يعرف", "last": "آخر", "late": "متأخر", "later": "بعدين", "leave": "يسيب", "left": "ساب", "let": "يخلّي / يسيب", "let's": "خلينا", "license": "رخصة", "lie": "أتمدد / أرقد", "light": "خفيف", "lights": "بتنوّر", "like": "بحب", "line": "طابور", "little": "شوية", "lives": "حياة", "living": "معيشة", "location": "موقع", "long": "طويل", "look": "يبص", "looks": "شكله / بيبان", "loud": "عالي", "lunch": "غدا", "lying": "نايم / ممدد", "made": "عملت / رتّبت", "make": "يعمل / يتأكد", "makes": "بيعمل", "makeup": "مكياج", "may": "قد / ربما", "me": "أنا (لي)", "meet": "يقابل", "milk": "لبن", "minutes": "دقايق", "mom": "ماما", "more": "أكتر", "morning": "صبح", "moving": "بتحرك", "much": "كام / كتير", "my": "بتاعي", "near": "قريب من", "nearest": "أقرب", "neat": "مرتب", "need": "محتاج", "next": "بعد كده / جنب", "night": "ليل", "now": "دلوقتي", "number": "رقم", "of": "من / بتاع", "off": "يشيل / بعيد", "oil": "زيت", "olive": "زيتون", "on": "على", "one": "واحد", "online": "أونلاين", "open": "مفتوح", "or": "أو", "order": "طلب", "organized": "منظّم", "our": "بتاعنا", "out": "بره", "over": "فوق / على جنب", "own": "الخاص", "package": "طرد", "park": "يركن", "parking": "ركنة / موقف", "past": "جنب / يعدّي", "pay": "دفع", "people": "ناس", "phone": "تليفون", "pickup": "استلام", "pillow": "مخدة", "pillows": "مخدات", "pin": "دبوس (علامة موقع)", "plug": "يدخل / يوصّل", "prices": "أسعار", "pull": "يشد / يوقف", "put": "يحط", "quick": "سريع", "quiet": "هدوء", "rather": "بالأحرى", "reach": "يوصل لـ / يمد / يرفع", "ready": "جاهز", "really": "فعلًا", "receipt": "إيصال", "refund": "استرداد فلوس", "required": "كانت بتطلب", "restroom": "دورة المياه", "rice": "رز", "right": "بالظبط / على طول", "rings": "بيرن", "rinse": "شطف / دش سريع", "road": "طريق", "room": "أوضة", "routine": "روتين", "run": "أخلّص / يجري", "running": "رايح بسرعة / متأخر", "safe": "بأمان", "sales": "مبيعات", "saturday": "السبت", "say": "يقول", "schedule": "جدول", "see": "يشوف", "serious": "خطير", "service": "خدمة", "shampoo": "شامبو", "she": "هي", "sheets": "ملايات", "shopping": "تسوق", "show": "مسلسل", "shower": "دش", "signature": "إمضاء", "simple": "بسيط", "since": "بما إن", "sink": "حوض", "sister": "أخت", "sit": "يقعد", "size": "مقاس", "sleeping": "نوم", "sleepy": "نعسان", "so": "عشان / فـ", "soap": "صابون", "some": "شوية / بعض", "sometimes": "ساعات / أحيانًا", "sound": "صوت", "soup": "شوربة", "squeeze": "أعدّي (بصعوبة)", "stand": "يقف", "standing": "واقف", "stare": "يبص", "start": "يبدأ", "station": "محطة", "stay": "يبقى / يظل", "stays": "يفضل", "still": "لسه", "stop": "يقف / يبطل", "store": "متجر", "straight": "مفرود", "street": "شارع", "stretch": "يتمطى", "strictly": "فقط / حصريًا", "sun": "شمس", "super": "جدًا", "sure": "متأكد", "sweaty": "عرقان", "take": "ياخد / يقبل", "takes": "بتاخد", "tax": "ضريبة", "tea": "شاي", "teeth": "سنان", "tell": "يحكي", "text": "رسالة نصية", "than": "من (أرخص من)", "thank": "يشكر", "that": "ده / أن", "the": "أداة تعريف (ال)", "their": "بتاعهم / لهم", "then": "بعدين", "there": "فيه / هناك", "they": "هم", "thing": "حاجة", "this": "ده / دي", "though": "برضه", "through": "من خلال", "tidy": "يرتب", "tidying": "ترتيب", "time": "وقت", "to": "إلى / لـ", "toast": "توست", "today": "النهارده", "told": "قالت", "tomorrow": "بكرة", "tonight": "الليلة", "took": "خد", "toward": "ناحية", "tracking": "تتبع", "traffic": "زحمة", "try": "يحاول", "tub": "بانيو", "uk": "بريطانيا", "unwind": "يسترخي", "up": "فوق", "ups": "يو بي إس (شركة شحن)", "use": "يستخدم", "usually": "عادةً", "valid": "ساري", "vegetables": "خضار", "wait": "يستنى", "wake": "يصحى / يفوّق", "wakes": "بتفوّق", "walk": "يمشي", "walking": "مشي", "warm": "دافي", "washing": "غسيل", "watched": "اتفرجت على", "water": "مية", "way": "بكتير / طريق", "week": "أسبوع", "weekends": "الويك إند", "welcome": "على الرحب والسعة", "went": "رحت", "what": "إيه", "what's": "إيه (what is)", "when": "لما / متى", "where": "فين", "which": "أنهي / اللي", "while": "بينما", "whole": "كله", "window": "شباك", "with": "مع", "works": "شغال", "yesterday": "امبارح / أمس", "you": "إنت", "you're": "إنت (you are)", "your": "بتاعك", "405": "طريق 405 السريع", "accident": "حادثة", "beach": "البحر / الشاطئ", "blocking": "قافلة / مانعة", "box": "درج / صندوق", "bumper": "الإكصدام", "bumper-to-bumper": "زحمة واقفة", "car": "عربية", "change": "تغيير", "delay": "التأخير", "directions": "الاتجاهات", "due": "محتاجة / مستحقة", "estimate": "تقدير التكلفة", "follow": "اتبع / امشي ورا", "gave": "ادتني", "glove": "قفاز", "instructions": "التعليمات", "insurance": "التأمين", "lanes": "حارات", "maintenance": "صيانة", "maps": "الخرائط", "neighborhood": "المنطقة / الحي", "pulled": "اتوقفت", "renew": "أجدد", "screen": "الشاشة", "self-checkout": "الدفع الذاتي", "shop": "ورشة / محل", "sorry": "آسف", "spot": "مكان", "structure": "الجراج / المبنى", "tough": "صعب", "two": "اتنين", "was": "(كان)", "account": "حساب", "amount": "مبلغ", "ask": "يسأل / يطلب", "asks": "يطلب / يسأل", "assistance": "مساعدة", "autopay": "دفع تلقائي", "availability": "الأوقات المتاحة / التوافر", "basic": "أساسي", "bill": "فاتورة", "but": "لكن / بس", "came": "طلع / جاء", "charge": "يفرض رسوم / يحاسِب", "check-in": "تسجيل الدخول / الوصول", "clinic": "عيادة", "contact": "تواصل / اتصال", "credit": "ائتمان / كريدت", "dentist": "طبيب أسنان", "document": "مستند / وثيقة", "electric": "كهربائي / كهرباء", "email": "إيميل / بريد إلكتروني", "expected": "متوقع", "extra": "إضافي", "fee": "رسوم", "feedback": "تقييم / ملاحظات", "from": "من", "guest": "ضيف", "had": "كان عنده / اضطر", "higher": "أعلى", "info": "معلومات", "inquiry": "استفسار", "issue": "مشكلة", "landlord": "صاحب البيت / المؤجر", "leak": "تسريب", "leasing": "إيجار / تأجير", "management": "الإدارة", "miss": "يفوّت / يفتقد", "never": "أبدًا / عمره ما", "notice": "إشعار / تنبيه", "nurse": "ممرضة / ممرض", "office": "مكتب", "once": "بمجرد ما / أول ما", "overnight": "طوال الليل / للمبيت", "payment": "دفع / سداد", "permission": "إذن / موافقة", "permit": "تصريح", "policy": "سياسة", "press": "اضغط", "procedure": "إجراء / خطوات", "proof": "إثبات / دليل", "reminder": "تذكير", "rent": "إيجار", "representative": "ممثل خدمة", "requirement": "شرط / متطلب", "reschedule": "إعادة جدولة موعد", "return": "إرجاع", "ride": "مشوار / رحلة", "rip": "يقطع / ينزع", "save": "يحفظ", "scan": "مسح ضوئي / سكان", "screenshot": "لقطة شاشة / سكرين شوت", "set": "يضبط / يحدد", "shoot": "يبعت بسرعة / يرسل", "shutoff": "قطع / إغلاق (مية أو كهرباء)", "sweeping": "كنس / تنظيف", "tags": "بطاقات الأسعار / التيكت", "taped": "لزّق / ثبت بشريط لاصق", "thursday": "الخميس", "total": "إجمالي", "uber": "أوبر", "update": "تحديث / طمنّي", "urgent": "طارئ / عاجل", "we": "إحنا / نحن", "won't": "مش هـ / لن", "zero": "صفر" };
const PHRASES = [["wake up", "يصحى من النوم"], ["stop sleeping", "يبطل نوم"], ["right away", "فورًا / على طول"], ["get up", "يقوم من السرير"], ["get out of bed", "يخرج من السرير"], ["got up", "قمت من السرير"], ["sit up", "يعدّل قعدته"], ["stand up", "يقف"], ["stare up", "يبص لفوق"], ["kick off", "يزق / يشيل (بحركة)"], ["walk out of", "يمشي بره"], ["pull over", "يوقف على جنب"], ["in case of", "في حالة"], ["in case", "تحسبًا لو"], ["out for delivery", "خرجت للتوصيل"], ["hop in", "أدخل بسرعة"], ["knock out", "أخلّص بسرعة"], ["catch up", "نتكلم ونتابع أخبار بعض"], ["meet up", "يتقابل"], ["grab some", "أجيب شوية"], ["drop me a pin", "ابعتلي موقعك على الخريطة"], ["plug it into", "أدخله في"], ["figuring out", "أعرف / أكتشف"], ["go for", "يختار"], ["take apple pay", "تقبلوا أبل باي"], ["a bit", "شوية"], ["next to", "جنب"], ["right next to", "جنب بالظبط"], ["have a bath", "آخد حمام"], ["have a shower", "آخد دش"], ["take a shower", "آخد دش"], ["hitting the gym", "رايح الجيم"], ["living room", "الصالة"], ["light lunch", "غدا خفيف"], ["late night", "سهرة لوقت متأخر"], ["customer service", "خدمة العملاء"], ["expiration date", "تاريخ الصلاحية"], ["tracking number", "رقم التتبع"], ["gas station", "محطة بنزين"], ["phone number", "رقم التليفون"], ["street parking", "ركنة في الشارع"], ["sales tax", "ضريبة المبيعات"], ["alarm clock", "منبه"], ["key code", "رمز الدخول"], ["text confirmation", "تأكيد برسالة نصية"], ["get moving", "أبدأ أتحرك"], ["at first", "في الأول"], ["first thing", "أول حاجة"], ["have a good one", "يومك حلو"], ["or rather", "أو بالأحرى"], ["squeeze right past", "أعدّي بجانبك"], ["way cheaper", "أرخص بكتير"], ["running late", "متأخر"], ["running to", "رايح بسرعة إلى"], ["do the shopping", "أتسوق"], ["do the housework", "أخلّص شغل البيت"], ["make sure", "اتأكد"], ["front door", "باب الشقة"], ["wait in line", "أستنى في الطابور"], ["stop at", "نقف عند"], ["on you", "معاك"], ["on the road", "على الطريق"], ["coming out to", "السعر هيطلع كام"], ["heading out", "خارج"], ["out the door", "من الباب"], ["so i can", "عشان أقدر"], ["let me", "خليني"], ["let me tell you about", "خليني أحكيلك عن"], ["a little", "شوية"], ["up to", "لحد"], ["pulled over", "اتوقفت على جنب"], ["just in case", "تحسبًا لو"], ["parking spot", "مكان ركن"], ["glove box", "درج العربية"], ["body shop", "ورشة سمكرة"], ["oil change", "تغيير زيت"], ["driver's license", "رخصة القيادة"], ["routine maintenance", "صيانة دورية"], ["free estimate", "تقدير مجاني"], ["is due for", "محتاجة"], ["close to", "قريبة من"], ["right now", "دلوقتي"]];
const PH = PHRASES.map(([k, g]) => ({ w: k.split(' '), g }));
function coreOf(sg) { const m = sg.match(/^([^A-Za-z0-9']*)(.*?)([^A-Za-z0-9']*)$/); return { pre: m[1], core: m[2], post: m[3] } }
function wordParts(q) { const parts = []; q.tokens.forEach((t, ti) => { t.split(/(\u2014)/).forEach(sg => { if (!sg) return; if (sg === '\u2014') { parts.push({ sep: sg, ti }); return } parts.push({ ...coreOf(sg), ti }) }) }); return parts; }
function lookupGloss(rawWord) {
  const w = (rawWord || '').toLowerCase().replace(/['‘’]/g, "'").trim();
  if (!w) return '';
  if (Object.prototype.hasOwnProperty.call(GLOSS, w)) return GLOSS[w];
  for (const f of forms(w)) { if (Object.prototype.hasOwnProperty.call(GLOSS, f)) return GLOSS[f]; }
  const noPoss = w.replace(/'s$/, '');
  if (noPoss !== w && Object.prototype.hasOwnProperty.call(GLOSS, noPoss)) return GLOSS[noPoss];
  if (w.endsWith('s') && w.length > 3) { const sing = w.slice(0, -1); if (Object.prototype.hasOwnProperty.call(GLOSS, sing)) return GLOSS[sing]; }
  return '';
}
const normPhraseTok = s => s.toLowerCase().replace(/['‘’]/g, '');
function tappableHtml(q, marks) {
  const parts = wordParts(q), cIdx = [];
  parts.forEach((p, i) => { if (p.core) cIdx.push(i) });
  const cores = cIdx.map(i => normPhraseTok(parts[i].core)), phr = new Array(cIdx.length).fill(-1);
  PH.forEach((p, pi) => {
    const pw = p.w.map(normPhraseTok);
    for (let st = 0; st + pw.length <= cores.length; st++) {
      if (pw.every((x, k) => cores[st + k] === x)) {
        for (let k = 0; k < pw.length; k++) { if (phr[st + k] < 0 || PH[phr[st + k]].w.length < pw.length) phr[st + k] = pi; }
      }
    }
  });
  let html = '', last = -1, wi = 0;
  parts.forEach(p => {
    if (last >= 0 && p.ti !== last) html += ' '; last = p.ti;
    if (p.sep) { html += p.sep; return }
    if (!p.core) { html += esc(p.pre + p.post); return }
    const mk = marks && marks[p.ti] ? ' ' + marks[p.ti] : '';
    html += esc(p.pre) + `<span class="w${mk}" role="button" tabindex="0" data-w="${esc(p.core)}" data-p="${phr[wi]}">${esc(p.core)}</span>` + esc(p.post); wi++;
  });
  return html;
}
function speakWord(t) {
  if (!HAS_TTS) return;
  try { stopAudio(); speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t), v = pickVoice(); if (v) u.voice = v; u.lang = v ? v.lang : 'en-US'; u.rate = Math.min(voiceCfg.rate, 1); speechSynthesis.speak(u) } catch (e) { }
}
function showGloss(w) {
  const hadOpen = w.querySelector('.g');
  document.querySelectorAll('.g').forEach(g => g.remove());
  if (hadOpen) return;
  const g = lookupGloss(w.dataset.w), pi = +w.dataset.p;
  const b = document.createElement('span'); b.className = 'g'; b.dir = 'rtl'; b.lang = 'ar';
  const mainText = g ? esc(g) : '<span class="muted">غير مضافة في القاموس بعد</span>';
  b.innerHTML = mainText + (pi >= 0 ? `<span class="ph">${esc(PH[pi].w.join(' '))} = ${esc(PH[pi].g)}</span>` : '');
  w.appendChild(b);
  const r = b.getBoundingClientRect(), W = document.documentElement.clientWidth;
  const dx = r.left < 8 ? 8 - r.left : (r.right > W - 8 ? W - 8 - r.right : 0);
  if (dx) b.style.transform = 'translateX(calc(-50% + ' + dx + 'px))';
}
function bindWords(el) { el.querySelectorAll('.w').forEach(w => { w.onclick = e => { e.stopPropagation(); showGloss(w); speakWord(w.dataset.w) }; w.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); w.click() } } }) }
document.addEventListener('click', e => { if (!e.target.closest('.w')) document.querySelectorAll('.g').forEach(g => g.remove()) });
const TAPNOTE = '<p class="note tapnote">Tap any word to see its meaning and hear it.</p>';
function insertTapNoteAfter(el) {
  if (!el) return;
  const next = el.nextElementSibling;
  if (next && next.classList.contains('tapnote')) next.remove();
  el.insertAdjacentHTML('afterend', TAPNOTE);
}

const soundOn = q => HAS_TTS || !!q.src.u;
const speedHtml = () => `<label class="speed">Speed <input type="range" id="qspd" min="0.5" max="1.5" step="0.05" value="${voiceCfg.rate}"> <span id="qspv">${voiceCfg.rate.toFixed(2)}x</span></label>`;
const qhead = q => `<div class="qhead"><span>Sentence ${idx + 1} of ${quiz.length}</span><span class="pill">${esc(q.src.f || '')}</span></div><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${quiz.length}" aria-valuenow="${idx}"><i style="width:${idx / quiz.length * 100}%"></i></div>`;
function bindExtras(q) {
  const tb = document.getElementById('trn');
  if (tb) tb.onclick = () => { const t = document.getElementById('trb'), on = t.style.display === 'none'; t.style.display = on ? 'block' : 'none'; t.textContent = on ? q.src.ar : '' };
  const qs = document.getElementById('qspd');
  if (qs) qs.oninput = () => { voiceCfg.rate = +qs.value; document.getElementById('qspv').textContent = voiceCfg.rate.toFixed(2) + 'x' };
  bindSay(); bindExit(); bindPressPop();
}
function showFeedback(good, html) { const fb = document.getElementById('fb'); fb.style.display = 'block'; fb.className = 'fb ' + (good ? 'ok' : 'bad'); fb.innerHTML = html; }
let _cx = null;
function fitBlank(b) {
  try {
    if (!_cx) _cx = document.createElement('canvas').getContext('2d'); b.style.fontSize = '';
    const cs = getComputedStyle(b), fs = parseFloat(cs.fontSize); _cx.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    const pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + 18, tw = Math.ceil(_cx.measureText(b.value || b.placeholder || '').width);
    const avail = Math.max(120, (b.parentElement ? b.parentElement.clientWidth : 320) - 8);
    if (tw + pad > avail) { b.style.fontSize = Math.max(10, fs * (avail - pad) / tw) + 'px'; b.style.width = avail + 'px'; } else b.style.width = Math.max(120, tw + pad) + 'px';
  } catch (e) { }
}
function show() {
  shownAt = Date.now(); const q = quiz[idx];
  if (cfg.mode === 'Dictation' || (q && q.dictOnly)) return showDict();
  if (cfg.mode === 'Read') return showRead();
  saveSession();
  const lastBlank = q.rem.size ? Math.max(...q.rem) : -1;
  let sent = '';
  q.tokens.forEach((t, i) => { sent += q.rem.has(i) ? `<input class="blank" data-i="${i}" aria-label="Missing word ${[...q.rem].sort((a, b) => a - b).indexOf(i) + 1}" type="text" autocomplete="off" autocorrect="on" autocapitalize="none" spellcheck="true" enterkeyhint="${i === lastBlank ? 'go' : 'next'}"> ` : esc(t) + ' ' });
  app.innerHTML = `${qhead(q)}<div class="card"><div class="sentence">${sent}</div><div id="trb" class="tr" dir="rtl" lang="ar" style="display:none"></div><div id="fb" class="fb" style="display:none"></div><div class="actions"><button class="main" id="next" type="button">Check</button><button class="sec ico" id="hint" type="button">${emoLabel(EMOJI_ICONS.hint, 'Hint')}</button>${q.src.ar ? `<button class="sec ico" id="trn" type="button">${emoLabel(EMOJI_ICONS.translate, 'Translate')}</button>` : ''}${soundOn(q) ? `<button class="sec ico" type="button" data-say="${idx}" aria-label="Listen">${emoLabel(EMOJI_ICONS.listen, 'Listen')}</button>` : ''}</div>${soundOn(q) ? speedHtml() : ''}${exitHtml()}</div>`;
  const blanks = [...app.querySelectorAll('.blank')];
  blanks.forEach(b => { ['input', 'change', 'focus'].forEach(ev => b.addEventListener(ev, () => fitBlank(b))) });
  if (blanks[0]) blanks[0].focus();
  blanks.forEach((b, n) => b.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (n < blanks.length - 1) blanks[n + 1].focus(); else document.getElementById('next').click() } }));
  document.getElementById('hint').onclick = () => { blanks.forEach(b => { const w = q.tokens[+b.dataset.i].replace(/[^A-Za-z0-9']/g, ''); b.placeholder = w.charAt(0).toLowerCase() + '…' }); };
  bindExtras(q);
  let checked = false;
  document.getElementById('next').onclick = () => {
    const nb = document.getElementById('next');
    if (checked) { idx++; idx < quiz.length ? show() : result(); return }
    if (Date.now() - shownAt < guardMs()) return;
    const ans = {}, wrong = [];
    blanks.forEach(b => {
      const i = b.dataset.i, right = q.tokens[i]; ans[i] = b.value.trim();
      const good = norm(ans[i]) === norm(right);
      b.style.borderBottomColor = good ? 'var(--ok)' : 'var(--bad)'; b.style.color = good ? 'var(--ok)' : 'var(--bad)'; b.readOnly = true;
      if (!good) wrong.push(`<div class="wl"><span class="wrong">${ans[i] ? esc(ans[i]) : '(empty)'}</span> → <span class="right">${esc(right.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, ''))}</span></div>`);
    });
    answers.push(ans); checked = true; saveSession();
    const marks = {}; blanks.forEach(b => { marks[b.dataset.i] = norm(b.value.trim()) === norm(q.tokens[+b.dataset.i]) ? 'ok' : 'bad' });
    const se = document.querySelector('.sentence'); se.innerHTML = tappableHtml(q, marks); bindWords(se); insertTapNoteAfter(se);
    showFeedback(!wrong.length, wrong.length ? `<b>Wrong ✗</b>${wrong.join('')}` : '<b>Correct ✓</b>');
    nb.textContent = idx == quiz.length - 1 ? 'Finish' : 'Next';
  };
}

function lcs(a, b) { const d = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0)); for (let i = 1; i <= a.length; i++)for (let j = 1; j <= b.length; j++)d[i][j] = a[i - 1] === b[j - 1] ? d[i - 1][j - 1] + 1 : Math.max(d[i - 1][j], d[i][j - 1]); return d[a.length][b.length] }

function showBrowse(items) {
  stopAudio(); const files = [...new Set(items.map(s => s.f))];
  const rows = items.map((s, i) => `<div class="lrow"><button class="ltext" type="button" data-l="${i}" aria-expanded="false"><span class="num">${s.n}</span><span>${esc(s.t)}</span></button><div class="lpanel" id="lp${i}" style="display:none">${s.ar ? `<div class="tr" dir="rtl" lang="ar">${esc(s.ar)}</div>` : ''}${(HAS_TTS || s.u) ? `<div class="actions"><button class="sec ico" type="button" data-lp="${i}">${emoLabel(EMOJI_ICONS.listen, 'Listen')}</button></div>` : ''}</div></div>`).join('');
  app.innerHTML = `<div class="qhead"><span>${items.length} sentences</span><span class="pill">${esc(files.length === 1 ? files[0] : files.length + ' PDFs')}</span></div><div class="card"><p class="muted" style="margin:0 0 6px">Tap a sentence to see its translation and hear it.</p><div class="actions" style="margin-top:6px"><button class="sec ico" id="lall" type="button">Show all translations</button><button class="sec ico" id="lback" type="button">Back</button></div>${speedHtml()}<div class="lrows" style="margin-top:8px">${rows}</div></div>`;
  app.querySelectorAll('.ltext').forEach(b => b.onclick = () => { const p = document.getElementById('lp' + b.dataset.l), on = p.style.display === 'none'; p.style.display = on ? 'block' : 'none'; b.setAttribute('aria-expanded', on); });
  app.querySelectorAll('[data-lp]').forEach(b => b.onclick = () => { const ic = b.querySelector('.em-ico'); if (ic) { ic.classList.add('em-pulse'); setTimeout(() => ic.classList.remove('em-pulse'), 1400) } const s = items[+b.dataset.lp]; playItem({ src: s, full: s.t, tokens: s.t.split(' ') }); });
  let all = false;
  document.getElementById('lall').onclick = e => { all = !all; app.querySelectorAll('.lpanel').forEach(p => p.style.display = all ? 'block' : 'none'); app.querySelectorAll('.ltext').forEach(b => b.setAttribute('aria-expanded', all)); e.currentTarget.textContent = all ? 'Hide all translations' : 'Show all translations'; };
  const qs = document.getElementById('qspd'); if (qs) qs.oninput = () => { voiceCfg.rate = +qs.value; document.getElementById('qspv').textContent = voiceCfg.rate.toFixed(2) + 'x' };
  document.getElementById('lback').onclick = () => { stopAudio(); home() }; bindPressPop();
}

function showRead() {
  saveSession(); const q = quiz[idx];
  app.innerHTML = `${qhead(q)}<div class="card"><div class="sentence" id="rd">${tappableHtml(q, {})}</div>${TAPNOTE}${q.src.ar ? `<div class="tr" dir="rtl" lang="ar">${esc(q.src.ar)}</div>` : ''}<div class="actions"><button class="main" id="next" type="button">${idx == quiz.length - 1 ? 'Finish' : 'Next'}</button>${soundOn(q) ? `<button class="sec ico" type="button" data-say="${idx}" aria-label="Listen">${emoLabel(EMOJI_ICONS.listen, 'Listen')}</button><button class="sec ico" id="auto" type="button">${emoLabel(EMOJI_ICONS.loop, 'Auto-play: ' + (cfg.auto ? 'On' : 'Off'), cfg.auto ? 'em-spin' : '')}</button>` : ''}</div>${soundOn(q) ? speedHtml() : ''}${exitHtml()}</div>`;
  bindExtras(q); bindWords(document.getElementById('rd'));
  const ab = document.getElementById('auto'); if (ab) ab.onclick = () => { cfg.auto = !cfg.auto; ab.innerHTML = emoLabel(EMOJI_ICONS.loop, 'Auto-play: ' + (cfg.auto ? 'On' : 'Off'), cfg.auto ? 'em-spin' : ''); bindPressPop(); if (cfg.auto) playItem(q); };
  document.getElementById('next').onclick = () => { if (Date.now() - shownAt < guardMs()) return; idx++; if (idx < quiz.length) show(); else readDone() };
  if (cfg.auto && soundOn(q)) playItem(q);
}
function readDone() {
  stopAudio(); clearSession();
  app.innerHTML = `<div class="card hero"><div class="sub">Reading finished</div><div class="score" style="font-size:36px">${quiz.length} sentences</div><div class="actions"><button class="main" id="again" type="button">Read again</button><button class="sec" id="newpdf" type="button">Choose another PDF</button></div></div>`;
  bindPressPop(); document.getElementById('again').onclick = () => startQuiz(sentences.map(s => ({ s, forced: [] })), baseLabel); document.getElementById('newpdf').onclick = () => home();
}

function showDict() {
  saveSession(); const q = quiz[idx];
  app.innerHTML = `${qhead(q)}<div class="card"><p class="muted" style="margin:0 0 10px">Listen, then type the whole sentence. Punctuation does not matter.</p><div class="actions" style="margin-top:0"><button id="pl" type="button">${emoLabel(EMOJI_ICONS.listen, 'Listen')}</button><button class="sec ico" id="hn" type="button">${emoLabel(EMOJI_ICONS.hint, 'Hint')}</button>${q.src.ar ? `<button class="sec ico" id="trn" type="button">${emoLabel(EMOJI_ICONS.translate, 'Translate')}</button>` : ''}</div>${speedHtml()}<div id="trb" class="tr" dir="rtl" lang="ar" style="display:none"></div><textarea id="dt" class="field" rows="3" style="margin-top:12px" autocomplete="off" autocorrect="on" autocapitalize="none" spellcheck="true"></textarea><p class="muted" id="hh" style="margin:0"></p><div id="fb" class="fb" style="display:none"></div><div id="rd" class="sentence" style="display:none;margin-top:10px"></div><div class="actions"><button class="main" id="next" type="button">Check</button></div>${exitHtml()}</div>`;
  document.getElementById('pl').onclick = () => { const ic = document.querySelector('#pl .em-ico'); if (ic) { ic.classList.add('em-pulse'); setTimeout(() => ic.classList.remove('em-pulse'), 1400) } playItem(q); };
  document.getElementById('hn').onclick = () => { document.getElementById('hh').textContent = q.tokens.map(t => t.charAt(0) + '…').join(' ') };
  bindExtras(q);
  let checked = false;
  document.getElementById('next').onclick = () => {
    const nb = document.getElementById('next');
    if (checked) { idx++; idx < quiz.length ? showDict() : resultDict(); return }
    if (Date.now() - shownAt < guardMs()) return;
    const dt = document.getElementById('dt'), ref = words(q.full), mine = words(dt.value);
    answers.push(dt.value); dt.readOnly = true; checked = true;
    const rd = document.getElementById('rd'); rd.style.display = 'block'; rd.innerHTML = tappableHtml(q, {}); bindWords(rd); insertTapNoteAfter(rd);
    const good = lcs(ref, mine) === ref.length && mine.length === ref.length;
    q.bad = good ? [] : [0]; saveSession();
    showFeedback(good, good ? '<b>Correct ✓</b>' : `<b>Wrong ✗</b><div class="wl right">${esc(q.full)}</div>`);
    nb.textContent = idx == quiz.length - 1 ? 'Finish' : 'Next';
  };
  playItem(q);
}
function resultDict() {
  let ok = 0, total = 0, errs = '';
  quiz.forEach((q, n) => {
    q.bad = [];
    const ref = words(q.full), mine = words(answers[n] || ''), m = lcs(ref, mine);
    ok += m; total += ref.length;
    if (!(m === ref.length && mine.length === ref.length)) {
      q.bad = [0];
      errs += `<div class="err mcard"><div class="muted">Sentence #${q.num} in ${esc(q.src.f || 'the PDF')}</div><div class="right">${esc(q.full)}</div><div class="wl"><span class="wrong">${esc(answers[n] || '(empty)')}</span></div></div>`;
    }
  });
  result({ ok, total, errs, isDict: true });
}

function result(pre) {
  clearSession();
  let total = 0, ok = 0, errs = '', isDict = false;
  if (pre) { total = pre.total; ok = pre.ok; errs = pre.errs; isDict = !!pre.isDict }
  if (!pre) quiz.forEach((q, n) => {
    const bad = []; q.bad = [];
    q.rem.forEach(i => {
      total++; const right = q.tokens[i], mine = (answers[n] && answers[n][i]) || '';
      if (norm(mine) === norm(right)) ok++; else { bad.push({ right: right.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, ''), mine }); q.bad.push(i) }
    });
    if (bad.length) {
      errs += `<div class="err mcard"><div class="muted">Sentence #${q.num} in ${esc(q.src.f || 'the PDF')}</div><div>${esc(q.full)}${soundOn(q) ? ` <button class="sec ico" type="button" data-say="${n}" aria-label="Listen">${emoTag(EMOJI_ICONS.listen)}</button>` : ''}</div>` + bad.map(b => `<div class="wl"><span class="wrong">${b.mine ? esc(b.mine) : '(empty)'}</span> → <span class="right">${esc(b.right)}</span></div>`).join('') + `</div>`;
    }
  });
  const pct = total ? Math.round(ok / total * 100) : 0;
  rounds.push({ mode: mode + ' · ' + (isDict ? 'Dictation' : (cfg.mode === 'Fill blanks' ? cfg.level : cfg.mode)), ok, total, pct });
  recordProgress(ok, total);
  const hasBad = quiz.some(q => q.bad.length);
  app.innerHTML = `<div class="card hero"><div class="sub">Your score</div><div class="score">${ok} / ${total}</div><div class="sub">${pct}% of words correct</div><div class="actions"><button class="main" id="again" type="button">Retake quiz</button>${hasBad ? '<button class="sec" id="retry" type="button">Retry mistakes</button>' : ''}<button class="sec" id="newpdf" type="button">Choose another PDF</button></div></div><div class="card"><h2>${hasBad ? 'Mistakes' : 'No mistakes. Well done.'}</h2>${errs}</div><div class="card"><h2>Settings</h2>${settingsHtml()}</div><div class="card rounds"><h2>Rounds this session</h2>${rounds.map((r, i) => `<div><span>${i + 1}. ${esc(r.mode)}</span><span>${r.ok}/${r.total} (${r.pct}%)</span></div>`).join('')}</div>`;
  bindSettings(); bindSay(); bindPressPop();
  document.getElementById('again').onclick = () => startQuiz(sentences.map(s => ({ s, forced: [], dictOnly: isDict })), baseLabel);
  const rb = document.getElementById('retry'); if (rb) rb.onclick = () => startQuiz(quiz.filter(q => q.bad.length).map(q => ({ s: q.src, forced: isDict ? [] : q.bad, dictOnly: isDict })), 'Retry mistakes');
  document.getElementById('newpdf').onclick = () => home();
}
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#guideBtn')) showGuide(); });
new MutationObserver(() => { try { window.scrollTo(0, 0) } catch (e) { } }).observe(app, { childList: true });
home();