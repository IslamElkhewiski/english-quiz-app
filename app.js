/* English Quiz. Copyright (c) 2026 Black Stone. All rights reserved. */
// Saved PDFs. Each entry holds the sentences and their Arabic translations (n = sentence number).
const LIBRARY = [
  {
    name: '01 · Everyday Spoken Routine – Part 1 (1–10)', tr: ["امبارح بالليل اتفرجت على حلقة من مسلسلي المفضل. المهم، خليني أحكيلك عن روتيني اليومي.", "عادة بصحى حوالي الساعة 7:30 لما المنبه بيرن. وساعات موبايلي بيطلع صوت وهو جنب المخدة.", "الشمس بتدخل من الشباك وبتنور أوضتي كلها فبعرف إن وقت بداية اليوم جه.", "مش بقوم على طول. بفضل مستلقي على ضهري في السرير حوالي خمس دقايق بهدوء.", "ببص للسقف، وأزق البطانية برجلي، وأحاول أبدأ أتحرك.", "قبل ما أقف، بتمطى شوية وبرفع دراعاتي لفوق عشان أفوق جسمي.", "بعد كده بقعد على طرف السرير، وبعدها بقف.", "أخيرًا بخرج من السرير حوالي الساعة 7:45 وبمشي بره أوضتي عشان أبدأ يومي.", "على طول برتب سريري وبظبط الملايات والمخدات عشان شكله يبقى مرتب.", "عادة باخد دش سريع الصبح، لكن في الويك إند ساعات باخد حمام دافي في البانيو لما يكون عندي وقت أكثر."], sentences: [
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
    name: '02 · Everyday Spoken Routine – Part 2 (11–20)', tr: ["هنا في كاليفورنيا الناس غالبا بتقول take a shower بينما في بريطانيا ممكن تسمع have a shower أو have a bath.", "لما بدخل آخد دش بستخدم صابون لجسمي وشامبو لشعري.", "بعد الدش، بغسل سناني وبلبس هدوم نضيفة.", "قبل ما تخرج من البيت، أختي بتاخد خمس دقايق تحط شوية مكياج.", "بما إن جو الصبح بيكون ساقع شوية، بعمل كوباية شاي أو قهوة دافية.", "بعد الفطار، بنضف المطبخ وبرتب الصالة قبل ما أي حد ييجي يزورني.", "على الغدا الخفيف، غالبا باكل شوربة سخنة مع توست، أو شوية رز وخضار طازة.", "بعد شوية، بقابل صاحبي في كافيه نشرب قهوة ونتكلم ونعرف أخبار بعض.", "بالليل بروح أشتري طلبات البيت. وبعدها ببعت لصاحبي: «إيه سهرت لوقت متأخر امبارح؟»", "كل واحد مشغول في حياته، وعشان كده وجود روتين يومي بسيط بيساعدني أنظم وقتي."], sentences: [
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
    name: '03 · Everyday Spoken Routine – Part 3 (21–30)', tr: ["عادة باخد دش أول ما أصحى عشان أحس بالنظافة، خصوصًا لما أكون لسه نعسان.", "المية الدافية بتفوقني، وبتخليني أحس بحيوية أكتر وبتساعدني أبدأ يومي بنشاط.", "في الأيام اللي بروح فيها الجيم أو بمشي في الشمس بعرق جدًا، فعشان كده باخد شاور سريع بعدها.", "في الويك إند، لما بيكون عندي وقت أكتر، بحب أخد حمام في البانيو وأقعد في حوض كبير مليان مية دافية عشان أسترخي.", "بضيف رغوة للمية وبستمتع بالهدوء. الموضوع مريح جدًا للأعصاب بعد أسبوع طويل.", "مع ذلك، معنديش وقت أخد حمام في البانيو كل يوم، فالدش السريع اللي مدته خمس دقايق بيكون مناسب جدًا.", "صباح يوم السبت، ببدأ التنضيف والترتيب عشان أخلص شغل البيت بدري.", "أمي دايمًا بتقولي: «رتب سريرك قبل ما تخرج من أوضتك». قصدها إني أظبط السرير عشان الأوضة يكون شكلها مرتب.", "بفرد البطانية وبظبط المخدات عشان أوضتي تبان مرتبة ومنعشة.", "بعد العشا على طول، بخلص غسل المواعين عشان الحوض يفضل فاضي والمطبخ يفضل نضيف."], sentences: [
      { n: 21, t: "I usually take a shower first thing in the morning to feel clean, especially when I'm still sleepy." },
      { n: 22, t: "The warm water wakes me up, makes me feel more alive, and helps me feel ready to say hello to the day." },
      { n: 23, t: "On days when I hit the gym or walk in the sun, I get really sweaty, so I take a quick rinse afterward." },
      { n: 24, t: "On weekends, when I have more time, I like to have a bath and sit in a big tub of warm water to unwind." },
      { n: 25, t: "I add bubbles to the water and enjoy the quiet. It's really calming after a long week." },
      { n: 26, t: "I don't have time for a bath every day, though, so a quick five-minute shower works just fine." },
      { n: 27, t: "On Saturday morning, I start cleaning and tidying so I can get the housework done early." },
      { n: 28, t: "My mom always tells me, \"Make your bed before you leave your room.\" She means I should fix my bed so the room looks neat." },
      { n: 29, t: "I pull the blanket straight and fix the pillows, so my room looks tidy and fresh." },
      { n: 30, t: "Right after dinner, I finish washing the dishes so the sink stays empty and the kitchen stays clean." }
    ]
  },
  {
    name: '04 · California Life (31–40)', tr: ["أهلًا، إيه الأخبار النهارده؟ أنا بس باخد قهوة على السريع.", "لو سمحت، ممكن أعدي من جنبك عشان أوصل للممر؟", "شكرًا جدًا إنك مسكت لي الباب، بجد متشكر.", "العفو! يومك سعيد وسوق بأمان.", "فين أقرب بنزينة أسعارها معقولة هنا؟", "الحساب كله هيبقى كام بعد ضريبة المبيعات بتاعة كاليفورنيا؟", "محتاج مساعدة أعرف أنهي مخرج على الطريق السريع بيودي على وسط البلد.", "الـ drive-thru لسه فاتح الليلة دي، ولا قفلوا بدري؟", "الزحمة على طريق 405 جنان النهارده، فهقضي مشاويري بكرة.", "بتقبلوا Apple Pay، ولا كاش أو كارت بس؟"], sentences: [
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
    name: '05 · California Life (41–50)', tr: ["لو سمحت، فين الحمام؟ وهل محتاج كود عشان أدخل؟", "ابعت لي عنوان الشارع بالظبط في رسالة عشان أحطه على الـ GPS.", "إيه أحسن رقم أكلمك عليه لو اتأخرت؟", "حجزت ميعاد الصبح بدري في الـ DMV عشان ما أقفش في طابور.", "اتأكد إن معاك رخصة كاليفورنيا أو إثبات شخصية ساري.", "خليني أشوف جدولي الأسبوع الجاي وأعرف أنا فاضي إمتى نتقابل.", "ابعت لي اللوكيشن على الخريطة عشان أعرف أركن فين.", "في أي مكان ركن في الشارع جنب المبنى دلوقتي؟", "لو حصل طارئ خطير على الطريق، اركن على جنب واتصل بـ 911.", "لسه واصلني رسالة تأكيد إن الأوردر الأونلاين جاهز للاستلام."], sentences: [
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
    name: '06 · Day 2 – Shopping & Services (51–60)', tr: ["أنا رايح السوبر ماركت بسرعة قبل ما يقفل عشان أجيب مية وفاكهة.", "لو سمحت، زيت الزيتون في أنهي ممر؟", "بص على تاريخ الصلاحية على علبة اللبن قبل ما تحطها في العربية.", "بتاخد خصم عند الكاشير لو دخلت رقم تليفونك.", "خلي الإيصال جوه الشنطة تحسبًا لو المقاس ما طلعش مظبوط.", "رحت مكتب خدمة العملاء عشان أسترجع فلوس الحاجة دي.", "سواق التوصيل ساب الأكل قدام باب الشقة بالظبط.", "راجعت رقم التتبع، وشحنة أمازون بتاعتي خرجت للتوصيل النهارده.", "شركة الشحن ما قدرتش تسيب الطرد لأنها كانت محتاجة إمضاء.", "خلينا نقف في البنزينة دي، الأسعار هنا أرخص بكتير من اللي على الطريق السريع."], sentences: [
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
    name: '07 · Day 2 – Driving & Services (61–70)', tr: ["الزحمة على طريق 405 واقفة تمامًا دلوقتي.", "الركنة في الشارع صعبة هنا، فدّور على مكان في الجراج.", "حط العنوان على الخرائط وامشي ورا الاتجاهات.", "آسف على التأخير، كان فيه حادثة قافلة حارتين.", "المنطقة دي أمان وهادية وقريبة من البحر.", "عندي معاد في إدارة المرور الأسبوع الجاي عشان أجدد رخصة السواقة.", "خلي كارت التأمين في درج العربية تحسبًا لو وقفتك الشرطة.", "عربيتي محتاجة صيانة دورية وتغيير زيت.", "ورشة السمكرة ادتني تقدير مجاني لتكلفة تصليح الإكصدام.", "اتبع التعليمات اللي على الشاشة عشان تدفع في الدفع الذاتي."], sentences: [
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
    name: '08 · Day 3 – Communication & Daily Operations (71–80)', tr: ["ابعتلي الأوقات اللي فاضي فيها عشان نظبط معاد نتقابل.", "اضطريت أغير معاد دكتور الأسنان ليوم الخميس الجاي.", "بطاقة هوية كاليفورنيا سارية شرط أساسي عشان تفتح حساب.", "راجع سياسة الإرجاع بتاعة المحل قبل ما تشيل التيكت من على اللبس.", "الممرضة شرحتلي خطوات التسجيل والدخول في العيادة.", "أوبر دايماً بيطلب منك تسيب تقييم سريع بعد المشوار.", "اتصلت بمكتب الإدارة عشان أستفسر بسرعة عن ركنة الضيوف.", "اضغط صفر لو محتاج مساعدة من أحد ممثلي الخدمة.", "سيب بيانات تواصلك هنا وأنا هبعتلك العنوان في رسالة.", "ابعتلي رسالة طمني أول ما تعدي الزحمة."], sentences: [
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
    name: '09 · Day 3 – Communication, Schedule & Daily Operations (81–90)', tr: ["عندي مشكلة في الكارت عند ماكينة البنزين، ومش راضي يقبل الدفع.", "اتصل بصاحب البيت فورًا، تسريب المية ده موضوع طارئ.", "محتاج تصريح أو إذن عشان تركن في الشارع ده طول الليل.", "اعمل سكان للمستند بتليفونك وابعته على الإيميل.", "احفظ سكرين شوت إيصال الدفع تحسبًا لو طلبوا إثبات.", "بياخدوا رسوم إضافية لو دفعت الإيجار بالكريدت كارد.", "المبلغ الإجمالي طلع أعلى مما توقعت بعد الضريبة.", "فعّل الدفع التلقائي عشان ما يفوتكش آخر ميعاد لفاتورة الكهرباء.", "الإدارة لزّقت إشعار على بابنا بخصوص قطع المية بكرة.", "حطيت تذكير على تليفوني عشان تنضيف الشارع بكرة الصبح."], sentences: [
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
  },
  {
    name: '10 · Day 4 – Workplace, Operations & Logistics (91–100)', tr: ["لازم نخلص الشغل ده قبل الموعد النهائي الساعة خمسة النهارده.", "سلامة الناس على الطريق دايمًا هي أولويتنا الأولى، حتى لو اتأخرنا دقيقتين.", "أول ما أخلص المهمة السريعة دي، هبعت لك رسالة على طول.", "خليني أبص على جدول مواعيدي لبكرة وأرد عليك لو فاضي الصبح.", "هو شغال الوردية الليلية في مركز التوزيع القريب من الطريق السريع.", "الفريق قدم أداء عالي جدًا الشهر ده رغم ضغط الطلبات.", "تجميع الطلبات القريبة من بعض بيوفر وقت كتير وبيرفع كفاءة الشغل.", "ممكن بس تأكد لي في رسالة إن الطرد وصلك عند الباب؟", "آسف على التأخير البسيط، الزحمة على طريق 405 عطلتني شوية.", "عندك خيار إنك تعّدي تستلمه بنفسك أو تخلينا نوصله لحد البيت."], sentences: [
      { n: 91, t: "We gotta wrap this up before the 5 PM deadline today." },
      { n: 92, t: "Safety on the road is always our top priority, even if we run a couple minutes late." },
      { n: 93, t: "As soon as I knock out this quick task, I'll text you right away." },
      { n: 94, t: "Let me check my schedule for tomorrow and let you know if I'm free in the morning." },
      { n: 95, t: "He picked up the night shift at the distribution center right off the freeway." },
      { n: 96, t: "The crew kept up great performance all month even with the rush." },
      { n: 97, t: "Grouping nearby stops saves a ton of time and boosts efficiency." },
      { n: 98, t: "Hey, can you just text to confirm you got the package by the door?" },
      { n: 99, t: "Sorry for the slight delay—traffic on the 405 slowed me down a bit." },
      { n: 100, t: "You've got the option to swing by and grab it or have us drop it off." }
    ]
  },
  {
    name: '11 · Day 4 – Workplace, Operations & Logistics – Part 2 (101–110)', tr: ["الشارع الرئيسي مقفول بسبب تصليحات، فهاخد طريق بديل من الجنب.", "إحنا بنحافظ على نفس معيار الجودة العالي في كل طلب بنسلمه.", "الحاجة وصلت في حالة ممتازة ومفيهاش أي خدش.", "تقدر تتابع حالة طلبك مباشرة من اللينك اللي اتبعت لك في الرسالة.", "بص على التعليمات المكتوبة في الملاحظات قبل ما ترن جرس البوابة.", "لازم أتأكد من رقم رخصة القيادة الأول قبل ما أفعل الحساب.", "مستني موافقة المدير بس قبل ما أطلب المستلزمات الجديدة للمكان.", "اتأكد إنك مختار الفئة المظبوطة للمنتج قبل ما تنشر الإعلان.", "ابعت لي موقعك بالظبط على الخريطة عشان أوصل لك من غير لفة.", "وصلنا للوجهة الأخيرة في ميعادنا بالظبط قبل ما الزحمة تزيد."], sentences: [
      { n: 101, t: "Main Street is blocked off for construction, so I'm taking an alternative route." },
      { n: 102, t: "We stick to the same high quality standard on every order we drop off." },
      { n: 103, t: "Everything showed up in great condition with not a single scratch." },
      { n: 104, t: "You can check your order status right from the link they texted you." },
      { n: 105, t: "Check the delivery instruction in the notes before buzzing the gate." },
      { n: 106, t: "I just need to verify your driver's license number before activating the account." },
      { n: 107, t: "I'm just waiting on the manager's approval before ordering more supplies." },
      { n: 108, t: "Make sure you pick the right category before you post the listing." },
      { n: 109, t: "Text me your exact location so I can pull right up without circling around." },
      { n: 110, t: "We made it to our final destination right on time before rush hour hit." }
    ]
  },
  {
    name: '12 · Day 5 – Finance, Transactions & Official Documentation (111–120)', tr: ["تقدر تحمّل كشف حساب البنك الشهري بتاعك على طول من الأبليكيشن.", "بص على رصيد حسابك الأول قبل ما تسحب مبلغ كبير.", "الأبليكيشن بيبعت لك إشعار مع كل معاملة مالية بتتم على كارتك بالوقت والتاريخ.", "أنا هعدّي على ماكينة الصراف عشان أعمل إيداع كاش قبل ما البنك يقفل.", "في حد أقصى يومي للسحب النقدي من ماكينة الصراف، فخلي بالك من ده.", "أول ما ينزل لي الشغل، هحوّل شوية فلوس لحساب التوفير بتاعي.", "أول ما تخلّص الشغل، ابعت لي الفاتورة على الإيميل عشان أحوّل لك فلوسك.", "احتفظ بإيصالاتك وسجّل كل مصاريف شغلك عشان تريح نفسك وقت الضرايب.", "بنحاول ما نعدّيش الميزانية الشهرية للبنزين والصيانة.", "الحاجة طلعت مكسورة، بس المحل رجّع لي فلوسي كاملة من غير أي مشكلة."], sentences: [
      { n: 111, t: "You can pull up your monthly bank statement right from the app." },
      { n: 112, t: "Check your account balance first before pulling out a big chunk of cash." },
      { n: 113, t: "The app texts you a quick alert for every transaction on your card." },
      { n: 114, t: "I'm swinging by the ATM to make a cash deposit before it gets late." },
      { n: 115, t: "There's a daily limit on ATM withdrawals, so just keep that in mind." },
      { n: 116, t: "As soon as I get paid, I'll transfer some money over to my savings account." },
      { n: 117, t: "Once you wrap up the job, email me the invoice so I can pay you out." },
      { n: 118, t: "Hold onto your receipts and track every work expense to make tax season easier." },
      { n: 119, t: "We're trying to stick to our monthly budget for gas and maintenance." },
      { n: 120, t: "The item showed up broken, so the store gave me a full refund with no hassle." }
    ]
  },
  {
    name: '13 · Day 5 – Finance, Transactions & Official Documentation – Part 2 (121–130)', tr: ["شراء عدة وأدوات نضيفة بيعتبر استثمار كويس جدًا لشغلك.", "أنت بس محتاج رأس مال كفاية عشان تبدأ مشروعك الصغير من غير قروض.", "اقرأ كل الشروط كويس الأول قبل ما تمضي على العقد.", "إحنا الاتنين وافقنا على الاتفاق ومضينا الأوراق امبارح.", "بص على بند الإلغاء في عقد الخدمة عشان ما تدفعش أي رسوم مفاجئة.", "لازم أخلّص أوراق تسجيل الشغل بتاعي في مكتب الولاية الأسبوع ده.", "اتأكد إن رخصة السواقة بتاعتك سارية ومش منتهية قبل ما تقدّم على الشغل.", "هات معاك إثبات هوية ساري عشان يتأكدوا من بياناتك.", "حط توقيعك تحت في آخر الورقة وابعتها لي على طول.", "هيوصل لك إيميل تأكيد أول ما الطلب يتوافق عليه."], sentences: [
      { n: 121, t: "Picking up solid tools is a smart investment if you want to grow your work." },
      { n: 122, t: "You just need enough capital to get your small business off the ground." },
      { n: 123, t: "Read through the fine print before you sign the contract." },
      { n: 124, t: "We both signed off on the agreement yesterday and got it all sorted out." },
      { n: 125, t: "Double-check the cancellation clause in your plan so you don't get hit with fees." },
      { n: 126, t: "I need to finish my business registration with the state office this week." },
      { n: 127, t: "Make sure your driver's license is still active before you apply." },
      { n: 128, t: "Just bring a valid ID to verify your identity when you go in." },
      { n: 129, t: "Drop your signature at the bottom of the page and send it back over." },
      { n: 130, t: "You'll get an email confirmation as soon as everything goes through." }
    ]
  },
  {
    name: '14 · Day 6 – Maintenance, Road Safety & Emergencies (131–140)', tr: ["الصيانة المنتظمة بتخلي العربية شغالة بسلاسة طول ما أنت على الطريق.", "لازم تعدي فحص السلامة قبل ما تجدد التسجيل.", "الفنيون خلصوا تصليح الموتور في أقل من ساعتين.", "خلي شنطة الطوارئ في الشنطة تحسبًا لأي ظرف.", "خليك حذر أكتر لما الطرق تبقى مبلولة وزلقة.", "خلي بالك من مخاطر الطريق زي الحفر العميقة اللي ممكن تبوظ الكاوتش.", "امشي ورا لافتات التحويلة عشان تلف حوالين منطقة الشغل.", "الزحمة الشديدة على الطريق السريع أخرت التسليم نص ساعة.", "هدّي شوية وأنت داخل على تقاطع زحمة.", "التزم بالسرعة المحددة في المناطق السكنية."], sentences: [
      { n: 131, t: "Regular maintenance keeps your car running smoothly when you're out on the road." },
      { n: 132, t: "You need to pass the safety inspection before you renew your registration." },
      { n: 133, t: "The mechanics finished the engine repair in under two hours." },
      { n: 134, t: "Keep an emergency kit in your trunk in case something comes up." },
      { n: 135, t: "Use extra caution when the roads are wet and slick." },
      { n: 136, t: "Watch out for road hazards like deep potholes that can damage your tires." },
      { n: 137, t: "Take the detour signs to get around the construction area." },
      { n: 138, t: "Heavy traffic on the freeway pushed my drop-off back by thirty minutes." },
      { n: 139, t: "Slow down a bit when you roll up to a busy intersection." },
      { n: 140, t: "Stick to the posted speed limit in residential neighborhoods." }
    ]
  },
  {
    name: '15 · Day 6 – Maintenance, Road Safety & Emergencies – Part 2 (141–150)', tr: ["اقف في أقرب بنزينة وزوّد البنزين.", "اتصل بخدمة الطريق فورًا لو حصل لك عطل مفاجئ.", "المدينة رتبت سحب العربية اللي كانت راكنة في منطقة ممنوع الانتظار.", "خلي نسخة من تأمين العربية في الدرج.", "ارفع مطالبة التأمين بعد الحادثة على طول عشان كل حاجة تبقى واضحة.", "افحص العربية وشوف لو في أي تلفيات ظاهرة قبل ما تتحرك.", "بلّغ الجهات المختصة بأي حادثة مرور بسيطة.", "اتأكد إن كل راكب رابط الحزام قبل ما تسوق.", "خلي الـ GPS يختار أسرع مسار للمحطة الجاية.", "سيب مسافة أمان مناسبة بينك وبين العربية اللي قدامك."], sentences: [
      { n: 141, t: "Stop at the next gas station to top off your fuel." },
      { n: 142, t: "Call roadside assistance right away if you have a breakdown." },
      { n: 143, t: "The city arranged towing for the car parked in the no-parking zone." },
      { n: 144, t: "Keep a copy of your auto insurance in the glove box." },
      { n: 145, t: "File an insurance claim soon after the accident so everything stays clear." },
      { n: 146, t: "Check the car for any visible damage before you head out." },
      { n: 147, t: "Report any minor traffic accident to local law enforcement." },
      { n: 148, t: "Make sure every passenger has their seatbelt on before you drive." },
      { n: 149, t: "Let GPS pick the fastest route to your next stop." },
      { n: 150, t: "Leave a safe distance from the car in front of you." }
    ]
  },
  {
    name: '16 · Day 7 – Essential Action Verbs & Weekly Application (151–160)', tr: ["خلينا نحدد مكالمة متابعة سريعة يوم الاثنين الصبح.", "خد دقيقة تراجع فيها التفاصيل قبل ما تبعت الاستمارة.", "تقدر تطلب وقت زيادة لو لسه مش جاهز تسلمها.", "اتأكد إنك كملت كل الخانات المطلوبة على الموقع.", "بس قدم صورة واضحة لرخصة السواقة بتاعتك عشان نخلص.", "هي عرفت إزاي تنظم جدولها اليومي من غير ما تتضغط.", "التمرين شوية كل يوم هيحسن الإنجليزي بتاعك جدًا.", "قعدنا واشتغلنا سوا عشان نحل المشكلة بسرعة.", "تقدر تتبع شحنتك أونلاين عشان تشوف هتوصل إمتى.", "ما تنساش تقدم ساعات شغلك الأسبوعية قبل عصر يوم الجمعة."], sentences: [
      { n: 151, t: "Let's schedule a quick follow-up call for Monday morning." },
      { n: 152, t: "Take a minute to review the details before you send the form in." },
      { n: 153, t: "You can request more time if you aren't ready to turn it in yet." },
      { n: 154, t: "Make sure you complete all the required fields on the website." },
      { n: 155, t: "Just provide a clear photo of your driver's license to finish up." },
      { n: 156, t: "She figured out how to manage her daily schedule without getting stressed." },
      { n: 157, t: "Practicing a little every day will really improve your English." },
      { n: 158, t: "We sat down and worked together to resolve the issue fast." },
      { n: 159, t: "You can track your delivery online to see when it gets here." },
      { n: 160, t: "Don't forget to submit your weekly hours by Friday afternoon." }
    ]
  },
  {
    name: '17 · Day 7 – Essential Action Verbs & Weekly Application – Part 2 (161–170)', tr: ["محتاجين نرتب دردشة سريعة مع دعم السائقين الأسبوع ده.", "دايمًا اتأكد من العنوان على موبايلك قبل ما تتحرك.", "خصص وقت تصون فيه عربيتك عشان ما تدخلش في أعطال.", "فريقنا دايمًا جاهز يساعدك في أي وقت تحتاج فيه مساعدة.", "البنك هيعتمد الدفعة بتاعتك خلال يوم عمل واحد.", "من فضلك بلغنا على طول لو هتتأخر عن الموعد.", "لازم تحصل على تصريح محلي قبل ما تبدأ أي شغل.", "اتأكد إنك جهزت كل أوراقك قبل الموعد.", "بس اختار الأنسب ليك من القائمة.", "افتكر تحدث حسابك برقم تليفونك الجديد."], sentences: [
      { n: 161, t: "We need to arrange a quick chat with driver support this week." },
      { n: 162, t: "Always verify the address on your phone before you head out." },
      { n: 163, t: "Take time to maintain your car so you don't deal with breakdowns." },
      { n: 164, t: "Our team is always happy to assist you whenever you need help." },
      { n: 165, t: "The bank will process your payment within one business day." },
      { n: 166, t: "Please notify us right away if you're running behind schedule." },
      { n: 167, t: "You need to obtain a local permit before starting any work." },
      { n: 168, t: "Make sure to prepare all your paperwork before the appointment." },
      { n: 169, t: "Just select the option that works best for you from the menu." },
      { n: 170, t: "Remember to update your account with your new phone number." }
    ]
  },
  {
    name: '18 · Day 8 – Banking, Documents & Administrative Tasks (171–180)', tr: ["تقدر تفتح حساب شغل في أي فرع محلي قريب منك.", "بس شيك على رصيدك من تطبيق الموبايل قبل ما تدفع.", "محتاج أحول شوية فلوس عشان أغطي رسوم التسجيل.", "تقدر تعمل إيداع من ماكينة الصراف أو من شباك الموظف.", "مفيش أي رسوم زيادة على السحب من ماكينات البنك التابعة للشبكة.", "نزّل كشف الحساب الشهري عشان تتابع كل حاجة وتحتفظ بيه.", "اتأكد الأول لو في رسوم شهرية قبل ما تفتح الحساب.", "خلي الإيصال معاك كإثبات للدفع عشان سجلاتك.", "ما تنساش تقدم بيان المعلومات الرسمي لمكتب سكرتير الولاية.", "خلي الرقم الضريبي بتاعك جاهز وأنت بتفتح حسابات مع الموردين."], sentences: [
      { n: 171, t: "You can open a business account at any local branch nearby." },
      { n: 172, t: "Just check your balance on the mobile app before you pay." },
      { n: 173, t: "I need to transfer some money over to cover the registration fee." },
      { n: 174, t: "You can make a deposit at the ATM or right at the teller window." },
      { n: 175, t: "There's no extra fee for a withdrawal at an in-network ATM." },
      { n: 176, t: "Download your monthly bank statement so you can keep track of everything." },
      { n: 177, t: "Double-check if there's a monthly fee before you open the account." },
      { n: 178, t: "Hold on to the receipt as proof of payment for your records." },
      { n: 179, t: "Don't forget to file your Statement of Information with the Secretary of State." },
      { n: 180, t: "Have your Tax ID ready when you're setting up accounts with vendors." }
    ]
  },
  {
    name: '19 · Day 8 – Banking, Documents & Administrative Tasks – Part 2 (181–190)', tr: ["اتأكد إنك طلّعت تصريح المدينة المطلوب قبل ما تبدأ شغل.", "خلي معاك دايمًا رخصة سواقة سارية وأنت سايق.", "حط توقيعك في آخر الاتفاقية وابعتها تاني.", "اقرأ كل البنود اللي في العقد كويس قبل ما تمضي على أي حاجة.", "املأ استمارة التقديم أونلاين عشان يتوافق عليها أسرع.", "إثبات الهوية بيحتاج بطاقة فيها صورة وإثبات عنوان.", "خلي عندك سجل واضح لكل مصاريف الشغل طول السنة.", "خلص أوراق تسجيل العربية قبل ما ميعاد الاستحقاق يعدي.", "امضي على استمارة التفويض عشان يفتحوا صلاحية الوصول للبنك.", "كل حاجة بتعملها في الشغل لازم تكون متوافقة مع قوانين الولاية."], sentences: [
      { n: 181, t: "Make sure you get the right city permit before you start operating." },
      { n: 182, t: "Always keep a valid driver's license on you when you're driving." },
      { n: 183, t: "Put your signature at the bottom of the agreement and send it back." },
      { n: 184, t: "Read through all the clauses in the contract before you sign anything." },
      { n: 185, t: "Fill out the online application so it can get approved faster." },
      { n: 186, t: "Identity verification takes a photo ID and proof of your address." },
      { n: 187, t: "Keep a clean record of all your business expenses throughout the year." },
      { n: 188, t: "Finish up your vehicle registration before the due date hits." },
      { n: 189, t: "Sign the authorization form so they can grant bank access." },
      { n: 190, t: "Everything you do for business has to stay in compliance with state laws." }
    ]
  },
  {
    name: '20 · Day 9 – Support, Operations & Problem Resolution (191–200)', tr: ["قول لي إيه المشكلة عشان أقدر أساعدك نحلها.", "هصعد البلاغ ده للدعم الأعلى عشان يبصوا فيه.", "إحنا شغالين على حل سريع عشان تقدر ترجع لشغلك.", "تواصل مع دعم السائقين لو احتجت مساعدة أثناء الوردية.", "موظف الدعم شرح لي كل حاجة ورد على كل أسئلتي.", "بعتولك رقم البلاغ على الإيميل عشان تقدر تتابع معاهم.", "خلي بالك من كل طرد وأنت بتحمل العربية.", "أكّد موقع التسليم على التطبيق قبل ما تسيب المكان.", "رجع أي طرود ما اتسلمتش للمحطة لما تخلص البلوك بتاعك.", "بس اعمل مسح للباركود اللي على الكرتونة عشان تتأكد إنه الطلب الصح."], sentences: [
      { n: 191, t: "Tell me what the issue is so I can help you sort it out." },
      { n: 192, t: "I'll escalate this ticket to senior support so they can look into it." },
      { n: 193, t: "We're working on a quick resolution so you can get back to work." },
      { n: 194, t: "Reach out to driver support if you need help during your shift." },
      { n: 195, t: "The support agent walked me through everything and answered my questions." },
      { n: 196, t: "They emailed you the ticket number so you can follow up on it." },
      { n: 197, t: "Be careful with every package when you're loading up the car." },
      { n: 198, t: "Confirm the delivery location on your app before you leave the house." },
      { n: 199, t: "Drop off any return packages at the station when you finish your block." },
      { n: 200, t: "Just scan the barcode on the box to confirm it's the right order." }
    ]
  },
  {
    name: '21 · Day 9 – Support, Operations & Problem Resolution – Part 2 (201–210)', tr: ["هو خلّص وردية توصيل أربع ساعات النهاردة الصبح.", "اتأكد إنك سجلت دخول في معادك قبل ما البلوك بتاعك يبدأ.", "الزحمة عملت تأخير بسيط في خط التوصيل بتاعي.", "جرب محاولة تسليم تانية لو البوابة مقفولة.", "اعمل أقصى ما عندك عشان تقدم خدمة كويسة لكل عميل.", "اتأكد من موقع التسليم على الـ GPS قبل ما تقف.", "اكتب كود الدخول عشان تفتح بوابة العمارة.", "امشي على تعليمات التوصيل بتاعة العميل عشان ما تفوتكش أي حاجة.", "تقدر تقدم اعتراض رسمي لو شايف إن المخالفة مش عادلة.", "راجع حالة حسابك عشان تتأكد إن كل أوراقك سارية."], sentences: [
      { n: 201, t: "He finished a four-hour delivery shift this morning." },
      { n: 202, t: "Make sure you check in on time before your block starts." },
      { n: 203, t: "Heavy traffic caused a short delay on my delivery route." },
      { n: 204, t: "Try a second delivery attempt if the front gate is locked." },
      { n: 205, t: "Do your best to give good service to every customer." },
      { n: 206, t: "Double-check the drop-off location on your GPS before pulling up." },
      { n: 207, t: "Type in the access code to get through the apartment gate." },
      { n: 208, t: "Follow the customer's delivery instructions so nothing gets missed." },
      { n: 209, t: "You can submit an appeal if you think the penalty wasn't fair." },
      { n: 210, t: "Check your account status to make sure all your documents are active." }
    ]
  },
  {
    name: '22 · Day 10 – Technology, Apps & Navigation (211–220)', tr: ["اتأكد إنك حدّثت التطبيق لآخر نسخة عشان يشتغل بسلاسة.", "خلي الإشعارات شغالة عشان ما تفوتكش أي تحديثات في المسار.", "غيّر إعدادات الموقع لوضع الدقة العالية قبل ما تتحرك.", "استخدم نظام الملاحة اللي في التطبيق عشان تتجنب الزحمة الشديدة.", "التطبيق اختار أسرع مسار عشان يوصلك هناك في معادك.", "أنت على بعد حوالي عشر دقايق من وجهتك.", "اتأكد إن عندك اتصال إنترنت كويس قبل ما تبدأ.", "نزّل الخريطة عشان تستخدمها من غير نت لو الإشارة قطعت.", "إشارة الموبايل ممكن تضعف أول ما تدخل الجراج.", "خلي عينك على بطارية الموبايل في الورديات الطويلة على الطريق."], sentences: [
      { n: 211, t: "Make sure you update the app to the latest version so it runs smoothly." },
      { n: 212, t: "Keep your notifications on so you don't miss any route updates." },
      { n: 213, t: "Switch your location settings to high accuracy before you head out." },
      { n: 214, t: "Use the built-in navigation to steer clear of heavy traffic." },
      { n: 215, t: "The app picked the fastest route to get you there on time." },
      { n: 216, t: "You're about ten minutes away from your destination." },
      { n: 217, t: "Check that you have a solid internet connection before you start." },
      { n: 218, t: "Download the map for offline use just in case the signal drops." },
      { n: 219, t: "Your phone signal might get weak once you go inside the garage." },
      { n: 220, t: "Keep an eye on your battery during long shifts on the road." }
    ]
  },
  {
    name: '23 · Day 10 – Technology, Apps & Navigation – Part 2 (221–230)', tr: ["خلي معاك دايمًا شاحن متنقل في شنطتك احتياطي.", "وافق على الشروط عشان تقدر تخلص التسجيل.", "تقدر ترفض أي عرض مش مناسب لجدولك.", "اختار كلمة سر قوية عشان تحافظ على أمان حسابك.", "اكتب اسم المستخدم وكلمة السر عشان تدخل على التطبيق.", "اتأكد إنك سجلت دخول قبل ما البلوك بتاعك يبدأ على طول.", "دايمًا اعمل تسجيل خروج لما تخلص شغل على أي جهاز مشترك.", "خلي الـ GPS شغال عشان التطبيق يقدر يتابع مسارك.", "الوقت المتوقع للوصول للمحطة الجاية حوالي الساعة 8:30 الصبح.", "افتكر تعمل مزامنة لبيانات التطبيق بانتظام عشان كل حاجة تفضل محدّثة."], sentences: [
      { n: 221, t: "Always keep a portable charger in your bag as a backup." },
      { n: 222, t: "Go ahead and approve the terms so you can finish signing up." },
      { n: 223, t: "You can decline any offer that doesn't fit your schedule." },
      { n: 224, t: "Pick a strong password to keep your account safe." },
      { n: 225, t: "Type in your username and password to get into the app." },
      { n: 226, t: "Make sure you log in right before your block starts." },
      { n: 227, t: "Always log out when you're done using a shared device." },
      { n: 228, t: "Keep your GPS turned on so the app can track your route." },
      { n: 229, t: "The ETA for your next drop-off is right around 8:30 AM." },
      { n: 230, t: "Remember to sync your app data regularly so everything stays up to date." }
    ]
  },
  {
    name: '24 · Day 11 – Housing, Streets & Daily Errands – Part 1 (231–240)', tr: ["سلم على جارك، هو اللي دخل الطرود بتاعتك وإنت بره.", "اتأكد إنك طلعت سلة إعادة التدوير على رصيف الشارع قبل الساعة 7.", "خلي دايمًا ممر المشاة فاضي من العجل والاسكوترات عشان الناس تعرف تمشي.", "استنى إشارة المشاة عند ممر العبور قبل ما تنزل الشارع.", "ابعتلي بس أقرب شارع متقاطع عشان ألاقي مكانك بسهولة.", "خلي البرج الكبير ده علامة مميزة عشان متفوتش اللفة.", "لازم أخلص كام مشوار سريع قبل العشا النهارده.", "روح اقف في الطابور بره مكتب البريد قبل ما يطول أكتر.", "سيب دايمًا المفتاح الاحتياطي في الاستقبال اللي في اللوبي.", "خلي بالك، الأسانسير عطلان في الدور التالت النهارده."], sentences: [
      { n: 231, t: "Say hi to your neighbor—they brought your packages in while you were out." },
      { n: 232, t: "Make sure you roll the recycling bin out to the curb before seven." },
      { n: 233, t: "Always keep the sidewalk clear of bikes and scooters so people can walk." },
      { n: 234, t: "Wait for the walk sign at the crosswalk before you step into the street." },
      { n: 235, t: "Just text me the nearest cross street so I can find your spot easily." },
      { n: 236, t: "Use that big tower as a landmark so you don't miss the turn." },
      { n: 237, t: "I gotta run a couple of quick errands before dinner tonight." },
      { n: 238, t: "Go ahead and hop in the queue outside the post office before it gets longer." },
      { n: 239, t: "Always leave your spare key with the front desk in the lobby." },
      { n: 240, t: "Heads up, the elevator is out of service on the third floor today." }
    ]
  },
  {
    name: '25 · Day 11 – Housing, Streets & Daily Errands – Part 2 (241–250)', tr: ["افتكر تنزل من درج الطوارئ على طول لو الكهرباء قطعت.", "اقرأ شروط تجديد عقد الإيجار كويس قبل ما تمضي.", "اتأكد إن كل مستأجر بيبلغ عن أي تسريب خلال 24 ساعة.", "ابعت رسالة سريعة لصاحب العقار عشان قفل البوابة المكسور.", "هيحجزوا مبلغ تأمين على الشقة لحد ما تمشي وتسيبها.", "المية شاملة الإيجار، بس فاتورة الكهرباء عليك إنت.", "انقطاع الكهرباء قطع النور عن المنطقة كلها حوالي 3 ساعات.", "خلي دايمًا معاك مفتاح احتياطي في مكان أمان عشان لو قفلت الباب عليك.", "خلي بالك، الواي فاي بقاله الصبح بيقطع ومش مستقر خالص.", "اعمل حسابك عشان شغل الشهر دايمًا بيتضاعف على آخره."], sentences: [
      { n: 241, t: "Remember to take the stairwell right away if the power ever goes out." },
      { n: 242, t: "Read over the lease renewal terms before you go ahead and sign." },
      { n: 243, t: "Make sure every tenant reports any leaks within 24 hours." },
      { n: 244, t: "Shoot your landlord a quick text about the broken gate lock." },
      { n: 245, t: "They'll hold a security deposit on the apartment until you move out." },
      { n: 246, t: "Water is included in the rent, but the electric utility is on you." },
      { n: 247, t: "The power outage knocked out the whole block for about three hours." },
      { n: 248, t: "Always keep a spare key in a safe spot just in case you lock yourself out." },
      { n: 249, t: "Heads up, the Wi-Fi has been super erratic since this morning." },
      { n: 250, t: "Plan ahead because my workload always doubles at the end of the month." }
    ]
  },
  {
    name: "26 · Day 12 – Dining, Retail & Personal Services – Part 1 (251–260)",
    tr: [
      "خلي بالك، مبيسمحوش بأي تبديل في عرض الغداء بعد الظهر.",
      "روح خد كوباية تانية، إعادة تعبئة القهوة مجانية عند الكاونتر.",
      "للمعلومية بس، في إكرامية 20% مضافة بالفعل للمجموعات الكبيرة.",
      "اطلب دايمًا فاتورة مفصلة بكل البنود قبل ما تدفع.",
      "خد بالك، في رسوم إضافية بسيطة لو هتدفع بالفيزا لطلب أقل من 10 دولار.",
      "ارجع يوم التلات الصبح عشان ده اليوم اللي بيمَلُوا فيه الرفوف تاني.",
      "لقطت جاكيت حلو أوي في التصفية بنص التمن النهارده.",
      "خلي معاك الفاتورة عشان تقدر تبدل المقاس خلال 30 يوم.",
      "متنساش تحط كود الكوبون وإنت بتخلص الدفع.",
      "روح سجل اسمنا في قائمة الانتظار عشان ترابيزة في القعدة اللي بره."
    ],
    sentences: [
      { n: 251, t: "Heads up, they don't allow any substitutions on the lunch special after noon." },
      { n: 252, t: "Go ahead and grab another cup—coffee refills are complimentary at the counter." },
      { n: 253, t: "Just so you know, a 20% gratuity is already included for big groups." },
      { n: 254, t: "Always ask for an itemized bill before you go ahead and pay." },
      { n: 255, t: "Watch out, there's a small credit card surcharge on orders under ten bucks." },
      { n: 256, t: "Come back Tuesday morning because that's when they restock the shelves." },
      { n: 257, t: "I scored a really nice jacket on clearance for half price today." },
      { n: 258, t: "Keep your receipt so you can exchange the size within 30 days." },
      { n: 259, t: "Don't forget to drop in your voucher code right at checkout." },
      { n: 260, t: "Go ahead and put our name on the waitlist for a patio table." }
    ]
  },
  {
    name: "27 · Day 12 – Dining, Retail & Personal Services – Part 2 (261–270)",
    tr: [
      "تقدروا تقسموا طبق واحد هنا عادي عشان كمية الوجبة كبيرة جداً.",
      "اطلب منهم يحطوا التتبيلة على جنب لو مبتحبش الأكل حراق أوي.",
      "خد شوية مناديل وصوصات زيادة من عند مكان استلام الطلبات.",
      "سؤال سريع: هو عرض الغداء بيجي معاه مشروب ولا لأ؟",
      "خلينا نتقابل في الكافيه والمطعم الصغير اللي جنب الشارع الرئيسي.",
      "خلي بالك، مندوب التوصيل ساب الطرد بتاعك عند غرفة البريد.",
      "سيبه بدري بس، عادةً بيسلموا طلبات الدراي كلين تاني يوم على طول.",
      "اتأكد إنك محطيتش البالطو ده في الغسالة، ده لازم يتغسل دراي كلين.",
      "الترزي خلص تقصير طرف البنطلون في ميعاده بالظبط قبل الويك إند.",
      "وفر نفسك، مينفعش تفاصل في الأسعار جوه المحلات والسلاسل الكبيرة."
    ],
    sentences: [
      { n: 261, t: "You can totally split a plate here because the portion sizes are huge." },
      { n: 262, t: "Ask them to keep the seasoning on the side if you don't like it too spicy." },
      { n: 263, t: "Grab some extra napkins and condiments over by the pickup station." },
      { n: 264, t: "Quick question—does the lunch combo already come with a beverage?" },
      { n: 265, t: "Let's meet up at that little bistro right off the main avenue." },
      { n: 266, t: "Heads up, the courier dropped your package off right by the mailroom." },
      { n: 267, t: "Just drop it off early—their dry cleaning turnaround is usually one day." },
      { n: 268, t: "Make sure you don't throw that coat in the washer—it needs to be dry-cleaned." },
      { n: 269, t: "The tailor knocked out the hem alteration right on time for the weekend." },
      { n: 270, t: "Save your breath—you can't haggle over prices at big chain stores." }
    ]
  },
  {
    name: "28 · Day 13 – Clinics, Health Insurance & Pharmacy – Part 1 (271–280)",
    tr: [
      "بتدفع بس مبلغ تحمل ثابت 20 دولار عند الاستقبال في العيادة.",
      "خلي بالك، التأمين بتاعك مش هيبدأ يغطي غير بعد ما تخلص المبلغ المقتطع السنوي.",
      "اطلب من دكتورك الأساسي تحويل طبي عشان تقدر تروح لدكتور جلدية.",
      "اختار دايماً معمل جوه شبكة التأمين عشان متتفاجئش بفواتير عالية.",
      "خد الأدوية البديلة عشان تخلي اللي هتدفعه من جيبك قليل جداً.",
      "فعّل رسايل التنبيه عشان الصيدلية تبعتلك لما الدواء بتاعك يجهز.",
      "افتح تطبيق الصيدلية واطلب إعادة صرف الدواء قبل ما يخلص من عندك.",
      "راجع مع الصيدلي عشان تتأكد من الجرعة المظبوطة بعد الأكل.",
      "خد بالك، النعاس من ضمن الأعراض الجانبية المحتملة للدواء ده.",
      "فكك من الطوارئ وروح على طول مركز الرعاية العاجلة للالتواءات البسيطة."
    ],
    sentences: [
      { n: 271, t: "You just pay a twenty-dollar copay right at the clinic front desk." },
      { n: 272, t: "Heads up, your insurance only kicks in after you meet your deductible." },
      { n: 273, t: "Ask your primary doctor for a referral so you can see a dermatologist." },
      { n: 274, t: "Always pick an in-network lab so you don't get hit with surprise bills." },
      { n: 275, t: "Go with generic meds to keep your out-of-pocket costs super low." },
      { n: 276, t: "Sign up for text alerts so the pharmacy pings you when your prescription is ready." },
      { n: 277, t: "Just tap the pharmacy app to request a refill before you run out." },
      { n: 278, t: "Double-check with the pharmacist to confirm your dosage after meals." },
      { n: 279, t: "Watch out, drowsiness is one of the possible side effects of this med." },
      { n: 280, t: "Skip the ER and head straight to urgent care for minor sprains." }
    ]
  },
  {
    name: "29 · Day 13 – Clinics, Health Insurance & Pharmacy – Part 2 (281–290)",
    tr: [
      "اوصل بدري 10 دقايق عشان تلحق تملى استمارة البيانات الطبية.",
      "قول للممرضة على أكتر عرض تعبك قبل ما الدكتور يدخل.",
      "للمعلومية بس، فرز الحالات هو اللي بيحدد مين يدخل الأول في العيادة الزحمة.",
      "احجز ميعاد الفحص الدوري بتاعك قبل ما الجدول يتملي.",
      "افتكر تصوم من بالليل لو رايح تعمل تحاليل الصبح.",
      "اتأكد إنك حدثت بيانات دكتور الرعاية الأولية بتاعك على الموقع.",
      "راجع دايماً تغطية تأمين الأسنان بتاعك قبل ما تحجز تنضيف.",
      "متقلقش، تقدر تعترض على رفض المطالبة التأمينية بفاتورة مفصلة.",
      "حافظ دايماً على شرب المية وإنت سايق في حر كاليفورنيا الناشف ده.",
      "ادي لنفسك يوم راحة كامل تتعافى فيه بعد الإجراء الطبي."
    ],
    sentences: [
      { n: 281, t: "Show up ten minutes early so you have time to fill out the intake form." },
      { n: 282, t: "Let the nurse know your main symptom before the doctor comes in." },
      { n: 283, t: "Just so you know, triage decides who gets seen first at a busy clinic." },
      { n: 284, t: "Go ahead and book your routine checkup before the schedule fills up." },
      { n: 285, t: "Remember to fast overnight if you're heading in for morning lab work." },
      { n: 286, t: "Make sure you update your primary care doctor in the member portal." },
      { n: 287, t: "Always double-check your dental coverage before you book a cleaning." },
      { n: 288, t: "Don't stress—you can appeal a claim denial with an itemized receipt." },
      { n: 289, t: "Keep up with your hydration when you're driving in that dry California heat." },
      { n: 290, t: "Give yourself a full day of recovery to bounce back after the procedure." }
    ]
  },
  {
    name: "30 · Day 14 – Government, Mail & Civic Life – Part 1 (291–300)",
    tr: [
      "احجز ميعاد أونلاين دايماً قبل ما تروح إدارة المرور (DMV).",
      "اتأكد إنك خلصت تجديد الرخصة قبل ما غرامات التأخير تنزل عليك.",
      "يا إما تدفع المخالفة يا تعترض عليها قبل ما ميعاد المحكمة ييجي.",
      "طنّش الرسايل الوهمية اللي بتقولك إن جالك استدعاء رسمي من المحكمة.",
      "لازم تروح لموثق رسمي عشان يعتمد ويمضي على التوكيل ده.",
      "اتأكد إنك مرفق إقرار ممضي عشان يدعم الطلب بتاعك.",
      "خلي بالك، قوانين المرور بتتغير من مدينة للتانية جوه مقاطعة لوس أنجلوس.",
      "راجع القرار المحلي للمنطقة عشان تعرف مواعيد تنظيف الشوارع بالظبط.",
      "قوانين تقسيم المناطق مبتسمحش بيافطات تجارية كبيرة في الشوارع السكنية.",
      "اطلب من الموظف يختم ويعتمد النسخة دي عشان تقدر تقدمها في القنصلية."
    ],
    sentences: [
      { n: 291, t: "Always book an appointment online before you head to the DMV." },
      { n: 292, t: "Make sure you finish your registration renewal before the late fees kick in." },
      { n: 293, t: "Either pay or fight the citation before your court date comes up." },
      { n: 294, t: "Just ignore those spam texts claiming you got hit with a legal subpoena." },
      { n: 295, t: "You gotta grab a notary to sign off on that power of attorney." },
      { n: 296, t: "Make sure you attach a signed affidavit to back up your claim." },
      { n: 297, t: "Heads up, traffic rules can change by city jurisdiction all across LA County." },
      { n: 298, t: "Check the local ordinance so you know the exact street sweeping hours." },
      { n: 299, t: "Local zoning rules don't allow big business signs on residential blocks." },
      { n: 300, t: "Ask the clerk to certify that copy so you can hand it in at the consulate." }
    ]
  },
  {
    name: "31 · Day 14 – Government, Mail & Civic Life – Part 2 (301–310)",
    tr: [
      "ابعت الإخطار ده بريد مسجل بعلم الوصول عشان يبقى معاك إثبات تسليم أكيد.",
      "أجر صندوق بريد لو مش عايز جواباتك تفضل مرمية قدام البيت.",
      "افتكر تعمل تحويل للبريد على طول أول ما تنقل شقة جديدة.",
      "متكسلش في موضوع استدعاء هيئة المحلفين، رد عليهم قبل الميعاد النهائي.",
      "حط ورقة التصويت بتاعتك في صندوق المقاطعة الرسمي على طول.",
      "بص في دليل الناخبين، هتلاقي لجنتك الانتخابية مكتوبة عليه بالظبط.",
      "جدد باسبورك بدري من على موقع القنصلية عشان متعطلش نفسك.",
      "اسأل لو ورقك ده ينطبق عليه إعفاء من الرسوم.",
      "اعمل خطة تقسيط عشان تخلص متأخرات الضرايب اللي عليك واحدة واحدة.",
      "خبي دايماً رقم الضمان الاجتماعي (SSN) قبل ما ترفع أي مستند على النت."
    ],
    sentences: [
      { n: 301, t: "Send that notice by certified mail so you have solid proof of delivery." },
      { n: 302, t: "Grab a PO box if you don't want your home mail sitting out in the open." },
      { n: 303, t: "Remember to set up mail forwarding right away when you move apartments." },
      { n: 304, t: "Don't sleep on that jury duty summons—respond before the deadline." },
      { n: 305, t: "Just drop your mail ballot inside an official county drop box." },
      { n: 306, t: "Check the voter guide—your exact polling precinct is printed right on it." },
      { n: 307, t: "Renew your passport early through the consulate portal so you don't get stuck." },
      { n: 308, t: "Go ahead and ask if your paperwork qualifies for a fee exemption." },
      { n: 309, t: "Set up a payment plan so you can knock out those tax arrears slowly." },
      { n: 310, t: "Always do a quick redaction of your SSN before you upload any document." }
    ]
  },
  {
    name: "32 · Day 15 – Taxes, Credit & Billing – Part 1 (311–320)",
    tr: [
      "ظبط الاستقطاع الضريبي من مرتبك بدري عشان متلاقيش عليك فاتورة ضرايب ضخمة.",
      "تابع بريدك، الشركات عادةً بتبعت نموذج W-2 على أواخر شهر يناير.",
      "لو شغال شغل حر، هيجيلك نموذج 1099 عشان تقدم بيه إقرارك الضريبي.",
      "سجل الأميال اللي بتسوقها في الشغل عشان ده خصم ضريبي مهم جداً للسواقين.",
      "خلي دايماً معاك فواتيرك واضحة ومنظمة احتياطي لو جالك تدقيق من مصلحة الضرايب.",
      "اسأل الورشة لو تقدر تقسم فاتورة التصليح دي على 3 أقساط شهرية.",
      "سدد رصيدك بدري عشان متلبسش في فوايد سنوية (APR) عالية.",
      "حاول تخلي صرفك أقل من 30% من الحد الائتماني بتاع الكارت.",
      "خلي بالك، استخدام نسبة كبيرة من الكارت ممكن ينزل التقييم الائتماني بتاعك مؤقتاً.",
      "كلم البنك على طول واعمل اعتراض لو شفت أي خصم غريب على حسابك."
    ],
    sentences: [
      { n: 311, t: "Adjust your withholding early so you don't get stuck owing a huge tax bill." },
      { n: 312, t: "Watch your mail—employers usually send out your W-2 by late January." },
      { n: 313, t: "If you're doing gig work, you'll get a 1099 form to file your taxes." },
      { n: 314, t: "Track your business mileage because it's a super common deduction for drivers." },
      { n: 315, t: "Always hang on to clean receipts just in case you ever face an IRS audit." },
      { n: 316, t: "Ask the shop if you can split that repair bill into three monthly installments." },
      { n: 317, t: "Pay off your balance early so you don't get hit with crazy APR charges." },
      { n: 318, t: "Try to keep your spending below 30% of your total credit limit." },
      { n: 319, t: "Heads up, high credit utilization can temporarily knock down your score." },
      { n: 320, t: "Call your bank right away and file a dispute if you spot any weird charges." }
    ]
  },
  {
    name: "33 · Day 15 – Taxes, Credit & Billing – Part 2 (321–330)",
    tr: [
      "خلي إثبات التسليم معاك عشان متخسرش فلوسك لو المشتري عمل استرداد عبر البطاقة.",
      "فعل الدفع التلقائي لفاتورة موبايلك عشان متلبسش غرامات تأخير أبداً.",
      "ادفع المبلغ كامل خلال فترة السماح عشان تتفادى أي فوايد.",
      "متسيبش أي حساب يتأخر في السداد، عشان ده بيضر فرصك في القروض بعدين.",
      "خلص الفاتورة دي بسرعة قبل ما تتحول لشركات تحصيل الديون.",
      "للمعلومية بس، ضرايب العقار عادةً بتتدفع أوتوماتيك من حساب الضمان (Escrow).",
      "كل ما بتسدد جزء من القرض، صافي ملكيتك في البيت بيزيد أكتر.",
      "اعمل حساب إهلاك العربية وإنت بتحسب مكسبك الحقيقي.",
      "خلي دايماً معاك سيولة كفاية عشان تغطي أي تصليحات مفاجئة للعربية.",
      "إنك تحافظ على تدفق فلوسك ثابت هو اللي بيحمي قدرتك المالية على المدى الطويل."
    ],
    sentences: [
      { n: 321, t: "Keep delivery proof handy so you don't lose out if a buyer files a chargeback." },
      { n: 322, t: "Turn on autopay for your phone bill so you never get dinged with late fees." },
      { n: 323, t: "Pay the whole thing off during the grace period and you'll skip the interest." },
      { n: 324, t: "Don't let an account go delinquent—it really hurts your chances to borrow later." },
      { n: 325, t: "Sort that bill out ASAP before it gets sent over to collections." },
      { n: 326, t: "Just so you know, property taxes usually get paid straight from your escrow account." },
      { n: 327, t: "Every time you pay down the loan, you're building more equity in your place." },
      { n: 328, t: "Factor in vehicle depreciation when you're figuring out your real profit." },
      { n: 329, t: "Always keep enough liquidity on hand to cover surprise car repairs." },
      { n: 330, t: "Keeping your cash flow steady is what protects your long-term solvency." }
    ]
  }
];

/* App version, shown at the top of the app and printed on the add-file guide. Raise it on every update. */
const APP_VERSION = 'v1.2.3', APP_DATE = '29 Dec 2026';
const LIB_VERSION = 24;

/* Target word/phrase of every sentence, by sentence number: [word, Arabic meaning].
   Used by Mode -> Words. 1-50: meanings written by Claude (the PDFs list the words without meanings); 51+ from the PDFs. */
const WORDS = {
  1: ["Episode / Routine", "حلقة (من مسلسل) / روتين"],
  2: ["Wake up / Alarm clock rings", "يستيقظ من النوم / رنين المنبه"],
  3: ["The sun comes in through the window", "الشمس تدخل من الشباك"],
  4: ["Lie in bed / Lying down", "يستلقي في السرير / الاستلقاء"],
  5: ["Ceiling / Blanket / Right away", "السقف / البطانية / على الفور"],
  6: ["Stretch a little", "يتمدد قليلًا"],
  7: ["Sit up / Stand up", "يجلس معتدلًا / يقف"],
  8: ["Get up / Leave the bed", "يقوم / يغادر السرير"],
  9: ["Make the bed", "يرتّب السرير"],
  10: ["Have a shower / Have a bath", "يستحم بالدش / يستحم في البانيو"],
  11: ["Take a shower / Have a shower", "يأخذ دشًا (أمريكي / بريطاني)"],
  12: ["Soap / Shampoo", "صابون / شامبو"],
  13: ["Cleaned my teeth / Got dressed", "نظّفت أسناني / ارتديت ملابسي"],
  14: ["Put on some makeup", "تضع بعض المكياج"],
  15: ["Warm tea or coffee", "شاي أو قهوة دافئة"],
  16: ["Kitchen / Living room", "المطبخ / غرفة المعيشة (الصالة)"],
  17: ["Light lunch / Soup / Toast / Rice / Vegetables", "غداء خفيف / شوربة / توست / أرز / خضار"],
  18: ["In a café / Catch up", "في مقهى / يتبادل الأخبار"],
  19: ["Do the shopping / Have a late night", "يتسوق (شراء الطلبات) / يسهر حتى وقت متأخر"],
  20: ["Our own lives / Daily routine", "حياتنا الخاصة / الروتين اليومي"],
  21: ["To feel clean / Still sleepy", "ليشعر بالنظافة / لسه نعسان"],
  22: ["Water wakes me up / Feel more alive / Hello to the day", "الماء يوقظني / أشعر بحيوية أكثر / ترحيب باليوم الجديد"],
  23: ["Sweaty / Quick rinse", "متعرق / شطف سريع"],
  24: ["Have a bath / Sit in a big tub of warm water", "حمام في البانيو / الجلوس في حوض كبير بماء دافئ"],
  25: ["Add bubbles / Enjoy the quiet / Calming", "إضافة رغوة / الاستمتاع بالهدوء / مهدّئ"],
  26: ["Though / A quick five-minute shower", "مع ذلك / دش سريع خمس دقائق"],
  27: ["Cleaning and tidying / Do the housework", "تنظيف وترتيب / أعمال المنزل"],
  28: ["Make your bed / Fix your bed", "رتّب سريرك / اضبط سريرك"],
  29: ["Pull the blanket straight / Look tidy and fresh", "شدّ البطانية / يبدو مرتبًا ومنعشًا"],
  30: ["Washing the dishes", "غسل الأطباق (المواعين)"],
  31: ["Hello / Hi", "أهلًا / مرحبًا"],
  32: ["Excuse me", "لو سمحت / عفوًا"],
  33: ["Thank you", "شكرًا"],
  34: ["You're welcome", "على الرحب والسعة / العفو"],
  35: ["Where is...", "أين يقع...؟"],
  36: ["How much is this?", "بكم هذا؟ / كم سعر هذا؟"],
  37: ["I need help", "أحتاج مساعدة"],
  38: ["Open / Closed", "مفتوح / مغلق"],
  39: ["Today / Tomorrow", "اليوم / غدًا"],
  40: ["Cash or Card", "نقدًا أو بالبطاقة"],
  41: ["Where is the restroom?", "أين دورة المياه؟"],
  42: ["Address", "العنوان"],
  43: ["Phone number", "رقم الهاتف"],
  44: ["Appointment", "موعد / حجز"],
  45: ["ID / Identification", "بطاقة هوية / إثبات شخصية"],
  46: ["Schedule", "جدول مواعيد"],
  47: ["Location", "الموقع"],
  48: ["Available", "متاح / متفرغ"],
  49: ["Emergency", "حالة طارئة"],
  50: ["Confirmation", "تأكيد"],
  51: ["Grocery store", "متجر البقالة / السوبر ماركت"],
  52: ["Aisle", "ممر (في المتجر)"],
  53: ["Expiration date", "تاريخ انتهاء الصلاحية"],
  54: ["Discount", "خصم / تخفيض"],
  55: ["Receipt", "إيصال / فاتورة الشراء"],
  56: ["Refund", "استرداد المبلغ"],
  57: ["Delivery", "توصيل الطلب"],
  58: ["Tracking number", "رقم تتبع الشحنة"],
  59: ["Signature", "توقيع / إمضاء"],
  60: ["Gas station", "محطة وقود"],
  61: ["Traffic", "زحام المرور"],
  62: ["Parking spot", "مكان ركن / موقف سيارة"],
  63: ["Directions", "إرشادات الطريق / الاتجاهات"],
  64: ["Delay", "تأخير"],
  65: ["Neighborhood", "حي / منطقة سكنية"],
  66: ["Driver's license", "رخصة القيادة"],
  67: ["Insurance", "تأمين"],
  68: ["Maintenance", "صيانة"],
  69: ["Estimate", "تقدير تكلفة"],
  70: ["Instructions", "تعليمات الاستخدام"],
  71: ["Availability", "مدى التوفر / التفرغ"],
  72: ["Reschedule", "إعادة جدولة / تغيير الموعد"],
  73: ["Requirement", "متطلب / شرط أساسي"],
  74: ["Policy", "سياسة / نظام التعامل"],
  75: ["Procedure", "إجراء / خطوات تنفيذية"],
  76: ["Feedback", "ملاحظات / تقييم"],
  77: ["Inquiry", "استفسار / سؤال"],
  78: ["Assistance", "مساعدة / تقديم العون"],
  79: ["Contact info", "بيانات التواصل"],
  80: ["Update", "تحديث / جديد المعلومات"],
  81: ["Issue", "مشكلة"],
  82: ["Urgent", "عاجل / طارئ"],
  83: ["Permission", "إذن / تصريح"],
  84: ["Document", "وثيقة / مستند"],
  85: ["Receipt of payment", "إيصال استلام الدفع"],
  86: ["Fee", "رسوم / تكلفة خدمة"],
  87: ["Total amount", "المبلغ الإجمالي"],
  88: ["Due date", "تاريخ الاستحقاق / آخر موعد"],
  89: ["Notice", "إشعار / تنبيه"],
  90: ["Reminder", "تذكير"],
  91: ["Deadline", "الموعد النهائي لتسليم العمل"],
  92: ["Priority", "أولوية / أسبقية"],
  93: ["Task", "مهمة / تكليف عمل"],
  94: ["Free", "فاضي / متاح"],
  95: ["Shift", "وردية عمل / فترة عمل"],
  96: ["Performance", "مستوى الأداء"],
  97: ["Efficiency", "كفاءة / فاعلية العمل"],
  98: ["Confirm", "تأكيد / إقرار"],
  99: ["Slight", "بسيط / خفيف"],
  100: ["Option", "خيار / بديل مطروح"],
  101: ["Alternative", "بديل آخر"],
  102: ["Standard", "معيار / مقياس قياسي"],
  103: ["Condition", "حالة / شرط"],
  104: ["Status", "حالة الطلب أو المعاملة"],
  105: ["Instruction", "تعليمات / إرشادات"],
  106: ["Verify", "التحقق من صحة الشيء"],
  107: ["Approval", "موافقة / اعتماد رسمية"],
  108: ["Category", "فئة / تصنيف"],
  109: ["Circling", "يلف حوالين المكان"],
  110: ["Destination", "الوجهة / المكان المقصود الوصول إليه"],
  111: ["Statement", "كشف حساب / بيان مالي"],
  112: ["Balance", "الرصيد المتبقي"],
  113: ["Transaction", "معاملة مالية / حركة حساب"],
  114: ["Deposit", "إيداع مالي / مبلغ تأمين"],
  115: ["Withdrawal", "سحب أموال"],
  116: ["Transfer", "تحويل أموال"],
  117: ["Invoice", "فاتورة مطالبات / فاتورة تجارية"],
  118: ["Expense", "مصروف / تكلفة تشغيلية"],
  119: ["Budget", "ميزانية محدودة / مخصص مالي"],
  120: ["Hassle", "وجع دماغ / تعقيد"],
  121: ["Investment", "استثمار / رأس مال مستثمر"],
  122: ["Capital", "رأس المال الأساسي"],
  123: ["Contract", "عقد رسمي / اتفاقية مبرمة"],
  124: ["Agreement", "اتفاق / موافقة متبادلة"],
  125: ["Clause", "بند في عقد أو لائحة"],
  126: ["Registration", "تسجيل رسمي / قيد"],
  127: ["License", "رخصة / تصريح عمل رسمي"],
  128: ["Identity", "هوية شخصية / إثبات شخصية"],
  129: ["Page", "صفحة"],
  130: ["Email", "البريد الإلكتروني"],
  131: ["Smoothly", "بسلاسة"],
  132: ["Inspection", "فحص / معاينة رسمية"],
  133: ["Repair", "إصلاح / تصليح"],
  134: ["Kit", "شنطة أدوات"],
  135: ["Caution", "حذر / حيطة"],
  136: ["Hazard", "خطر / مصدر أذى"],
  137: ["Detour", "تحويلة / طريق بديل"],
  138: ["Freeway", "طريق سريع"],
  139: ["Intersection", "تقاطع طرق"],
  140: ["Speed limit", "الحد الأقصى للسرعة"],
  141: ["Fuel", "وقود / بنزين"],
  142: ["Breakdown", "عطل مفاجئ"],
  143: ["Towing", "سحب / قطر"],
  144: ["Copy", "نسخة"],
  145: ["Claim", "مطالبة تأمينية"],
  146: ["Damage", "أضرار / تلفيات"],
  147: ["Accident", "حادثة / تصادم"],
  148: ["Passenger", "راكب / مرافق"],
  149: ["Route", "مسار / خط سير"],
  150: ["Distance", "مسافة أمان"],
  151: ["Follow-up", "متابعة"],
  152: ["Review", "يراجع / يدقق"],
  153: ["Request", "يطلب رسميًا"],
  154: ["Complete", "يكمل / ينهي"],
  155: ["Provide", "يزود / يقدم"],
  156: ["Manage", "يدير / يتعامل مع"],
  157: ["Improve", "يحسن / يطور"],
  158: ["Resolve", "يحل المشكلة"],
  159: ["Track", "يتتبع / يراقب"],
  160: ["Submit", "يقدم / يرفع مستندًا"],
  161: ["Arrange", "يرتب / ينظم"],
  162: ["Always", "دايمًا"],
  163: ["Maintain", "يحافظ على / يصون"],
  164: ["Assist", "يساعد / يعاون"],
  165: ["Process", "يعالج / يعتمد معاملة"],
  166: ["Notify", "يخطر / يبلغ"],
  167: ["Obtain", "يحصل على"],
  168: ["Prepare", "يجهز / يعد"],
  169: ["Select", "يختار / يحدد"],
  170: ["Remember", "يفتكر"],
  171: ["Account", "حساب بنكي / مصرفي"],
  172: ["Mobile", "موبايل"],
  173: ["Cover", "يغطي (تكلفة)"],
  174: ["Teller", "موظف الشباك"],
  175: ["Network", "شبكة"],
  176: ["Download", "ينزّل / يحمّل"],
  177: ["Monthly", "شهري"],
  178: ["Proof", "إثبات"],
  179: ["Statement of Information", "بيان المعلومات الرسمي"],
  180: ["Tax ID", "الرقم الضريبي للمؤسسة"],
  181: ["Permit", "تصريح / إذن رسمي"],
  182: ["Valid", "سارٍ / صالح"],
  183: ["Bottom", "أسفل الصفحة"],
  184: ["Clauses", "بنود"],
  185: ["Application", "طلب تقديم / استمارة"],
  186: ["Verification", "تأكيد / إثبات شخصية"],
  187: ["Record", "سجل / وثيقة محفوظة"],
  188: ["Vehicle", "مركبة"],
  189: ["Authorization", "تفويض / تصريح بالصلاحية"],
  190: ["Compliance", "الامتثال للأنظمة / التوافق"],
  191: ["Sort", "sort it out = يحل المشكلة"],
  192: ["Escalate", "تصعيد المشكلة لمستوى أعلى"],
  193: ["Resolution", "حل المشكلة / تسوية"],
  194: ["Support", "الدعم الفني / المساعدة"],
  195: ["Agent", "ممثل الخدمة"],
  196: ["Ticket", "تذكرة بلاغ / طلب مساعدة"],
  197: ["Package", "طرد / شحنة"],
  198: ["Leave", "يغادر / يسيب"],
  199: ["Return", "إعادة / إرجاع الشحنة"],
  200: ["Scan", "مسح ضوئي (باركود)"],
  201: ["Finished", "خلّص"],
  202: ["Block", "فترة عمل محددة (بلوك)"],
  203: ["Caused", "سبّب"],
  204: ["Attempt", "محاولة تسليم"],
  205: ["Customer", "عميل / زبون"],
  206: ["Double-check", "يتأكد تاني"],
  207: ["Access code", "رمز الدخول / الكود"],
  208: ["Missed", "يفوت / يتنسي"],
  209: ["Appeal", "استئناف / اعتراض رسمي"],
  210: ["Documents", "مستندات"],
  211: ["Latest", "الأحدث"],
  212: ["Notification", "إشعار / تنبيه"],
  213: ["Settings", "إعدادات"],
  214: ["Navigation", "التوجيه / الملاحة"],
  215: ["Fastest", "الأسرع"],
  216: ["Away", "على بعد"],
  217: ["Connection", "اتصال الشبكة / الإنترنت"],
  218: ["Offline", "غير متصل بالشبكة"],
  219: ["Signal", "إشارة البث / التغطية"],
  220: ["Battery", "بطارية الهاتف"],
  221: ["Charger", "شاحن"],
  222: ["Approve", "موافقة / قبول"],
  223: ["Decline", "رفض / عدم قبول"],
  224: ["Password", "كلمة المرور / السر"],
  225: ["Username", "اسم المستخدم"],
  226: ["Log in", "تسجيل الدخول"],
  227: ["Log out", "تسجيل الخروج"],
  228: ["GPS", "نظام تحديد المواقع"],
  229: ["ETA (Estimated Time of Arrival)", "الوقت المتوقع للوصول"],
  230: ["Sync", "مزامنة البيانات"],
  231: ["Neighbor", "جار"],
  232: ["Curb", "رصيف الشارع"],
  233: ["Sidewalk", "ممر المشاة"],
  234: ["Crosswalk", "ممر عبور المشاة"],
  235: ["Cross street", "الشارع المتقاطع"],
  236: ["Landmark", "معلم بارز"],
  237: ["Errand", "مشوار / مهمة سريعة"],
  238: ["Queue", "طابور انتظار"],
  239: ["Lobby", "ردهة المدخل / اللوبي"],
  240: ["Elevator", "مصعد / أسانسير"],
  241: ["Stairwell", "درج الطوارئ"],
  242: ["Lease", "عقد إيجار"],
  243: ["Tenant", "مستأجر"],
  244: ["Landlord", "مالك العقار"],
  245: ["Apartment", "شقة / عمارة"],
  246: ["Utility", "مرفق خدمي (كهرباء / ماء)"],
  247: ["Outage", "انقطاع الخدمة"],
  248: ["Spare", "احتياطي"],
  249: ["Erratic", "متقلب / غير منتظم"],
  250: ["Workload", "حجم العمل"],
  251: ["Substitutions", "بدائل في الطلبات"],
  252: ["Complimentary", "مجاني / مقدم من المكان"],
  253: ["Gratuity", "إكرامية / بقشيش"],
  254: ["Itemized", "مفصل بالبنود"],
  255: ["Surcharge", "رسوم إضافية"],
  256: ["Restock", "إعادة توفير البضاعة"],
  257: ["Clearance", "تصفية / تخفيض نهائي"],
  258: ["Exchange", "استبدال"],
  259: ["Voucher", "قسيمة / كوبون"],
  260: ["Waitlist", "قائمة الانتظار"],
  261: ["Portion", "حصة / كمية الوجبة"],
  262: ["Seasoning", "تتبيلة / بهارات"],
  263: ["Condiments", "صلصات وتوابل مرافقة"],
  264: ["Beverage", "مشروب"],
  265: ["Bistro", "مقهى ومطعم صغير"],
  266: ["Courier", "مندوب توصيل"],
  267: ["Turnaround", "مدة الإنجاز / التسليم"],
  268: ["Dry-clean", "تنظيف جاف"],
  269: ["Alteration", "تعديل / تقصير ملابس"],
  270: ["Haggle", "مساومة / فصال"],
  271: ["Copay", "مبلغ التحمل الثابت للزيارة"],
  272: ["Deductible", "المبلغ المقتطع السنوي قبل التغطية"],
  273: ["Referral", "تحويل طبي لمتخصص"],
  274: ["In-network", "ضمن شبكة التأمين المعتمدة"],
  275: ["Out-of-pocket", "الدفع المباشر من جيبك"],
  276: ["Prescription", "وصفة طبية / روشتة"],
  277: ["Refill", "إعادة صرف الدواء"],
  278: ["Dosage", "الجرعة المحددة"],
  279: ["Side effects", "أعراض جانبية"],
  280: ["Urgent care", "مركز رعاية عاجلة"],
  281: ["Intake form", "استمارة تسجيل البيانات الطبية"],
  282: ["Symptom", "عرض مرضي"],
  283: ["Triage", "فرز الحالات حسب الأولوية"],
  284: ["Checkup", "فحص دوري"],
  285: ["Lab work", "تحاليل مخبرية"],
  286: ["Primary care", "الرعاية الصحية الأولية"],
  287: ["Coverage", "التغطية التأمينية"],
  288: ["Claim denial", "رفض مطالبة تأمينية"],
  289: ["Hydration", "ترطيب الجسم بالسوائل"],
  290: ["Recovery", "تعاف / فترة استشفاء"],
  291: ["DMV", "إدارة المركبات والمحركات"],
  292: ["Renewal", "تجديد"],
  293: ["Citation", "مخالفة مرورية / استدعاء"],
  294: ["Subpoena", "أمر استدعاء رسمي"],
  295: ["Notary", "موثق رسمي"],
  296: ["Affidavit", "إقرار مشفوع بالقسم"],
  297: ["Jurisdiction", "الاختصاص القضائي / النطاق الإداري"],
  298: ["Ordinance", "قرار بلدي / لائحة محلية"],
  299: ["Zoning", "تصنيف استخدام الأراضي"],
  300: ["Certify", "يصادق / يعتمد رسمياً"],
  301: ["Certified mail", "بريد مسجل بعلم الوصول"],
  302: ["PO box", "صندوق بريد"],
  303: ["Forwarding", "تحويل البريد"],
  304: ["Jury duty", "خدمة هيئة المحلفين"],
  305: ["Ballot", "بطاقة الاقتراع"],
  306: ["Precinct", "دائرة انتخابية"],
  307: ["Consulate", "قنصلية"],
  308: ["Exemption", "إعفاء"],
  309: ["Arrears", "متأخرات مستحقة"],
  310: ["Redaction", "حجب / طمس البيانات الحساسة"],
  311: ["Withholding", "الاستقطاع الضريبي من الراتب"],
  312: ["W-2", "نموذج بيانات الأجور والضرائب"],
  313: ["1099", "نموذج دخل العمل الحر / المقاولين"],
  314: ["Deduction", "خصم ضريبي"],
  315: ["Audit", "مراجعة / تدقيق ضريبي"],
  316: ["Installment", "قسط"],
  317: ["APR", "معدل الفائدة السنوي"],
  318: ["Credit limit", "الحد الائتماني للبطاقة"],
  319: ["Utilization", "نسبة استخدام الائتمان"],
  320: ["Dispute", "اعتراض / نزاع على معاملة"],
  321: ["Chargeback", "استرداد قسري للمبلغ عبر البطاقة"],
  322: ["Autopay", "الدفع التلقائي"],
  323: ["Grace period", "فترة سماح دون فوائد"],
  324: ["Delinquent", "متأخر عن السداد"],
  325: ["Collections", "تحصيل الديون المتأخرة"],
  326: ["Escrow", "حساب ضمان / وسيط مالي"],
  327: ["Equity", "صافي الملكية / القيمة الصافية"],
  328: ["Depreciation", "إهلاك / انخفاض قيمة الأصل"],
  329: ["Liquidity", "سيولة نقدية"],
  330: ["Solvency", "ملاءة مالية / قدرة على الوفاء"]
};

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

const WORD_DICT = {
  // Articles, pronouns, prepositions, conjunctions & auxiliaries
  a: 'أداة نكرة', an: 'أداة نكرة', the: 'الـ',
  i: 'أنا', you: 'أنت / أنتم', he: 'هو', she: 'هي', it: 'هو / هي', we: 'نحن', they: 'هم',
  me: 'لي / إياي', him: 'له', her: 'لها', us: 'لنا', them: 'لهم',
  my: 'الخاص بي', your: 'الخاص بك', his: 'الخاص به', our: 'الخاص بنا', their: 'الخاص بهم',
  this: 'هذا', that: 'ذلك', these: 'هؤلاء', those: 'أولئك',
  in: 'في / داخل', on: 'على', at: 'عند / في', to: 'إلى / لـ', for: 'لـ / من أجل',
  with: 'مع', from: 'من', of: 'من', by: 'بواسطة / بجانب', about: 'عن / تقريبًا',
  into: 'إلى داخل', out: 'خارج', off: 'بعيدًا / متوقف', up: 'لأعلى', down: 'لأسفل',
  and: 'و', or: 'أو', but: 'لكن', so: 'لذلك', if: 'إذا', when: 'عندما',
  because: 'لأن', before: 'قبل', after: 'بعد', once: 'بمجرد أن',
  am: 'أكون', is: 'يكون', are: 'يكونون', was: 'كان', were: 'كانوا', be: 'يكون', been: 'كان',
  have: 'يملك / لديه', has: 'يملك / لديه', had: 'كان لديه',
  do: 'يفعل', does: 'يفعل', did: 'فعل', can: 'يستطيع', could: 'استطاع',
  will: 'سوف', would: 'سوف / يود', not: 'لا', no: 'لا', yes: 'نعم',
  // Core & routine
  alarm: 'منبه', bed: 'سرير', blanket: 'بطانية', breakfast: 'فطار', bus: 'أتوبيس',
  car: 'سيارة', coffee: 'قهوة', day: 'يوم', dinner: 'عشاء', door: 'باب',
  driver: 'سائق', evening: 'مساء', food: 'طعام', friend: 'صديق', gas: 'بنزين',
  home: 'منزل', kitchen: 'مطبخ', lunch: 'غداء', morning: 'صباح', night: 'ليل',
  order: 'طلب', parking: 'ركنة', phone: 'هاتف', pillow: 'مخدة', police: 'شرطة',
  price: 'سعر', receipt: 'إيصال', rent: 'إيجار', room: 'غرفة', routine: 'روتين',
  shower: 'دش', street: 'شارع', sun: 'شمس', tax: 'ضريبة', tea: 'شاي',
  traffic: 'زحمة', water: 'ماء', week: 'أسبوع', window: 'شباك', work: 'عمل',
  episode: 'حلقة', favorite: 'مفضل', show: 'مسلسل', anyway: 'المهم', daily: 'يومي',
  usually: 'عادة', wake: 'يصحى', ring: 'يرن', clock: 'ساعة', sometimes: 'أحيانًا',
  sound: 'صوت', right: 'يمين / بالضبط', next: 'التالي', come: 'يأتي', light: 'ضوء / يضيء / خفيف',
  whole: 'كامل', know: 'يعرف', time: 'وقت', start: 'يبدأ', lie: 'يستلقي',
  back: 'ظهر', quiet: 'هادئ', minute: 'دقيقة', stare: 'يحدق', ceiling: 'سقف',
  kick: 'يركل / يزق', try: 'يحاول', move: 'يتحرك', stand: 'يقف', stretch: 'يتمطى',
  reach: 'يمد / يصل / يتواصل', arm: 'ذراع', body: 'جسم', sit: 'يجلس', edge: 'حافة',
  finally: 'أخيرًا', walk: 'يمشي', bedroom: 'غرفة نوم', make: 'يصنع / يرتب',
  sheet: 'ملاءة', neat: 'مرتب', quick: 'سريع', weekend: 'عطلة نهاية الأسبوع',
  bath: 'حمام', warm: 'دافئ',
  // Part 2 & 3
  here: 'هنا', california: 'كاليفورنيا', people: 'ناس', say: 'يقول', while: 'بينما',
  hear: 'يسمع', hop: 'يقفز', soap: 'صابون', shampoo: 'شامبو', hair: 'شعر',
  brush: 'يفرش', tooth: 'سن', dress: 'يرتدي', clean: 'نظيف / ينظف', cloth: 'ملابس',
  head: 'يتجه', sister: 'أخت', put: 'يضع', makeup: 'مكياج', since: 'بما أن',
  air: 'هواء', feel: 'يشعر', chilly: 'بارد قليلًا', cup: 'كوب', tidy: 'يرتب',
  living: 'معيشة', anyone: 'أي شخص', over: 'فوق / يزور', soup: 'شوربة',
  hot: 'ساخن', toast: 'توست', rice: 'أرز', fresh: 'طازج', vegetable: 'خضار',
  later: 'لاحقًا', meet: 'يقابل', buddy: 'صديق', cafe: 'مقهى', grab: 'يأخذ / يلتقط',
  catch: 'يلحق / يتابع', shop: 'يتسوق / ورشة', grocery: 'بقالة', text: 'رسالة نصية',
  yesterday: 'أمس', everyone: 'الجميع', busy: 'مشغول', life: 'حياة', simple: 'بسيط',
  really: 'حقًا', help: 'يساعد', organize: 'ينظم', first: 'أول', thing: 'شيء',
  especially: 'خصوصًا', sleepy: 'نعسان', alive: 'حيوي', ready: 'مستعد', hello: 'أهلاً',
  hit: 'يضرب / يذهب إلى', gym: 'نادي رياضي', sweaty: 'متعرق', rinse: 'شطف',
  afterward: 'بعد ذلك', tub: 'حوض', unwind: 'يسترخي', add: 'يضيف', bubble: 'فقاعة / رغوة',
  enjoy: 'يستمتع', calm: 'هادئ / مريح', long: 'طويل', though: 'رغم ذلك', fine: 'جيد',
  saturday: 'السبت', housework: 'أعمال منزلية', done: 'منتهي', early: 'مبكر', mom: 'أم',
  always: 'دائمًا', tell: 'يخبر', leave: 'يغادر', mean: 'يعني', pull: 'يسحب / يشد',
  straight: 'مستقيم', wash: 'يغسل', dish: 'طبق / مواعين', sink: 'حوض', empty: 'فارغ',
  // California life & services
  hey: 'أهلاً', go: 'يذهب', today: 'اليوم', excuse: 'عذرًا', squeeze: 'يمر بصعوبة',
  past: 'بجانب', aisle: 'ممر', thank: 'يشكر', hold: 'يمسك', appreciate: 'يقدر',
  welcome: 'على الرحب', good: 'جيد', drive: 'يقود', safe: 'آمن', where: 'أين',
  nearest: 'الأقرب', station: 'محطة', decent: 'مناسب', around: 'حول', much: 'كم',
  sale: 'مبيع', need: 'يحتاج', figure: 'يفهم / يحدد', freeway: 'طريق سريع', exit: 'مخرج',
  toward: 'نحو', downtown: 'وسط المدينة', open: 'مفتوح', late: 'متأخر', close: 'يغلق',
  crazy: 'جنوني', run: 'يقضي / يركض', errand: 'مشوار', tomorrow: 'غدًا', guy: 'شخص / جماعة',
  apple: 'أبل', pay: 'يدفع', strictly: 'فقط / بدقة', cash: 'نقدي', card: 'بطاقة',
  restroom: 'دورة مياه', key: 'مفتاح', code: 'رمز', exact: 'دقيق', address: 'عنوان',
  plug: 'يدخل', gps: 'ملاحة', best: 'أفضل', number: 'رقم',
  book: 'يحجز', appointment: 'موعد', dmv: 'إدارة المرور', wait: 'ينتظر', line: 'طابور',
  sure: 'متأكد', license: 'رخصة', valid: 'ساري', id: 'هوية', let: 'دع',
  check: 'يفحص', schedule: 'جدول', free: 'متاح / فارغ', drop: 'يرسل / يسقط',
  pin: 'دبوس موقع', location: 'موقع', park: 'يركن', building: 'مبنى', now: 'الآن',
  case: 'حالة', serious: 'خطير', emergency: 'طارئ', road: 'طريق', call: 'يتصل',
  just: 'للتو / فقط', confirmation: 'تأكيد', online: 'إلكتروني', pickup: 'استلام',
  // Day 2 & 3
  olive: 'زيتون', oil: 'زيت', expiration: 'انتهاء الصلاحية', date: 'تاريخ',
  milk: 'حليب', carton: 'علبة', cart: 'عربة', discount: 'خصم', checkout: 'الدفع',
  enter: 'يدخل', keep: 'يحفظ', bag: 'حقيبة', size: 'مقاس', fit: 'يناسب',
  customer: 'عميل', service: 'خدمة', desk: 'مكتب', refund: 'استرجاع', item: 'غرض',
  delivery: 'توصيل', front: 'أمامي', track: 'يتتبع', package: 'طرد', ups: 'يو بي إس',
  require: 'يتطلب', signature: 'توقيع', stop: 'يتوقف', cheaper: 'أرخص', bumper: 'مصد / إكصدام',
  tough: 'صعب', spot: 'مكان', structure: 'مبنى / جراج', direction: 'اتجاه',
  sorry: 'آسف', delay: 'تأخير', accident: 'حادث', block: 'يسد', lane: 'حارة',
  neighborhood: 'حي', beach: 'شاطئ', renew: 'يجدد', insurance: 'تأمين',
  glove: 'قفاز', box: 'صندوق / درج', due: 'مستحق', maintenance: 'صيانة', change: 'تغيير',
  give: 'يعطي', estimate: 'تقدير', fix: 'يصلح',
  follow: 'يتبع', instruction: 'تعليمات', screen: 'شاشة', availability: 'التوافر',
  set: 'يضبط', reschedule: 'يعيد جدولة', dentist: 'طبيب أسنان', thursday: 'الخميس',
  requirement: 'شرط', account: 'حساب', store: 'متجر', return: 'إرجاع', policy: 'سياسة',
  rip: 'ينزع', tag: 'بطاقة سعر', nurse: 'ممرضة', procedure: 'إجراء', clinic: 'عيادة',
  uber: 'أوبر', ask: 'يطلب / يسأل', feedback: 'تقييم', ride: 'مشوار', lease: 'إيجار',
  office: 'مكتب', inquiry: 'استفسار', guest: 'ضيف', press: 'يضغط', zero: 'صفر',
  assistance: 'مساعدة', representative: 'ممثل', contact: 'تواصل', info: 'معلومات',
  shoot: 'يرسل', update: 'تحديث', issue: 'مشكلة', pump: 'مضخة', landlord: 'مالك',
  leak: 'تسريب', urgent: 'عاجل', permit: 'تصريح', permission: 'إذن', overnight: 'طوال الليل',
  scan: 'يمسح ضوئيًا', document: 'مستند', email: 'بريد إلكتروني', save: 'يحفظ',
  screenshot: 'لقطة شاشة', proof: 'إثبات', charge: 'يفرض رسومًا', extra: 'إضافي',
  fee: 'رسوم', credit: 'ائتمان', total: 'إجمالي', amount: 'مبلغ', expect: 'يتوقع',
  autopay: 'دفع تلقائي', miss: 'يفوت', electric: 'كهربائي', bill: 'فاتورة',
  management: 'إدارة', tape: 'يلصق', notice: 'إشعار', shutoff: 'قطع', reminder: 'تذكير',
  sweep: 'كنس / تنظيف',
  // get & common extras
  get: 'يحصل على / يصبح', gets: 'يحصل على / يصبح', getting: 'يحصل على / يصبح',
  got: 'حصل على / أصبح', gotten: 'حصل على / أصبح',
  uk: 'المملكة المتحدة', may: 'قد / ربما', fruit: 'فاكهة', map: 'خريطة',
  pulled: 'أوقف السيارة', basic: 'أساسي',
  // Added: common words that used to show the "كلمة (…)" fallback
  last: 'الماضي / آخر', watch: 'يشاهد', one: 'واحد', through: 'عبر / من خلال', away: 'بعيدًا',
  five: 'خمسة', two: 'اثنان', little: 'قليل / صغير', then: 'ثم', look: 'ينظر / يبدو',
  take: 'يأخذ', more: 'أكثر', also: 'أيضًا', use: 'يستخدم', teeth: 'أسنان', some: 'بعض',
  bit: 'قليل', own: 'الخاص', live: 'يعيش', lives: 'حياة', stay: 'يبقى', still: 'لا يزال',
  like: 'يحب / مثل', big: 'كبير', every: 'كل', should: 'ينبغي', finish: 'ينهي', how: 'كيف',
  which: 'أي / الذي', tonight: 'الليلة', see: 'يرى', there: 'هناك', any: 'أي',
  available: 'متاح', near: 'قريب من', what: 'ماذا / ما', amazon: 'أمازون', way: 'طريق / طريقة',
  than: 'من (للمقارنة)', higher: 'أعلى', payment: 'دفع', never: 'أبدًا', shopping: 'تسوق',
  // Hyphenated compounds (looked up without the hyphens)
  fiveminute: 'خمس دقائق', bumpertobumper: 'زحمة خانقة (مصد لمصد)', drivethru: 'الطلب من السيارة',
  selfcheckout: 'دفع ذاتي', checkin: 'تسجيل الدخول',
  // Day 4 additions (sentences 91-110)
  gotta: 'لازم (اختصار got to)',
  wrap: 'يخلّص / يلفّ',
  pm: 'مساءً / بعد الضهر',
  deadline: 'آخر ميعاد',
  safety: 'السلامة / الأمان',
  top: 'أهم / فوق',
  priority: 'أولوية',
  even: 'حتى',
  couple: 'اتنين / كام',
  as: 'زي / لما',
  soon: 'قريب',
  knock: 'يخبط / يضرب',
  task: 'مهمة / شغلانة',
  shift: 'وردية',
  distribution: 'توزيع',
  center: 'مركز',
  crew: 'فريق',
  kept: 'فضل / حافظ',
  great: 'ممتاز / حلو أوي',
  performance: 'أداء',
  all: 'كل',
  month: 'شهر',
  rush: 'استعجال / زحمة',
  group: 'يجمّع / مجموعة',
  grouping: 'تجميع',
  nearby: 'قريب',
  ton: 'كتير أوي / طن',
  boost: 'يزوّد / يقوّي',
  efficiency: 'كفاءة',
  confirm: 'يأكّد',
  slight: 'بسيط',
  slow: 'يبطّئ / بطيء',
  option: 'اختيار',
  swing: 'يعدّي / يمرّ',
  main: 'رئيسي',
  construction: 'تصليحات / بناء',
  alternative: 'بديل',
  route: 'طريق',
  stick: 'يلتزم / عصاية',
  same: 'نفس',
  high: 'عالي',
  quality: 'جودة',
  standard: 'معيار',
  everything: 'كل حاجة',
  condition: 'حالة / شرط',
  single: 'واحد',
  scratch: 'خدش',
  status: 'حالة',
  link: 'لينك / رابط',
  buzz: 'يرنّ الجرس',
  gate: 'بوابة',
  verify: 'يتأكد من',
  activate: 'يفعّل',
  manager: 'مدير',
  approval: 'موافقة',
  supply: 'مستلزمات',
  category: 'فئة / نوع',
  post: 'ينشر',
  listing: 'إعلان',
  list: 'قايمة',
  without: 'من غير',
  circle: 'يلفّ / دايرة',
  made: 'عمل / وصل',
  final: 'أخير / نهائي',
  destination: 'الوجهة',
  hour: 'ساعة',
  pick: 'يختار / يلتقط',
  // Single letters & short tokens
  s: 'لاحقة ملكية/جمع', t: 'اختصار', m: 'أنا', d: 'كان/سوف', ll: 'سوف', ve: 'لدي', re: 'تكون',
  // PDF 12
  monthly: 'شهري', bank: 'بنك', statement: 'كشف حساب', app: 'أبليكيشن', balance: 'رصيد', chunk: 'حتة كبيرة / مبلغ', alert: 'تنبيه / إشعار', transaction: 'معاملة مالية', atm: 'ماكينة الصراف', deposit: 'إيداع', limit: 'حد أقصى', withdrawals: 'عمليات سحب', mind: 'بال / عقل', paid: 'مدفوع / قبض', transfer: 'يحوّل', money: 'فلوس', savings: 'مدخرات / توفير', job: 'شغل / مهمة', invoice: 'فاتورة', onto: 'على / بـ', expense: 'مصروف', season: 'موسم', easier: 'أسهل', budget: 'ميزانية', broken: 'مكسور', full: 'كامل', hassle: 'وجع دماغ / مشكلة',
  // PDF 13
  solid: 'متين / كويس', tools: 'عدة / أدوات', smart: 'ذكي / كويس', investment: 'استثمار', want: 'عايز', grow: 'يكبّر / ينمّي', enough: 'كفاية', capital: 'رأس مال', small: 'صغير', business: 'شغل / مشروع تجاري', ground: 'الأرض', read: 'يقرا', print: 'كتابة مطبوعة', sign: 'يمضي', contract: 'عقد', both: 'الاتنين', signed: 'مضى', agreement: 'اتفاق', sorted: 'مترتب / خالص', doublecheck: 'يراجع تاني', cancellation: 'إلغاء', clause: 'بند', plan: 'خطة / باقة', registration: 'تسجيل', state: 'ولاية', active: 'ساري / شغال', apply: 'يقدّم', bring: 'يجيب', identity: 'هوية', bottom: 'آخر / تحت', page: 'صفحة', send: 'يبعت',
  // PDF 14–15
  regular: 'منتظم / دوري', smoothly: 'بسلاسة', pass: 'يعدّي / ينجح في', inspection: 'فحص', mechanics: 'ميكانيكية', engine: 'موتور', repair: 'تصليح', under: 'أقل من / تحت', kit: 'شنطة عدة', trunk: 'شنطة العربية', something: 'حاجة', caution: 'حذر', wet: 'مبلول', slick: 'زلق', hazards: 'مخاطر', deep: 'عميق', potholes: 'حفر في الطريق', damage: 'يبوظ / تلف', tires: 'كاوتش', detour: 'تحويلة', area: 'منطقة', heavy: 'تقيل / شديد', pushed: 'زق / أخّر', thirty: 'تلاتين', roll: 'يتحرك بالعربية', intersection: 'تقاطع', speed: 'سرعة', residential: 'سكني', fuel: 'بنزين / وقود', roadside: 'على جنب الطريق', breakdown: 'عطل مفاجئ', city: 'المدينة', arranged: 'رتّب', towing: 'سحب العربية', zone: 'منطقة', copy: 'نسخة', auto: 'خاص بالعربيات', file: 'يقدّم (طلب رسمي)', claim: 'مطالبة', clear: 'واضح', visible: 'ظاهر', report: 'يبلّغ', minor: 'بسيط', local: 'محلي', law: 'القانون', enforcement: 'تنفيذ', passenger: 'راكب', seatbelt: 'حزام الأمان', fastest: 'أسرع', distance: 'مسافة',
  // PDFs 16-23
  monday: 'يوم الاثنين', review: 'يراجع', details: 'تفاصيل', form: 'استمارة', request: 'يطلب', turn: 'يسلّم / يلف', yet: 'لسه', complete: 'يكمل', fields: 'خانات', website: 'موقع إلكتروني', provide: 'يقدم', photo: 'صورة', manage: 'يدير / يعرف ينظم', stressed: 'متضغط', practicing: 'التمرين', improve: 'يحسن', english: 'الإنجليزي', sat: 'قعدنا', together: 'سوا', resolve: 'يحل', fast: 'بسرعة / سريع', forget: 'ينسى', submit: 'يقدم / يرفع', weekly: 'أسبوعي', friday: 'يوم الجمعة', afternoon: 'بعد الضهر', arrange: 'يرتب', chat: 'دردشة / كلام', support: 'الدعم', maintain: 'يصون / يحافظ على', deal: 'يتعامل مع', team: 'فريق', happy: 'مبسوط / يسعده', assist: 'يساعد', whenever: 'في أي وقت', process: 'يعتمد / يخلص المعاملة', within: 'خلال', please: 'من فضلك', notify: 'يبلغ', behind: 'متأخر / ورا', obtain: 'يحصل على', prepare: 'يجهز', paperwork: 'أوراق', select: 'يختار', menu: 'قائمة', remember: 'افتكر', new: 'جديد', branch: 'فرع', mobile: 'موبايل', cover: 'يغطي', teller: 'موظف الشباك', withdrawal: 'سحب فلوس', innetwork: 'تابع للشبكة', download: 'ينزّل', records: 'سجلات', information: 'معلومات', secretary: 'سكرتير', setting: 'بتجهز / بتفتح', vendors: 'موردين', operating: 'تشتغل / تبدأ النشاط', anything: 'أي حاجة', fill: 'املأ', application: 'استمارة تقديم', approved: 'يتوافق عليه', faster: 'أسرع', verification: 'إثبات / تأكيد', record: 'سجل', throughout: 'طول', year: 'سنة', vehicle: 'عربية', authorization: 'تفويض', grant: 'يمنح / يدي', access: 'صلاحية الوصول / دخول', compliance: 'التزام بالقوانين', sort: 'يحل / يظبط', escalate: 'يصعّد', ticket: 'تذكرة بلاغ', senior: 'أعلى / أقدم', resolution: 'حل', during: 'أثناء', agent: 'موظف الخدمة', answered: 'رد على', questions: 'أسئلة', careful: 'حريص / خلي بالك', loading: 'بتحمّل', house: 'البيت / المكان', barcode: 'باركود', fourhour: 'أربع ساعات', caused: 'سبّب', short: 'قصير / بسيط', second: 'تاني', attempt: 'محاولة', locked: 'مقفول', type: 'اكتب', apartment: 'شقة / عمارة', nothing: 'ولا حاجة', appeal: 'اعتراض', think: 'يفتكر / شايف', penalty: 'مخالفة / جزاء', fair: 'عادل', latest: 'آخر / أحدث', version: 'نسخة', notifications: 'إشعارات', switch: 'غيّر / حوّل', settings: 'إعدادات', accuracy: 'دقة', builtin: 'مدمج في التطبيق', navigation: 'الملاحة', steer: 'تبعد عن', ten: 'عشرة', internet: 'إنترنت', connection: 'اتصال', offline: 'من غير نت', signal: 'إشارة', might: 'ممكن', weak: 'ضعيف', inside: 'جوه', garage: 'جراج', eye: 'عين', battery: 'بطارية', portable: 'متنقل', charger: 'شاحن', backup: 'احتياطي', ahead: 'قدام / اتفضل', approve: 'يوافق', terms: 'شروط', decline: 'يرفض', offer: 'عرض', strong: 'قوي', password: 'كلمة السر', username: 'اسم المستخدم', log: 'يسجل (دخول / خروج)', using: 'استخدام', shared: 'مشترك', device: 'جهاز', turned: 'متشغل', eta: 'الوقت المتوقع للوصول', sync: 'يعمل مزامنة', data: 'بيانات', regularly: 'بانتظام',
  // PDF 24
  hi: 'أهلًا / سلام', neighbor: 'جار', brought: 'جاب / دخّل', recycling: 'إعادة تدوير', bin: 'سلة / صندوق زبالة', curb: 'رصيف الشارع', seven: 'سبعة', sidewalk: 'ممر المشاة', bikes: 'عجل / دراجات', scooters: 'اسكوترات', crosswalk: 'ممر عبور المشاة', step: 'يخطو / ينزل', cross: 'متقاطع / يعبر', find: 'يلاقي / يجد', easily: 'بسهولة', tower: 'برج', landmark: 'معلم بارز / علامة مميزة', queue: 'طابور انتظار', outside: 'برّه / خارج', longer: 'أطول', spare: 'احتياطي', lobby: 'ردهة المدخل / اللوبي', elevator: 'أسانسير / مصعد', third: 'التالت / الثالث', floor: 'دور / أرضية',
  // PDF 25
  stairwell: 'درج الطوارئ', power: 'كهرباء / طاقة', ever: 'أبدًا / في أي وقت', renewal: 'تجديد', tenant: 'مستأجر', lock: 'قفل / يقفل', security: 'تأمين / أمان', until: 'لحد ما / حتى', included: 'شامل / متضمّن', utility: 'مرفق خدمي (كهرباء / ماء)', outage: 'انقطاع الخدمة', three: 'تلاتة', yourself: 'نفسك', wifi: 'واي فاي', super: 'جدًا / أوي', erratic: 'متقلب / مش مستقر', workload: 'حجم العمل', doubles: 'بيتضاعف', end: 'آخر / نهاية',
  heads: 'رؤوس', allow: 'يسمح', substitutions: 'بدائل في الطلبات', special: 'عرض خاص / مميز', noon: 'الظهر', another: 'تاني / أخرى', refills: 'إعادة تعبئة', complimentary: 'مجاني / مقدم من المكان', counter: 'الكاونتر', gratuity: 'إكرامية / بقشيش', already: 'بالفعل', groups: 'مجموعات', itemized: 'مفصل بالبنود', surcharge: 'رسوم إضافية', orders: 'طلبات', bucks: 'دولارات (عامية)', tuesday: 'يوم التلات', restock: 'إعادة توفير البضاعة', shelves: 'رفوف', scored: 'لقط / جاب بسعر حلو', nice: 'حلو / جميل', jacket: 'جاكيت', clearance: 'تصفية / تخفيض نهائي', half: 'نص', exchange: 'استبدال', days: 'أيام', voucher: 'قسيمة / كوبون', name: 'اسم', waitlist: 'قائمة الانتظار', patio: 'قعدة بره / فناء', table: 'ترابيزة',
  totally: 'تمامًا / عادي خالص', split: 'يقسم', plate: 'طبق', portion: 'حصة / كمية الوجبة', sizes: 'أحجام / مقاسات', huge: 'ضخم / كبير أوي', seasoning: 'تتبيلة / بهارات', side: 'جنب', too: 'زيادة عن اللزوم', spicy: 'حراق / مشطشط', napkins: 'مناديل', condiments: 'صلصات وتوابل مرافقة', question: 'سؤال', combo: 'وجبة كومبو / عرض', beverage: 'مشروب', bistro: 'مقهى ومطعم صغير', avenue: 'شارع رئيسي / جادة', courier: 'مندوب توصيل', dropped: 'ساب / نزل', mailroom: 'غرفة البريد', dry: 'جاف', cleaning: 'تنظيف', turnaround: 'مدة الإنجاز / التسليم', throw: 'يرمي / يحط', coat: 'بالطو / معطف', washer: 'غسالة', needs: 'بيحتاج', cleaned: 'يتنضف', tailor: 'ترزي', knocked: 'خلص / أنجز', hem: 'طرف / تَنية البنطلون', alteration: 'تعديل / تقصير ملابس', breath: 'نَفَس', haggle: 'مساومة / فصال', prices: 'أسعار', chain: 'سلسلة محلات', stores: 'محلات',
  twentydollar: 'عشرين دولار', copay: 'مبلغ التحمل الثابت للزيارة', only: 'بس / فقط', deductible: 'المبلغ المقتطع السنوي قبل التغطية', primary: 'أساسي / أولي', doctor: 'دكتور', referral: 'تحويل طبي لمتخصص', dermatologist: 'دكتور جلدية', lab: 'معمل تحاليل', surprise: 'مفاجئ / فجأة', generic: 'بديل (دواء بنفس المادة الفعالة)', meds: 'أدوية', outofpocket: 'الدفع المباشر من جيبك', costs: 'تكاليف / مصاريف', low: 'قليل / منخفض', pharmacy: 'صيدلية', pings: 'يبعت تنبيه / إشعار', prescription: 'وصفة طبية / روشتة', tap: 'افتح / دوس على', refill: 'إعادة صرف الدواء', pharmacist: 'صيدلي', dosage: 'الجرعة المحددة', meals: 'وجبات / أكل', drowsiness: 'نعاس / دوخة بسيطة', possible: 'محتمل / ممكن', effects: 'آثار / أعراض', med: 'دواء', skip: 'فكك من / سيّبك من', er: 'الطوارئ (ER)', care: 'رعاية', sprains: 'التواءات',
  intake: 'تسجيل / إدخال بيانات', symptom: 'عرض مرضي', triage: 'فرز الحالات حسب الأولوية', decides: 'بيحدد / بيقرر', who: 'مين / اللي', seen: 'يتشاف / يدخل للدكتور', checkup: 'فحص دوري', member: 'عضو / مشترك', portal: 'بوابة / موقع إلكتروني', dental: 'أسنان', coverage: 'التغطية التأمينية', stress: 'يقلق / يتوتر', denial: 'رفض', hydration: 'ترطيب الجسم بالسوائل', heat: 'حر / حرارة', recovery: 'تعافٍ / فترة استشفاء', bounce: 'يرجع / يقوم تاني',
  either: 'يا إما / أي منهما', fight: 'يعترض على / يقاوم', citation: 'مخالفة مرورية / استدعاء', court: 'محكمة', ignore: 'طنّش / تجاهل', spam: 'رسايل مزعجة / وهمية', claiming: 'بتدّعي / بتقول', legal: 'قانوني / رسمي', subpoena: 'أمر استدعاء رسمي', notary: 'موثق رسمي', attorney: 'محامي / وكيل قانوني', attach: 'يرفق', affidavit: 'إقرار مشفوع بالقسم', rules: 'قوانين / قواعد', jurisdiction: 'الاختصاص القضائي / النطاق الإداري', across: 'في كل أنحاء / عبر', la: 'لوس أنجلوس (LA)', county: 'مقاطعة', ordinance: 'قرار بلدي / لائحة محلية', zoning: 'تصنيف استخدام الأراضي / تقسيم المناطق', clerk: 'موظف', certify: 'يصادق / يعتمد رسمياً', hand: 'يسلم / يدي باليد', consulate: 'قنصلية', certified: 'مسجل / معتمد', mail: 'بريد / جوابات', po: 'بريد (PO Box = صندوق بريد)', sitting: 'قاعد / موجود', forwarding: 'تحويل البريد', sleep: 'ينام / يكسل', jury: 'هيئة محلفين', duty: 'واجب / خدمة', summons: 'استدعاء رسمي', respond: 'يرد / يستجيب', ballot: 'بطاقة اقتراع / ورقة تصويت', official: 'رسمي', voter: 'ناخب', guide: 'دليل / إرشاد', polling: 'تصويت / اقتراع', precinct: 'دائرة انتخابية / لجنة', passport: 'جواز سفر / باسبور', stuck: 'متعطل / محشور', qualifies: 'يستحق / ينطبق عليه', exemption: 'إعفاء', arrears: 'متأخرات مستحقة', slowly: 'ببطء / واحدة واحدة', redaction: 'حجب / طمس بيانات حساسة', ssn: 'رقم الضمان الاجتماعي (SSN)', upload: 'يرفع (ملف على النت)', adjust: 'يظبط / يعدّل', withholding: 'الاستقطاع الضريبي من الراتب', owing: 'مديون بـ / عليه فلوس', employers: 'أصحاب العمل / الشركات', w2: 'نموذج بيانات الأجور والضرائب (W-2)', january: 'شهر يناير', gig: 'شغل حر / بالطلب', mileage: 'عدد الأميال المقطوعة', common: 'شائع / منتشر', deduction: 'خصم ضريبي', hang: 'يحتفظ / يعلّق', face: 'يواجه / وش', irs: 'مصلحة الضرايب الأمريكية (IRS)', audit: 'مراجعة / تدقيق ضريبي', installments: 'أقساط', apr: 'معدل الفائدة السنوي (APR)', spending: 'صرف / إنفاق', below: 'أقل من / تحت', utilization: 'نسبة استخدام الائتمان', temporarily: 'مؤقتاً', score: 'تقييم / درجة ائتمانية', dispute: 'اعتراض / نزاع على معاملة', weird: 'غريب',
  handy: 'جاهز / في متناول إيدك',
  lose: 'يخسر',
  buyer: 'مشتري',
  chargeback: 'استرداد قسري للمبلغ عبر البطاقة',
  dinged: 'يتغرم / يتعاقب بغرامة',
  grace: 'سماح',
  period: 'فترة / مدة',
  interest: 'فائدة / فوايد',
  delinquent: 'متأخر عن السداد',
  hurts: 'يضر / يأذي',
  chances: 'فرص',
  borrow: 'يستلف / ياخد قرض',
  asap: 'بأسرع وقت ممكن (ASAP)',
  sent: 'اتبعت / اتحول',
  collections: 'تحصيل الديون المتأخرة',
  property: 'عقار / ملك',
  escrow: 'حساب ضمان / وسيط مالي',
  loan: 'قرض',
  equity: 'صافي الملكية / القيمة الصافية',
  place: 'مكان / بيت',
  factor: 'عامل / اعمل حساب',
  depreciation: 'إهلاك / انخفاض قيمة الأصل',
  real: 'حقيقي',
  profit: 'مكسب / ربح',
  liquidity: 'سيولة نقدية',
  flow: 'تدفق',
  steady: 'ثابت / مستقر',
  protects: 'يحمي',
  longterm: 'على المدى الطويل',
  solvency: 'ملاءة مالية / قدرة على الوفاء'
};

const WORD_STEMS = {
  watched: 'watch', watching: 'watch', woke: 'wake', woken: 'wake', rings: 'ring',
  comes: 'come', lights: 'light', lies: 'lie', stares: 'stare', kicks: 'kick',
  tries: 'try', moving: 'move', stands: 'stand', stretches: 'stretch', reaches: 'reach',
  sits: 'sit', walks: 'walk', makes: 'make', takes: 'take', has: 'have', having: 'have',
  says: 'say', heard: 'hear', hops: 'hop', uses: 'use', brushes: 'brush',
  dressed: 'dress', heading: 'head', putting: 'put', feels: 'feel', cleans: 'clean',
  tidies: 'tidy', goes: 'go', went: 'go', gone: 'go', going: 'go',
  meets: 'meet', grabbing: 'grab', texts: 'text',
  helps: 'help', wakes: 'wake', hitting: 'hit', gets: 'get', getting: 'get', got: 'get', gotten: 'get',
  adds: 'add', enjoys: 'enjoy', works: 'work', starts: 'start', tells: 'tell',
  leaves: 'leave', means: 'mean', pulls: 'pull', fixes: 'fix', washing: 'wash', stays: 'stay',
  running: 'run', holding: 'hold', appreciates: 'appreciate',
  coming: 'come', figuring: 'figure', closed: 'close', driving: 'drive',
  plugging: 'plug', booked: 'book', waiting: 'wait', checking: 'check',
  dropping: 'drop', parking: 'park', calling: 'call', checked: 'check',
  entering: 'enter', left: 'leave', tracking: 'track', required: 'require',
  stopping: 'stop', blocking: 'block', renewed: 'renew', pulled: 'pull',
  following: 'follow', texted: 'text', called: 'call', asked: 'ask',
  taped: 'tape', sweeping: 'sweep', doing: 'do', being: 'be', gave: 'give', came: 'come', took: 'take', saw: 'see', kept: 'keep'
};

const CONTEXT_WORD_DICT = {
  23: { get: 'أعرق' },
  36: { coming: 'يصل إلى', out: 'إجمالي' },
  43: { running: 'متأخر' },
  47: { drop: 'أرسل' },
  49: { pull: 'توقف جانبًا' },
  51: { running: 'ذاهب بسرعة' },
  54: { get: 'تحصل على' },
  56: { get: 'أسترد' },
  58: { out: 'خرجت للتوصيل' },
  67: { pulled: 'أوقفتك الشرطة' },
  73: { open: 'لفتح' },
  79: { drop: 'أرسل' },
  80: { shoot: 'أرسل', get: 'تتجاوز' },
  81: { through: 'يتم' },
  87: { came: 'طلع' },
  91: { wrap: 'نخلّص', pm: 'مساءً' },
  92: { top: 'الأولى', run: 'نتأخر', couple: 'دقيقتين' },
  93: { as: 'أول ما', soon: 'أول ما', knock: 'أخلّص (knock out)' },
  95: { picked: 'خد', shift: 'وردية' },
  96: { kept: 'حافظ على (kept up)', rush: 'ضغط الطلبات' },
  99: { slowed: 'عطّلني', slight: 'بسيط' },
  100: { swing: 'تعدّي (swing by)', drop: 'نوصّله' },
  101: { main: 'الرئيسي', route: 'طريق' },
  102: { stick: 'بنلتزم بـ', drop: 'بنسلّمه' },
  103: { single: 'ولا واحد (not a single)' },
  105: { buzzing: 'ترنّ (الجرس)' },
  106: { verify: 'أتأكد من', activating: 'أفعّل' },
  108: { pick: 'تختار', post: 'تنشر', listing: 'الإعلان' },
  109: { pull: 'أوصل', circling: 'ألفّ وأدور', right: 'على طول' },
  110: { made: 'وصلنا (made it)', rush: 'الزحمة', hour: 'ساعة الزحمة', right: 'بالظبط' },
  111: { pull: 'تحمّل / تطلّع', up: '(pull up = تطلّع)', right: 'على طول' },
  112: { check: 'بص على', account: 'حساب البنك', pulling: 'تسحب', out: '(pull out = تسحب)', chunk: 'مبلغ' },
  113: { texts: 'يبعت رسالة', quick: 'سريع', card: 'الكارت (البنكي)' },
  114: { swinging: 'هعدّي', by: '(swing by = أعدّي على)', late: 'متأخر' },
  115: { keep: 'خلّي', mind: '(keep in mind = خلي بالك)' },
  116: { paid: 'أقبض', over: '(transfer over = أحوّل)' },
  117: { wrap: 'تخلّص', up: '(wrap up = تخلّص)', pay: 'أدفع لك', out: '(pay out = أدفع المستحق)' },
  118: { hold: 'احتفظ', onto: '(hold onto = احتفظ بـ)', track: 'سجّل وتابع', work: 'الشغل', season: 'موسم الضرايب' },
  119: { stick: 'نلتزم', gas: 'البنزين' },
  120: { showed: 'وصلت / طلعت', up: '(show up = توصل)', store: 'المحل', gave: 'رجّع لي / ادّاني' },
  121: { picking: 'إنك تشتري', up: '(pick up = تشتري)', solid: 'نضيفة', smart: 'كويس جدًا', work: 'الشغل' },
  122: { get: 'تبدأ', off: '(get off the ground = المشروع يبدأ ويقوم)', ground: '(get off the ground)' },
  123: { through: '(read through = اقرأ كله)', fine: '(fine print = الشروط المكتوبة بخط صغير)', print: '(fine print)' },
  124: { signed: '(sign off on = يوافق رسمياً)', off: '(sign off on)', got: 'خلّصنا', sorted: '(get sorted out = نخلّص ونظبط)', out: '(sort out)' },
  125: { plan: 'عقد الخدمة', hit: '(get hit with fees = تتحسب عليك رسوم)' },
  127: { make: '(make sure = اتأكد)', still: 'لسه', apply: 'تقدّم على الشغل' },
  128: { go: '(go in = تروح المكان)', in: '(go in)' },
  129: { drop: 'حط', back: '(send back = ترجّع / تبعت تاني)', over: '(send over = تبعت لي)' },
  130: { goes: '(go through = يتوافق عليه ويمشي)', through: '(go through)' },
  131: { keeps: 'بيخلي', running: 'شغالة', out: '(out on the road = وأنت برّه على الطريق)', road: 'الطريق' },
  132: { pass: 'تعدّي', registration: 'تسجيل العربية' },
  133: { finished: 'خلّصوا' },
  134: { keep: 'خلّي', case: '(in case = تحسبًا لو)', comes: '(comes up = يحصل / يطرأ)', up: '(comes up)' },
  135: { use: 'خد / استخدم' },
  136: { watch: '(watch out for = خلي بالك من)', out: '(watch out)', like: 'زي', damage: 'تبوّظ' },
  137: { take: 'امشي ورا', signs: 'لافتات', get: '(get around = تلف حوالين)', around: 'حوالين', construction: 'أعمال بناء / إنشاءات' },
  138: { 'drop-off': 'التسليم', back: '(pushed back = أخّر)', by: 'بمقدار' },
  139: { slow: '(slow down = هدّي السرعة)', down: '(slow down)', roll: '(roll up to = توصل بالعربية عند)', up: '(roll up to)', busy: 'زحمة' },
  140: { stick: 'التزم', posted: 'المكتوب على اليافطة', neighborhoods: 'مناطق سكنية / أحياء' },
  141: { stop: 'اقف', top: '(top off = تكمّل / تزوّد)', off: '(top off)' },
  142: { right: '(right away = فورًا)', away: '(right away)' },
  143: { 'no-parking': 'ممنوع الركن', parked: 'راكنة' },
  144: { keep: 'خلّي', glove: '(glove box = درج تابلوه العربية)', box: '(glove box = الدرج)' },
  146: { head: '(head out = تتحرك / تمشي)', out: '(head out)' },
  148: { make: '(make sure = اتأكد)', on: '(has on = رابط / لابس)' },
  149: { let: 'خلّي', stop: 'محطة / نقطة وقوف' },
  150: { leave: 'سيب', front: '(in front of = قدام)' },
  231: { out: 'برّه البيت' },
  232: { roll: 'تطلّع / تدحرج' },
  233: { clear: 'فاضي / خالي' },
  236: { turn: 'لفة / منعطف' },
  237: { run: 'أخلص / أقضي' },
  238: { hop: 'روح اقف / انضم' },
  240: { heads: '(heads up = خلي بالك / تنبيه)', out: '(out of service = عطلان)' },
  241: { goes: '(goes out = تقطع)', out: '(goes out = تقطع)' },
  242: { ahead: '(go ahead = اتفضل / ابدأ)' },
  244: { shoot: 'ابعت' },
  245: { hold: 'هيحجزوا', move: '(move out = تمشي وتسيب الشقة)' },
  247: { knocked: '(knocked out = قطع عن)', block: 'المنطقة / المربع السكني' },
  248: { lock: '(lock yourself out = تقفل الباب عليك)', out: '(lock yourself out)' },
  249: { heads: '(heads up = خلي بالك / تنبيه)' },
  250: { ahead: '(plan ahead = اعمل حسابك بدري)' },
  251: { heads: '(heads up = خلي بالك / تنبيه)' },
  252: { ahead: '(go ahead = اتفضل / ابدأ)' },
  254: { ahead: '(go ahead = اتفضل / قبل ما)' },
  255: { watch: '(watch out = خد بالك)', out: '(watch out = خد بالك)', under: 'أقل من' },
  259: { drop: '(drop in = حط / أدخل)' },
  260: { ahead: '(go ahead = اتفضل / روح)' },
  262: { side: '(on the side = على جنب)' },
  265: { meet: '(meet up = نتقابل)', off: '(right off = متفرع من / جنب)' },
  266: { heads: '(heads up = خلي بالك / تنبيه)', dropped: '(dropped off = ساب / وصل)', off: '(dropped off = ساب / وصل)' },
  267: { drop: '(drop off = سيبه / سلمه)', off: '(drop off = سيبه / سلمه)' },
  268: { dry: '(dry-cleaned = يتغسل دراي كلين)', cleaned: '(dry-cleaned = يتغسل دراي كلين)' },
  269: { knocked: '(knocked out = خلص بسرعة)', out: '(knocked out = خلص بسرعة)' },
  270: { save: '(save your breath = وفر نفسك / متتعبش نفسك)', over: 'على / بخصوص' },
  272: { heads: '(heads up = خلي بالك / تنبيه)', kicks: '(kicks in = يبدأ يشتغل / يغطي)', in: '(kicks in)', meet: 'تخلص / توصل لـ' },
  273: { see: 'تروح تكشف عند' },
  274: { get: '(get hit with = تتفاجئ بـ)', hit: '(get hit with = تتفاجئ بـ)' },
  275: { go: '(go with = اختار / خد)' },
  276: { sign: '(sign up = فعّل / اشترك في)', up: '(sign up)' },
  277: { run: '(run out = يخلص من عندك)', out: '(run out = يخلص من عندك)' },
  279: { watch: '(watch out = خد بالك)', out: '(watch out = خد بالك)', side: '(side effects = أعراض جانبية)', effects: '(side effects = أعراض جانبية)' },
  280: { head: 'روح على طول', urgent: '(urgent care = مركز رعاية عاجلة)', care: '(urgent care = مركز رعاية عاجلة)' },
  281: { show: '(show up = توصل / تحضر)', up: '(show up = توصل)', fill: '(fill out = تملى)', out: '(fill out = تملى)' },
  282: { comes: '(comes in = يدخل)', in: '(comes in)' },
  283: { gets: '(gets seen = يدخل للدكتور)' },
  284: { ahead: '(go ahead = اتفضل / روح)', fills: '(fills up = يتملي)', up: '(fills up = يتملي)' },
  285: { fast: 'تصوم', heading: '(heading in = رايح)', in: '(heading in)' },
  286: { make: '(make sure = اتأكد)' },
  289: { keep: '(keep up with = حافظ على)', up: '(keep up with = حافظ على)', dry: 'ناشف / جاف' },
  290: { bounce: '(bounce back = تتعافى وترجع لنشاطك)', back: '(bounce back = تتعافى)' },
  291: { book: 'احجز', head: 'تروح' },
  292: { make: '(make sure = اتأكد)', kick: '(kick in = تبدأ تنزل عليك)', in: '(kick in)' },
  293: { fight: 'تعترض عليها (في المحكمة)', comes: '(comes up = ييجي ميعاده)', up: '(comes up)' },
  294: { hit: '(got hit with = جالك / نزلت عليك)' },
  295: { grab: 'تروح لـ / تجيب', sign: '(sign off on = يعتمد ويمضي)', off: '(sign off on)', power: '(power of attorney = توكيل رسمي)', attorney: '(power of attorney = توكيل رسمي)' },
  296: { make: '(make sure = اتأكد)', back: '(back up = يدعم / يثبت)', up: '(back up)', claim: 'طلبك / ادعاؤك' },
  297: { heads: '(heads up = خلي بالك / تنبيه)' },
  298: { sweeping: 'تنظيف / كنس' },
  299: { blocks: 'الشوارع / المربعات السكنية', signs: 'يافطات / لافتات' },
  300: { hand: '(hand it in = تقدمها / تسلمها)', in: '(hand it in)' },
  301: { solid: 'أكيد / موثوق' },
  302: { grab: 'أجر / خد', sitting: '(sitting out = مرمية بره / مكشوفة)', open: '(in the open = في المكشوف / قدام الناس)' },
  303: { set: '(set up = تعمل / تظبط)', right: '(right away = على طول / فوراً)' },
  304: { sleep: "(don't sleep on = متكسلش في / متتجاهلش)", on: "(don't sleep on)" },
  305: { drop: 'حط / ارمي (drop box = صندوق تسليم)' },
  306: { right: '(right on it = مكتوبة عليه بالظبط)' },
  307: { portal: 'بوابة إلكترونية / موقع', stuck: '(get stuck = تتعطل)' },
  308: { go: '(go ahead = اسأل / اتفضل)', ahead: '(go ahead)' },
  309: { knock: '(knock out = تخلص / تسدد)', slowly: 'واحدة واحدة / بالتدريج' },
  310: { ssn: 'رقم الضمان الاجتماعي (Social Security Number)' },
  311: { stuck: '(get stuck owing = تلاقي عليك مبلغ متراكم)' },
  312: { send: '(send out = تبعت)' },
  313: { gig: '(gig work = شغل حر / بالطلب)', file: '(file your taxes = تقدم إقرارك الضريبي)' },
  314: { super: 'مهم / شائع جداً', common: 'شائع / منتشر' },
  315: { hang: '(hang on to = خلي معاك / احتفظ بـ)', on: '(hang on to)', clean: 'واضحة ومنظمة' },
  316: { shop: 'الورشة' },
  317: { pay: '(pay off = سدد بالكامل)', off: '(pay off)', hit: '(get hit with = تلبس في / تنزل عليك)', crazy: 'عالية جداً' },
  318: { credit: '(credit limit = الحد الائتماني)', limit: '(credit limit = الحد الائتماني)' },
  319: { heads: '(heads up = خلي بالك / تنبيه)', knock: '(knock down = ينزل / يقلل)', down: '(knock down)' },
  320: { file: '(file a dispute = اعمل اعتراض رسمي)', spot: 'تشوف / تلاحظ', right: '(right away = على طول / فوراً)' },
  321: { lose: '(lose out = تخسر حقك / فلوسك)', handy: 'جاهز / في متناول إيدك', buyer: 'مشتري', chargeback: 'استرداد قسري للمبلغ عبر البطاقة' },
  322: { dinged: '(get dinged with = تتغرم / تلبس غرامة)', turn: '(turn on = فعل / شغل)', autopay: 'الدفع التلقائي' },
  323: { whole: 'كامل / كله على بعضه', off: '(pay off = تسدد كامل)', grace: '(grace period = فترة سماح دون فوائد)', skip: 'تتفادى / تتجنب', interest: 'فوايد' },
  324: { go: '(go delinquent = يتأخر عن السداد)', delinquent: 'متأخر عن السداد', borrow: 'تستلف / تاخد قرض' },
  325: { sort: '(sort out = خلّص / ظبّط)', asap: 'بأسرع وقت ممكن (ASAP)', collections: 'تحصيل الديون المتأخرة' },
  326: { just: '(just so you know = للمعلومية بس)', property: 'عقار / ملك', straight: 'مباشرة / على طول', escrow: 'حساب ضمان / وسيط مالي' },
  327: { down: '(pay down = تسدد جزء من)', equity: 'صافي الملكية / القيمة الصافية', place: 'بيتك / مكانك' },
  328: { factor: '(factor in = اعمل حساب / خد في الاعتبار)', figuring: '(figuring out = تحسب / تفهم)', depreciation: 'إهلاك / انخفاض قيمة الأصل' },
  329: { liquidity: 'سيولة نقدية', hand: '(on hand = متوفر معاك)', surprise: 'مفاجئ' },
  330: { cash: '(cash flow = تدفق الفلوس)', steady: 'ثابت / مستقر', longterm: '(long-term = على المدى الطويل)', solvency: 'ملاءة مالية / قدرة على الوفاء' }
};

const WORD_SPOKEN_ALIAS = {
  i: 'eye',
  a: 'ay',
  an: 'ann'
};

const CONTRACTIONS = {
  "it's": 'هو / هي (اختصار it is)', "i'm": 'أنا (اختصار I am)', "you're": 'أنت (اختصار you are)',
  "we're": 'نحن (اختصار we are)', "they're": 'هم (اختصار they are)', "he's": 'هو (اختصار he is)',
  "she's": 'هي (اختصار she is)', "that's": 'ذلك (اختصار that is)', "what's": 'ما (اختصار what is)',
  "how's": 'كيف (اختصار how is)', "where's": 'أين (اختصار where is)', "there's": 'يوجد (اختصار there is)',
  "here's": 'هذا هو (اختصار here is)', "let's": 'هيا (اختصار let us)',
  "i'll": 'سوف أ (اختصار I will)', "you'll": 'سوف تـ (اختصار you will)', "i've": 'لقد (اختصار I have)',
  "don't": 'لا (اختصار do not)', "doesn't": 'لا (اختصار does not)', "didn't": 'لم (اختصار did not)',
  "can't": 'لا يستطيع (اختصار cannot)', "couldn't": 'لم يستطع (اختصار could not)', "won't": 'لن (اختصار will not)',
  "wouldn't": 'لن / لم يكن (اختصار would not)', "shouldn't": 'لا ينبغي (اختصار should not)',
  "isn't": 'ليس (اختصار is not)', "aren't": 'ليسوا (اختصار are not)', "wasn't": 'لم يكن (اختصار was not)',
  "weren't": 'لم يكونوا (اختصار were not)', "you've": 'عندك (اختصار you have)', "they'll": 'سوف هم / هـ (اختصار they will)'
};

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
function loadSharedVoice() {
  for (const f of ['voice-words.json', 'voice-tap.json']) {   // words and sentences + single dialogue words
    readVoice(f).then(d => { if (d && d.clips) { sharedVoice = { ...sharedVoice, ...d.clips }; sharedOwner = d.voice || sharedOwner; } }).catch(() => { });
  }
}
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
  words.filter(t => !have.has(voiceKey(t))).forEach(t => jobs.push({ out: 't', key: voiceKey(t), text: t, voice: mine, old: sameTap ? (oldT.clips || {})[voiceKey(t)] : null }));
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
  app.innerHTML = `<div class="card"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><h2 style="margin:0">App voice</h2><button class="sec" id="eback" type="button">Back</button></div><p class="muted" style="margin:8px 0 12px">Words and sentences are spoken with your ElevenLabs voice. The key stays on this device only.</p><div id="eguide"></div><input id="ekey" class="field" type="password" placeholder="API key" autocomplete="off" value="${esc(c.key || '')}"><div class="actions"><button class="main" id="eload" type="button">Load voices</button></div><select id="evoice" class="field" style="display:none"></select><div class="actions"><button class="sec" id="etest" type="button">Test</button><button class="sec" id="eoff" type="button">Turn off</button></div><p class="muted" id="emsg" role="status">${c.voice ? 'On: ' + esc(c.name || '') : 'Off'}</p><h2 style="margin:18px 0 6px">Share my voice</h2><p class="muted" style="margin:0 0 10px">Makes the voice files (big ones are split into numbered parts): the words and sentences, the dialogues with each character’s voice, and the single dialogue words. Upload every one next to app.js so every device hears the same voices, with no key. Voice by ElevenLabs (elevenlabs.io).</p><div class="actions"><button class="main" id="emake" type="button">Make voice file</button></div><div class="actions" id="esaves" style="flex-wrap:wrap"></div><p class="muted" id="emsg2" role="status"></p></div>`;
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

function settingsHtml() {
  const voices = voiceChoices(), voiceNow = (voices.find(x => x[1] === voiceCfg.name) || voices[0])[0];
  const dd = (id, vals, cur) => {
    const opts = vals.map(v => `<button type="button" role="option" aria-selected="${String(v) === String(cur)}" class="c-dd-opt${String(v) === String(cur) ? ' selected' : ''}" data-val="${esc(String(v))}">${esc(String(v))}</button>`).join('');
    return `<div class="c-dd" id="${id}" data-value="${esc(String(cur))}"><button type="button" class="c-dd-btn" aria-haspopup="listbox" aria-expanded="false"><span class="c-dd-val">${esc(String(cur))}</span><span class="c-dd-arr">▾</span></button><div class="c-dd-menu" role="listbox">${opts}</div></div>`;
  };
  return `<div class="setgrid"><div class="setitem"><span>Sentences</span>${dd('cnt', OPTS.count, cfg.count)}</div><div class="setitem"><span>Words removed</span>${dd('wds', OPTS.words, cfg.words)}</div><div class="setitem"><span>Level</span>${dd('lvl', OPTS.level, cfg.level)}</div><div class="setitem"><span>Mode</span>${dd('mde', OPTS.mode, cfg.mode)}</div><div class="setitem"><span>Touch</span>${dd('tch', ['Normal', 'Firm'], prog.touch === 'firm' ? 'Firm' : 'Normal')}</div><div class="setitem"><span>Dark color</span>${dd('dkc', Object.keys(DARK_COLORS), prog.dark || 'Violet')}</div>${elevenOn() ? '' : `<div class="setitem"><span>Voice</span>${dd('vce', voices.map(x => x[0]), voiceNow)}</div>`}</div><div class="actions"><button class="sec ico" id="elv" type="button">App voice (ElevenLabs)</button></div>`;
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

const GUIDE_MORE = [["Dialogue: how to study one scene", "الحوار: إزاي تذاكر مشهد", "1. Press Play scene and just listen. 2. Tap each line, read the Arabic and check new words. 3. Listen again, then try Fill blanks. 4. Try Write. 5. Turn on Be Sam and answer aloud.", "1. دوس Play scene واسمع بس. 2. دوس على كل جملة واقرا الترجمة وشوف الكلمات الجديدة. 3. اسمع تاني وحل Fill blanks. 4. جرب Write. 5. شغل Be Sam ورد بصوتك."], ["Dialogue: voices and credits", "الحوار: الأصوات والرصيد", "With your ElevenLabs key the app tries to give each character a different voice. If the list does not load, paste a Voice ID on the card. Without a key, phone voices are used. New clips use credits, so start with one scene.", "مع مفتاح ElevenLabs التطبيق بيحاول يدي كل شخصية صوت مختلف. لو القايمة ما اتحملتش الصق Voice ID في الكارت. من غير مفتاح بيستخدم أصوات الموبايل. المقاطع الجديدة بتستهلك رصيد، فابدأ بمشهد واحد."], ["Dialogue: what is not saved", "الحوار: إيه اللي ما بيتحفظش", "Your voice is never recorded. Stars and typed text are cleared when the app reloads. Chosen voices and speed are saved on this device.", "صوتك ما بيتسجلش. النجوم واللي كتبته بيتمسحوا لما التطبيق يتحمل من جديد. الأصوات المختارة والسرعة بيتحفظوا على الجهاز."], ["Start in 3 steps", "ابدأ في 3 خطوات", "Open Settings, choose Mode and Level, then tap a PDF.", "افتح Settings، اختار الوضع والمستوى، وبعدين دوس على ملف."], ["A library that keeps growing", "مكتبة بتكبر على طول", "New PDFs can be added at any time. Each gets the next number (01, 02, 03 and onwards) and sentence numbers continue. Review, Search, Words and Due today include them automatically.", "تقدر تضيف ملفات جديدة في أي وقت. كل ملف بياخد الرقم اللي بعده (01 و02 و03 وهكذا)، وترقيم الجمل بيكمل، و Review والبحث و Words و Due today بيشملوه لوحدهم."], ["Levels", "المستويات", "Beginner removes short everyday words. Intermediate removes medium words. Advanced removes long, less common words. Choose 2, 3 or 4 blanks. Each round picks again.", "Beginner بيشيل كلمات قصيرة وسهلة. Intermediate كلمات متوسطة. Advanced كلمات طويلة وأقل شيوعًا. اختار 2 أو 3 أو 4 فراغات، وكل جولة بيختار من جديد."], ["Fill blanks", "املأ الفراغات", "Type the missing words and tap Check. Enter jumps to the next blank. Hint shows the first letter. Translate shows the Arabic. Capitals and punctuation are not mistakes.", "اكتب الكلمات الناقصة ودوس Check. زرار Enter بينقلك للفراغ اللي بعده. Hint بيوريك أول حرف، و Translate الترجمة. الحروف الكبيرة والترقيم مش غلط."], ["Dictation", "الإملاء", "Listen as many times as you like, then type the whole sentence. Missing and extra words are listed.", "اسمع أي عدد مرات واكتب الجملة كلها، وهتظهر لك الكلمات الناقصة والزيادة."], ["Mistakes and review", "الأخطاء والمراجعة", "Retry mistakes tests your wrong words plus new ones. A sentence you got wrong comes back in Due today after 1 day, then 3, 7, 14 and 30 days.", "Retry mistakes بيختبرك في الغلط ومعاه كلمات جديدة. الجملة اللي غلطت فيها بترجع في Due today بعد يوم، ثم 3 و7 و14 و30 يوم."], ["Voice and Fix voice", "الصوت وتصليحه", "With App voice on, a Fix voice button appears after a clip plays. Tap it if a word sounded wrong: a new, higher quality clip replaces it on this device. It uses ElevenLabs credits.", "لما App voice يكون شغال، بيظهر زرار Fix voice بعد تشغيل الصوت. لو كلمة طلعت غلط دوس عليه، وهيتعمل صوت جديد بجودة أعلى مكانه على الجهاز ده. ده بيستهلك من رصيد ElevenLabs."], ["Updates and Refresh", "التحديث", "The card at the top of the home screen shows the date and time of the last upload. The app checks when you come back to it. Refresh loads the newest version now. GitHub can take a few minutes to publish.", "فوق في الصفحة الرئيسية كارت فيه تاريخ ووقت آخر رفع. التطبيق بيتأكد لما ترجع له، و Refresh بيجيب أحدث نسخة فورًا. GitHub ممكن ياخد كام دقيقة عشان ينشر."], ["Phone and computer", "الموبايل والكمبيوتر", "iPhone: open in Safari, Share, Add to Home Screen. Computer: use the install icon in Chrome or Edge. After the first visit the app opens offline, and clips you already heard play offline too.", "على الآيفون: افتحه في Safari ثم Share ثم Add to Home Screen. على الكمبيوتر: دوس علامة التثبيت في Chrome أو Edge. بعد أول فتح التطبيق بيشتغل من غير نت، والمقاطع اللي سمعتها قبل كده بتشتغل كمان."]];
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
    [190, "📤", "Share my voice", "Inside App voice: make the voice files, save every one (big ones come in numbered parts) and upload them one at a time, so everyone hears the words, sentences and dialogues in the same voices. Voice by ElevenLabs (elevenlabs.io).", "من جوه App voice: اعمل ملفات الصوت، واحفظهم كلهم (الكبير بيتقسم لأجزاء مرقمة) وارفعهم واحد واحد، والكل هيسمع الكلمات والجمل والديالوج بنفس الأصوات. الصوت من ElevenLabs (elevenlabs.io)."],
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
const APP_FILES = ['./', 'index.html', 'style.css', 'app.js', 'dialogs.js', 'my-sentences.js'];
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
const settingsSummary = () => `${cfg.count} sentences · ${cfg.words} words removed · ${cfg.level} · ${cfg.mode}`;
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
      sentences = withMeta(E);
      baseLabel = E.name;
      rounds = [];
      startQuiz(sentences.map(s => ({ s, forced: [], dictOnly: cfg.mode === 'Dictation' })), baseLabel);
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
  app.innerHTML = `${resumeHtml}<div class="stats"><span class="chip">🔥 Rounds <b>${prog.rounds}</b></span><span class="chip">🎯 Accuracy <b>${acc}%</b></span></div><div class="tiles"><button class="tile" id="review" type="button"><b>${emoLabel(EMOJI_ICONS.review, 'Review')}</b><span>Mix several PDFs</span></button><button class="tile alt" id="due" type="button"><b>${emoLabel(EMOJI_ICONS.due, 'Due today')}</b><span>${n} sentence${n === 1 ? '' : 's'} to review</span></button></div><div class="card"><div class="sechead"><button class="sec ico" id="arr" type="button" aria-label="Show or hide the list" aria-expanded="${listOpen}">${listOpen ? '▾' : '▸'}</button><h2>Your PDFs</h2><button class="sec ico" id="stg" type="button">${emoLabel(EMOJI_ICONS.search, 'Search')}</button></div><div id="sbox" style="display:${searchOpen ? 'block' : 'none'}"><input id="sq" class="field" type="search" placeholder="Search by file name…" value="${esc(searchQ)}" autocomplete="off"></div><div id="flist" style="display:${listOpen ? 'block' : 'none'}">${fileListHtml()}</div></div><div class="card"><div class="sechead" id="shead" style="cursor:pointer"><button class="sec ico" id="sarr" type="button" aria-label="Show or hide settings" aria-expanded="${settingsOpen}">${settingsOpen ? '▾' : '▸'}</button><h2>Settings</h2></div><div id="ssum" class="muted" style="margin-top:6px;display:${settingsOpen ? 'none' : 'block'}">${esc(settingsSummary())}</div><div id="sbody" style="display:${settingsOpen ? 'block' : 'none'}">${settingsHtml()}</div></div>`;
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
  document.getElementById('due').onclick = () => {
    const d = dueList();
    if (!d.length) return;
    sentences = d;
    baseLabel = 'Due';
    rounds = [];
    startQuiz(sentences.map(s => ({ s, forced: [], dictOnly: cfg.mode === 'Dictation' })), baseLabel);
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
  app.innerHTML = `<div class="card"><h2>Review — choose the PDFs to mix</h2><input id="rq" class="field" type="search" placeholder="Search by file name…" autocomplete="off"><div class="review-toolbar"><button class="sec ico" id="rall" type="button">Select all</button><button class="sec ico" id="rnone" type="button">Clear</button></div><div id="rlist"></div><p class="note" id="rcount"></p></div><div class="card"><h2>Settings</h2>${settingsHtml()}</div><div class="actions"><button class="main" id="rgo" type="button">Start review</button><button class="sec" id="rback" type="button">Back</button></div>`;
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
setTimeout(loadSharedVoice, 1500);   // let the screen appear and respond first
checkUpdate();
