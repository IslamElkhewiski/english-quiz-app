/* Dialogues (files 01–10), one per level. Each turn: [speaker, [english, arabic], …] */
/* Each turn: [speaker, [english, arabic], scene title on the first turn of a scene] */
const DIALOGS = {"Beginner":{"title":"A day with Maya & Sam","turns":[["Maya",["Sam, wake up! Your alarm clock is ringing.","سام اصحى! المنبه بيرن."],"Waking up"],["Sam",["Oh no, just five more minutes in bed, please.","لأ بقى، خمس دقايق كمان في السرير بس."]],["Maya",["The sun is coming in through the window. Get up!","الشمس داخلة من الشباك. قوم!"]],["Maya",["Did you sleep well last night?","نمت كويس امبارح؟"]],["Sam",["Not really, I watched one more episode.","مش أوي، اتفرجت على حلقة كمان."]],["Maya",["One more? You always say that.","حلقة كمان؟ دايمًا بتقول كده."]],["Sam",["I know. Tonight I will sleep early.","عارف. الليلة هنام بدري."]],["Maya",["Good. Now open the window, please.","كويس. افتح الشباك دلوقتي لو سمحت."]],["Sam",["Okay, I am up. Is that warm coffee?","ماشي قمت. دي قهوة دافية؟"],"Breakfast"],["Maya",["Yes, and there is toast in the kitchen for you.","أيوه، وفيه توست ليك في المطبخ."]],["Sam",["You are the best. I will make the bed first.","إنتي أحسن واحدة. هرتب السرير الأول."]],["Maya",["Do you want tea or coffee with it?","عايز معاه شاي ولا قهوة؟"]],["Sam",["Coffee, please. I need it today.","قهوة لو سمحتي. محتاجها النهارده."]],["Maya",["We are out of milk and rice.","اللبن والرز خلصوا."]],["Sam",["We can buy them on the way.","ممكن نشتريهم في السكة."]],["Maya",["Great, I will write a small list.","تمام، هكتب قايمة صغيرة."]],["Maya",["Take a quick shower, we have to go soon.","خد دش سريع، لازم نمشي قريب."],"Getting ready"],["Sam",["I am still sleepy, the water will wake me up.","لسه نعسان، المية هتفوقني."]],["Maya",["Good, and I will wash the dishes now.","كويس، وأنا هغسل المواعين دلوقتي."]],["Sam",["Where is my blue shirt?","فين قميصي الأزرق؟"]],["Maya",["It is on the chair in the living room.","على الكرسي في الصالة."]],["Sam",["Thanks. Do I look okay now?","شكرًا. شكلي كويس كده؟"]],["Maya",["Yes, you look clean and fresh.","أيوه، شكلك نضيف وفايق."]],["Sam",["Then I am ready. Let us go.","يبقى أنا جاهز. يلا بينا."]],["Waiter",["Hello, welcome! What can I get you today?","أهلًا، نورتوا! تحبوا تاخدوا إيه النهارده؟"],"At the café"],["Sam",["Two coffees, please. How much is this cake?","اتنين قهوة لو سمحت. الكيكة دي بكام؟"]],["Waiter",["It is three dollars. Cash or card?","بتلاتة دولار. كاش ولا كارت؟"]],["Maya",["Can we have a small table, please?","ممكن ترابيزة صغيرة لو سمحت؟"]],["Waiter",["Sure, this one is free. Do you want milk?","أكيد، دي فاضية. تحبوا لبن؟"]],["Maya",["Yes, but no sugar for me, thank you.","أيوه، بس من غير سكر ليا، شكرًا."]],["Sam",["Sorry, can I change my cake to toast?","معلش، ممكن أغير الكيكة لتوست؟"]],["Waiter",["No problem, it will be ready soon.","مفيش مشكلة، هيجهز على طول."]],["Receptionist",["Good morning. Do you have an appointment?","صباح الخير. معاك ميعاد؟"],"At the clinic"],["Sam",["Yes, at ten. My name is Sam.","أيوه، الساعة عشرة. اسمي سام."]],["Receptionist",["Thank you. Please show me your ID and phone number.","شكرًا. وريني إثبات الشخصية ورقم تليفونك لو سمحت."]],["Receptionist",["I am sorry, the doctor is running late.","أنا آسفة، الدكتور متأخر."]],["Sam",["How long do I need to wait?","محتاج أستنى قد إيه؟"]],["Receptionist",["About twenty minutes. Please sit here.","حوالي عشرين دقيقة. اتفضل اقعد هنا."]],["Sam",["Okay. Can I fill in this form now?","ماشي. ممكن أملا الورقة دي دلوقتي؟"]],["Receptionist",["Yes, write your address and sign at the bottom.","أيوه، اكتب عنوانك ووقع تحت."]],["Maya",["Sam, check the expiration date on this milk.","سام، شوف تاريخ انتهاء اللبن ده."],"Shopping"],["Cashier",["That one has a discount today. Here is your receipt.","ده عليه خصم النهارده. اتفضل الإيصال."]],["Sam",["Thanks. Is there a gas station near here?","شكرًا. فيه بنزينة قريبة من هنا؟"]],["Maya",["I also need a new bag. Do you like this one?","محتاجة كمان شنطة جديدة. عاجباك دي؟"]],["Sam",["It is nice. Excuse me, how much is it?","حلوة. لو سمحتي، دي بكام؟"]],["Cashier",["It is ten dollars, and the small one is six.","بعشرة دولار، والصغيرة بستة."]],["Maya",["I will take the small one, please.","هاخد الصغيرة لو سمحتي."]],["Cashier",["Keep the receipt if you want a refund.","احتفظي بالإيصال لو حبيتي ترجعيها."]],["Guard",["Excuse me, you cannot park in this spot.","لو سمحت، ما ينفعش تركن في المكان ده."],"At the gate"],["Sam",["Sorry, there is so much traffic. Where can I park?","آسف، الزحمة كتير أوي. أركن فين؟"]],["Guard",["Show me your driver's license, then turn left.","وريني رخصتك، وبعدين لف شمال."]],["Guard",["Is this your car next to the door?","دي عربيتك اللي جنب الباب؟"]],["Sam",["Yes, it is mine. Is there a problem?","أيوه بتاعتي. فيه مشكلة؟"]],["Guard",["A delivery truck needs this space soon.","عربية التوصيل محتاجة المكان ده قريب."]],["Sam",["No problem, I will move it right away.","مفيش مشكلة، هنقلها حالًا."]],["Guard",["Thank you. The free parking is behind the building.","شكرًا. الركن المجاني ورا المبنى."]],["Receptionist",["Hi Sam, we need to reschedule your next visit.","أهلًا يا سام، محتاجين نغير ميعاد الزيارة الجاية."],"A phone call"],["Sam",["No problem. Is tomorrow morning available?","مفيش مشكلة. بكرة الصبح فاضي؟"]],["Receptionist",["Yes, I will send you an update today.","أيوه، هبعت لك تحديث النهارده."]],["Sam",["Oh, I also missed my visit yesterday.","صحيح، أنا كمان فوتّ زيارتي امبارح."]],["Receptionist",["That is okay. Please call us next time.","ولا يهمك. بس كلمنا المرة الجاية."]],["Sam",["I am sorry, my phone was at home.","أنا آسف، تليفوني كان في البيت."]],["Receptionist",["I can give you nine in the morning.","أقدر أديك الساعة تسعة الصبح."]],["Sam",["Nine is good. I will not forget.","تسعة كويس. مش هنسى."]],["Maya",["Sam, look, this bill is urgent.","سام بص، الفاتورة دي مستعجلة."],"A bill"],["Sam",["What is the total amount and the due date?","المبلغ كله كام وآخر ميعاد إمتى؟"]],["Maya",["Eighty dollars, and you must pay it today.","تمانين دولار، ولازم تدفعها النهارده."]],["Sam",["Can I pay it on my phone?","ينفع أدفعها من التليفون؟"]],["Maya",["Yes, but check the address and the name first.","أيوه، بس راجع العنوان والاسم الأول."]],["Sam",["It says the payment did not work.","بيقول الدفع ما نجحش."]],["Maya",["Try your other card, and save the receipt.","جرب الكارت التاني، واحفظ الإيصال."]],["Sam",["It worked. I feel much better now.","اشتغل. ارتحت دلوقتي."]],["Manager",["Sam, your shift starts now. Are you ready?","سام، ورديتك بتبدأ دلوقتي. جاهز؟"],"At work"],["Sam",["Yes. What is my first task today?","أيوه. إيه أول مهمة ليا النهارده؟"]],["Manager",["Finish this report before the deadline, please.","خلص التقرير ده قبل آخر ميعاد لو سمحت."]],["Sam",["I need help with this task, please.","محتاج مساعدة في المهمة دي لو سمحت."]],["Manager",["Of course. Open the file and read the instructions.","طبعًا. افتح الملف واقرا التعليمات."]],["Sam",["Can I take a break at five?","ممكن آخد راحة الساعة خمسة؟"]],["Manager",["Yes, but update me before you go.","أيوه، بس بلغني بالجديد قبل ما تمشي."]],["Sam",["Sure. Goodbye Maya, see you tonight!","أكيد. سلام يا مايا، أشوفك بالليل!"]]]},"Intermediate":{"title":"A day with Maya & Sam","turns":[["Maya",["Sam, your alarm has been ringing for ten minutes.","سام، المنبه بقاله عشر دقايق بيرن."],"Waking up"],["Sam",["I know, I was lying here staring at the ceiling.","عارف، كنت نايم ببص في السقف."]],["Maya",["Well, stop staring, stretch a little and get up.","طب كفاية بص، اتمطع شوية وقوم."]],["Maya",["What kept you up so late last night?","إيه اللي سهرك كده امبارح؟"]],["Sam",["I started an episode and ended up watching three.","بدأت حلقة ولقيت نفسي اتفرجت على تلاتة."]],["Maya",["No wonder you cannot open your eyes.","مش غريبة إنك مش قادر تفتح عينك."]],["Sam",["Give me two minutes and I will be a new person.","اديني دقيقتين وهبقى بني آدم تاني."]],["Maya",["I will believe that when I see you standing.","هصدق لما أشوفك واقف."]],["Sam",["Something smells good. Are you making soup already?","فيه ريحة حلوة. بتعملي شوربة من دلوقتي؟"],"Breakfast"],["Maya",["It is for our lunch, but your toast is ready.","دي للغدا، بس التوست بتاعك جاهز."]],["Sam",["Perfect, we can catch up while we eat.","تمام أوي، ندردش وإحنا بناكل."]],["Maya",["Could you set the table while I finish this?","ممكن تجهز السفرة على ما أخلص ده؟"]],["Sam",["Sure, but I think we have run out of coffee.","أكيد، بس أظن القهوة خلصت."]],["Maya",["There is a new pack behind the tea.","فيه باكو جديد ورا الشاي."]],["Sam",["Found it. What else do we need to buy?","لقيته. محتاجين نشتري إيه تاني؟"]],["Maya",["Milk, rice, some vegetables and a bottle of shampoo.","لبن ورز وشوية خضار وإزازة شامبو."]],["Maya",["Are you having a bath or a shower?","هتاخد بانيو ولا دش؟"],"Getting ready"],["Sam",["Just a quick shower, I will skip the bubbles today.","دش سريع بس، بلاش رغاوي النهارده."]],["Maya",["Good, because there is still cleaning and tidying to do.","كويس، عشان لسه فيه تنضيف وترتيب."]],["Sam",["Have you seen my shirt anywhere?","ما شفتيش قميصي في أي حتة؟"]],["Maya",["You left it on the bathroom floor again.","سيبته على أرض الحمام تاني."]],["Sam",["Sorry, I will wear the other one instead.","آسف، هلبس التاني بداله."]],["Maya",["Fine, but hurry, the café gets crowded after nine.","ماشي، بس بسرعة، الكافيه بيزحم بعد تسعة."]],["Sam",["Give me a moment to brush my teeth.","ثانية أغسل سناني."]],["Waiter",["Hi there, are you ready to order?","أهلًا بيكم، جاهزين تطلبوا؟"],"At the café"],["Maya",["Almost. Excuse me, where is the restroom?","تقريبًا. لو سمحت، الحمام فين؟"]],["Waiter",["It is down the hall, and I will bring the menu.","في آخر الطرقة، وأنا هجيب المنيو."]],["Maya",["Could we have two coffees and some toast?","ممكن اتنين قهوة وشوية توست؟"]],["Waiter",["Certainly. Would you like soup as well?","أكيد. تحبوا شوربة كمان؟"]],["Sam",["Not today, thanks, we are in a bit of a rush.","مش النهارده شكرًا، مستعجلين شوية."]],["Maya",["Excuse me, I think this order is not ours.","لو سمحت، أظن الطلب ده مش بتاعنا."]],["Waiter",["My apologies, I will bring the right one immediately.","بعتذر، هجيب الصح حالًا."]],["Receptionist",["Good morning, how can I help you?","صباح النور، أقدر أساعدك إزاي؟"],"At the clinic"],["Sam",["I have an appointment, here is my confirmation.","عندي ميعاد، وده التأكيد."]],["Receptionist",["I see it on the schedule. What is your address?","شايفاه في الجدول. عنوانك إيه؟"]],["Receptionist",["The doctor is running about half an hour behind.","الدكتور متأخر حوالي نص ساعة."]],["Sam",["I see. I have to be somewhere at noon.","فاهم. لازم أكون في مكان تاني الساعة اتناشر."]],["Receptionist",["You can wait, or I can move you to another day.","ممكن تستنى، أو أنقلك ليوم تاني."]],["Sam",["I will wait, but please call me if it gets later.","هستنى، بس كلميني لو اتأخر أكتر."]],["Receptionist",["Of course, I have your phone number right here.","طبعًا، رقمك معايا أهو."]],["Sam",["Excuse me, which aisle is the rice in?","لو سمحتي، الرز في أنهي ممر؟"],"Shopping"],["Cashier",["Aisle four. Would you like it for home delivery?","ممر أربعة. تحب نوصلهولك البيت؟"]],["Sam",["No thanks, but I need a refund for this.","لأ شكرًا، بس محتاج أسترد تمن ده."]],["Maya",["Excuse me, I bought this bag here last week.","لو سمحتي، اشتريت الشنطة دي من هنا الأسبوع اللي فات."]],["Cashier",["Is something wrong with it?","فيها حاجة؟"]],["Maya",["The zip is broken. Can I exchange it?","السوستة مكسورة. ممكن أبدلها؟"]],["Cashier",["Sure, as long as you still have the receipt.","أكيد، طالما الإيصال لسه معاكي."]],["Sam",["Here it is. I told you to keep it.","أهو. مش قلت لك نحتفظ بيه."]],["Guard",["Good afternoon, are you visiting someone in this neighborhood?","مساء الخير، جاي تزور حد في الحي ده؟"],"At the gate"],["Sam",["Yes, but I am not sure about the directions.","أيوه، بس مش متأكد من الاتجاهات."]],["Guard",["Follow the signs, and watch out for the maintenance truck.","امشي ورا اليفط، وخد بالك من عربية الصيانة."]],["Guard",["Sorry, visitors cannot leave their cars here.","معلش، الزوار ما ينفعش يسيبوا عربياتهم هنا."]],["Sam",["We will only be five minutes, I promise.","خمس دقايق بس، أوعدك."]],["Guard",["Even so, you could get a fine.","حتى لو، ممكن تاخد مخالفة."]],["Maya",["Where is the nearest parking spot, then?","طب فين أقرب ركنة؟"]],["Guard",["Turn right at the corner, next to the pharmacy.","لف يمين على الناصية، جنب الصيدلية."]],["Receptionist",["I am calling about your availability next week.","بكلمك بخصوص مواعيدك الفاضية الأسبوع الجاي."],"A phone call"],["Sam",["Friday works for me. What is your cancellation policy?","الجمعة مناسب ليا. إيه سياسة الإلغاء عندكم؟"]],["Receptionist",["Just give us one day of notice, please.","بس بلغونا قبلها بيوم لو سمحت."]],["Sam",["While you are there, I think I missed last Monday's visit.","بالمرة، أظن فوتّ زيارة الاتنين اللي فات."]],["Receptionist",["Yes, and we tried to call you twice.","أيوه، وحاولنا نكلمك مرتين."]],["Sam",["I am really sorry. Will I be charged for it?","أنا آسف جدًا. هيتحسب عليا فلوس؟"]],["Receptionist",["Not this time, but please let us know in advance.","المرة دي لأ، بس بلغنا قبلها."]],["Sam",["Understood. I will set a reminder right now.","مفهوم. هظبط تذكير حالًا."]],["Maya",["Did you see the reminder about the payment?","شفت التذكير بتاع الدفع؟"],"A bill"],["Sam",["Not yet. Is it the insurance fee again?","لسه. دي رسوم التأمين تاني؟"]],["Maya",["Yes, so keep the receipt of payment this time.","أيوه، فاحتفظ بإيصال الدفع المرة دي."]],["Sam",["I am trying to pay online, but the card is refused.","بحاول أدفع أونلاين بس الكارت بيترفض."]],["Maya",["Check the expiration date on it.","شوف تاريخ انتهاءه."]],["Sam",["You are right, it ran out last month.","عندك حق، خلص الشهر اللي فات."]],["Maya",["Use mine, and pay me back on Friday.","استخدم بتاعي، وادفع لي الجمعة."]],["Sam",["Done. I owe you a coffee as well.","تم. ليكي عندي قهوة كمان."]],["Manager",["Sam, your performance has been great this month.","سام، أداءك كان ممتاز الشهر ده."],"At work"],["Sam",["Thank you, I have been working on my efficiency.","شكرًا، بشتغل على إني أبقى أسرع وأحسن."]],["Manager",["Keep it up. Can you confirm your shift for Sunday?","استمر كده. ممكن تأكد ورديتك يوم الحد؟"]],["Manager",["One of our customers says his package never arrived.","واحد من العملا بيقول طرده ما وصلش."]],["Sam",["Let me check the tracking number.","خليني أشوف رقم التتبع."]],["Manager",["The system shows it was signed for yesterday.","السيستم بيقول اتوقع عليه امبارح."]],["Sam",["Then I will call him and explain it politely.","يبقى هكلمه وأشرح له بذوق."]],["Manager",["Good. Write down what he says for our records.","كويس. اكتب اللي يقوله للسجلات."]]]},"Advanced":{"title":"A day with Maya & Sam","turns":[["Maya",["You have slept through that alarm twice already.","فوتّ المنبه ده مرتين خلاص."],"Waking up"],["Sam",["Honestly, I did not hear a thing under this blanket.","بصراحة ما سمعتش حاجة تحت البطانية دي."]],["Maya",["Then you had better get up right away, sleepyhead.","يبقى الأحسن تقوم حالًا يا كسلان."]],["Maya",["Do not tell me you stayed up binge-watching again.","ما تقوليش إنك سهرت تتفرج على حلقات ورا بعض تاني."]],["Sam",["Guilty. Every episode ended on a cliffhanger.","أعترف. كل حلقة كانت بتقف عند حتة مشوقة."]],["Maya",["And now you are paying the price for it.","وأديك بتدفع التمن."]],["Sam",["Spare me the lecture until I have had coffee.","أجلي المحاضرة لحد ما أشرب قهوة."]],["Maya",["Fine, but this conversation is not over.","ماشي، بس الكلام ده ما خلصش."]],["Sam",["Please tell me that wonderful smell is breakfast.","قوليلي إن الريحة الجميلة دي فطار."],"Breakfast"],["Maya",["It is, although you hardly deserve it after that performance.","أيوه، مع إنك ما تستاهلوش بعد العرض ده."]],["Sam",["Fair enough, I will do the dishes to make it up to you.","عندك حق، هغسل المواعين أعوضك."]],["Maya",["While you were snoring, I made a list of errands.","وإنت بتشخر، أنا عملت قايمة مشاوير."]],["Sam",["That sounds suspiciously like my whole day off.","شكلها كده يوم إجازتي كله."]],["Maya",["It is only the groceries, the bank and one return.","دي البقالة والبنك وحاجة هنرجعها بس."]],["Sam",["Only? You make it sound effortless.","بس؟ بتقوليها كأنها ولا حاجة."]],["Maya",["It will be, if we leave within the hour.","هتبقى كده لو نزلنا خلال ساعة."]],["Maya",["Are you honestly going to soak in the tub now?","إنت بجد هتقعد في البانيو دلوقتي؟"],"Getting ready"],["Sam",["Tempting, but a five-minute shower will have to do.","مغرية، بس دش خمس دقايق هيكفي."]],["Maya",["Great, then you can make your bed before we leave.","عظيم، يبقى ترتب سريرك قبل ما نمشي."]],["Sam",["Have you got any idea where my keys went?","ما عندكيش فكرة مفاتيحي راحت فين؟"]],["Maya",["Check the pocket of the trousers you wore yesterday.","بص في جيب البنطلون اللي لبسته امبارح."]],["Sam",["They were in there all along. How did you know?","كانوا هناك من الأول. عرفتي منين؟"]],["Maya",["Because that is where they always end up.","لأن ده آخرهم كل مرة."]],["Sam",["Point taken, I will put a hook by the door.","وصلت، هعلق لهم شماعة جنب الباب."]],["Waiter",["Welcome back. Shall I get you the usual?","أهلًا بيكم تاني. أجيب المعتاد؟"],"At the café"],["Maya",["Yes please, and could we have a table by the window?","أيوه لو سمحت، وممكن ترابيزة جنب الشباك؟"]],["Waiter",["Of course, though we close early today, just so you know.","طبعًا، بس للعلم هنقفل بدري النهارده."]],["Waiter",["I am afraid the toast you ordered has just sold out.","للأسف التوست اللي طلبتوه لسه خالص."]],["Maya",["That is a shame. What would you recommend instead?","يا خسارة. ترشح إيه بداله؟"]],["Waiter",["The soup is excellent, and it comes with fresh bread.","الشوربة ممتازة، ومعاها عيش طازة."]],["Sam",["Sold, as long as it does not take too long.","موافقين، طالما مش هتاخد وقت."]],["Waiter",["Ten minutes at most, and the coffee is on the house.","عشر دقايق بالكتير، والقهوة على حساب المحل."]],["Receptionist",["I am afraid your name is not on today's schedule.","للأسف اسمك مش في جدول النهارده."],"At the clinic"],["Sam",["That is strange, because I received a confirmation yesterday.","غريبة، لأني استلمت تأكيد امبارح."]],["Receptionist",["My mistake, there it is. Could I see some identification?","غلطتي، أهو. ممكن أشوف إثبات شخصية؟"]],["Sam",["I hate to ask, but how much longer will it be?","مش حابب أسأل، بس لسه كتير؟"]],["Receptionist",["I wish I could say, but an emergency came in.","ياريت أقدر أقول، بس جت حالة طارئة."]],["Sam",["In that case, could I come back later this week?","في الحالة دي، ممكن أرجع آخر الأسبوع؟"]],["Receptionist",["Certainly, and I will waive the booking fee.","أكيد، ومش هنحسب رسوم الحجز."]],["Sam",["That is very considerate, thank you.","ده ذوق منك، شكرًا."]],["Cashier",["Your total is higher because that discount has expired.","الحساب أعلى لأن الخصم ده انتهى."],"Shopping"],["Sam",["The sign in the aisle says it is valid until Friday.","اليافطة في الممر بتقول ساري لحد الجمعة."]],["Cashier",["You are absolutely right, I will refund the difference.","عندك حق تمامًا، هرجع لك الفرق."]],["Maya",["I would like to return this, as it stopped working after two days.","عايزة أرجع ده، بطل يشتغل بعد يومين."]],["Cashier",["Unfortunately, we cannot refund items without the original packaging.","للأسف ما بنرجعش فلوس حاجة من غير علبتها الأصلية."]],["Maya",["The receipt says I have thirty days, no exceptions mentioned.","الإيصال بيقول معايا تلاتين يوم، ومش مكتوب استثناءات."]],["Cashier",["Let me speak to my supervisor for a moment.","خليني أكلم المشرف لحظة."]],["Cashier",["Good news, she has approved a full refund.","خبر حلو، وافقت على استرداد المبلغ كله."]],["Guard",["Hold on, I need your signature before you go in.","استنى، محتاج توقيعك قبل ما تدخل."],"At the gate"],["Sam",["Sure. Has a delivery arrived for apartment nine?","أكيد. فيه طرد وصل لشقة تسعة؟"]],["Guard",["It is on the way, but there is a delay because of traffic.","في السكة، بس فيه تأخير بسبب الزحمة."]],["Guard",["Your car is blocking the entrance for emergency vehicles.","عربيتك سادة مدخل عربيات الطوارئ."]],["Sam",["I had no idea, there is no sign anywhere.","ما كنتش أعرف، مفيش أي يافطة."]],["Guard",["It fell down during the maintenance work last night.","وقعت امبارح بالليل أثناء شغل الصيانة."]],["Sam",["So you will not report me this time?","يعني مش هتبلغ عني المرة دي؟"]],["Guard",["Not if you move it before my supervisor sees it.","لأ لو حركتها قبل ما رئيسي يشوفها."]],["Receptionist",["I am sorry, but the doctor has an emergency this afternoon.","أنا آسفة، بس الدكتور عنده طارئ بعد الضهر."],"A phone call"],["Sam",["I understand. Is there any option to reschedule for tomorrow?","متفهم. فيه أي فرصة نأجل لبكرة؟"]],["Receptionist",["Let me check, and I will update you within an hour.","هشوف، وهبلغك خلال ساعة."]],["Sam",["Come to think of it, I completely missed my check-up on Monday.","على فكرة، أنا فوتّ كشف الاتنين خالص."]],["Receptionist",["I noticed, and I am afraid there is usually a charge.","لاحظت، وللأسف العادة إن فيه غرامة."]],["Sam",["I was stuck at work and my battery died.","كنت محبوس في الشغل وبطاريتي فصلت."]],["Receptionist",["Since it is your first time, I will let it go.","بما إنها أول مرة، هعديها."]],["Sam",["I appreciate it, it will not happen again.","مقدر ده، مش هتتكرر."]],["Maya",["This notice says the fee doubles after the due date.","الإشعار ده بيقول الرسوم بتتضاعف بعد آخر ميعاد."],"A bill"],["Sam",["I completely forgot. Do we still have the original document?","نسيت خالص. لسه معانا المستند الأصلي؟"]],["Maya",["It is right here, so make it your priority.","أهو هنا، فخليها أول أولوياتك."]],["Sam",["The website keeps rejecting my payment.","الموقع كل شوية يرفض الدفع."]],["Maya",["Call them before the office closes, and take a screenshot.","كلمهم قبل ما المكتب يقفل، وخد سكرين شوت."]],["Sam",["Good idea, that way I can prove I tried on time.","فكرة حلوة، كده أثبت إني حاولت في الميعاد."]],["Maya",["Exactly, and ask them to remove the extra charge.","بالظبط، واطلب منهم يشيلوا الرسوم الزيادة."]],["Sam",["They agreed, provided I pay by tomorrow noon.","وافقوا، بشرط أدفع قبل بكرة الضهر."]],["Manager",["Before you start, I would like your feedback on the new procedure.","قبل ما تبدأ، عايز رأيك في الإجراء الجديد."],"At work"],["Sam",["It saves time, although the instructions could be clearer.","بيوفر وقت، مع إن التعليمات ممكن تبقى أوضح."]],["Manager",["Good point. Send me your notes before the deadline.","عندك حق. ابعت لي ملاحظاتك قبل آخر ميعاد."]],["Manager",["A customer has complained that his order arrived damaged.","عميل اشتكى إن طلبه وصل متضرر."]],["Sam",["I photographed it at the door, and it was intact.","أنا صورته عند الباب وكان سليم."]],["Manager",["Excellent. Attach the photo to your report.","ممتاز. أرفق الصورة في تقريرك."]],["Sam",["Should I offer him a replacement anyway?","أعرض عليه بديل برضه؟"]],["Manager",["Let us investigate first, then decide together.","نتحقق الأول، وبعدين نقرر سوا."]]]}};
const FACE = { Maya: '👩', Sam: '👨', Waiter: '🤵', Receptionist: '👩‍💼', Cashier: '🛒', Guard: '💂', Manager: '👔' };
const FEMALE = new Set(['Maya', 'Receptionist', 'Cashier']);
const PITCH = { Maya: 1.2, Sam: 0.85, Waiter: 1, Receptionist: 1.05, Cashier: 1.35, Guard: 0.65, Manager: 0.75 };
const GLOSS = {"sam":"سام","rang":"رنّ","idea":"فكرة","too":"كمان","maya":"مايا","ten":"عشرة","clear":"واضح","terrible":"وحش جدًا","send":"يبعت","point":"نقطة","trip":"مشوار","almost":"تقريبًا","find":"يلاقي","forget":"ينسى","remember":"يفتكر","company":"شركة","caf":"كافيه","café":"كافيه","seen":"شاف","yet":"لسه","assumed":"افترضت","smoothly":"بسلاسة","complain":"يشتكي","apparently":"الظاهر","submitted":"قدّم","requested":"طلب","according":"حسب كلام","arrived":"وصل","damaged":"متضرر","strange":"غريب","photo":"صورة","received":"استلمت","excellent":"ممتاز","please":"لو سمحت","attach":"يرفق","unfortunately":"للأسف","becomes":"بيبقى","postpone":"يأجل","until":"لحد","lost":"خسرنا","detail":"تفصيلة","double-check":"يراجع تاني","report":"تقرير","improve":"يحسّن","lot":"كتير","completely":"خالص","again":"تاني","ages":"بقاله كتير","agreed":"موافق","along":"ومعاه","although":"رغم إن","anything":"أي حاجة","awful":"وحش جدًا","better":"أحسن","brilliant":"ممتاز","bring":"يجيب","cause":"يسبب","celebrate":"نحتفل","corner":"ناصية","courier":"مندوب التوصيل","course":"of course = طبعًا","delivers":"يوصّل","dollars":"دولارات","during":"خلال","efficiently":"بكفاءة","enough":"كفاية","exhausting":"متعب جدًا","expired":"منتهي الصلاحية","fair":"fair enough = عندك حق","finding":"إنك تلاقي","freshen":"يفوق وينتعش","friday":"الجمعة","frustrating":"يضايق","further":"زيادة","goodness":"thank goodness = الحمد لله","guard":"حارس","hang":"hang on to = يحتفظ","happy":"مبسوط","hi":"أهلًا","honest":"صريح","honestly":"بصراحة","identification":"إثبات شخصية","important":"مهم","improved":"اتحسن","instead":"بدل","itself":"لوحده","kettle":"غلاية","lately":"مؤخرًا","lovely":"حلو","lying":"نايم أو راقد","many":"كتير","matches":"مطابق","mechanic":"ميكانيكي","mentioned":"ذكر","might":"ممكن","myself":"نفسي","new":"جديد","nothing":"ولا حاجة","otherwise":"وإلا","overlooked":"ناسي أو فايتني","plate":"on your plate = عليك","politely":"بأدب","pouring":"داخل بكثرة","pretending":"عامل نفسي","problem":"مشكلة","properly":"كويس","quickly":"بسرعة","remembering":"إني أفتكر","repair":"تصليح","replied":"رد","request":"يطلب","roadwork":"شغل طرق","sent":"بعت","silence":"هدوء","sir":"يا فندم","skipping":"تفويت","slept":"نمت","soak":"ينقع في المية","somewhere":"في حتة","sort":"sort out = يخلّص","starving":"جعان جدًا","such":"كده","sunlight":"نور الشمس","tempting":"مغري","thinking":"تفكير","thought":"افتكرت","unless":"إلا لو","usual":"المعتاد","want":"عايز","wanted":"كنت عايز","wants":"عايز","whether":"هل","worry":"تقلق","written":"مكتوب","yourself":"نفسك","absolutely":"تمامًا","afraid":"I am afraid = للأسف","afternoon":"بعد الضهر","already":"خلاص أو من دلوقتي","apartment":"شقة","cake":"كيكة","cancellation":"إلغاء","cannot":"ما ينفعش","clearer":"أوضح","deserve":"تستاهل","difference":"الفرق","doctor":"دكتور","doubles":"بيتضاعف","eat":"ياكل","eighty":"تمانين","forgot":"نسيت","four":"أربعة","hall":"طرقة","hardly":"يادوب","menu":"المنيو","mistake":"غلطة","must":"لازم","name":"اسم","nine":"تسعة","oh":"آه","okay":"ماشي","original":"أصلي","perfect":"تمام أوي","shall":"shall I = أجيب؟","sign":"يافطة","signs":"يفط","skip":"أعدّي أو أستغنى","sleepyhead":"يا كسلان","smell":"ريحة","smells":"ريحته","someone":"حد","something":"حاجة","sunday":"الحد","table":"ترابيزة","three":"تلاتة","truck":"عربية نقل","turn":"لف","twice":"مرتين","under":"تحت","understand":"أفهم","visit":"زيارة","visiting":"تزور","well":"طب","within":"خلال","wonderful":"رائع","sleep":"ينام","buy":"يشتري","write":"يكتب","small":"صغير","blue":"أزرق","shirt":"قميص","chair":"كرسي","sugar":"سكر","twenty":"عشرين","fill":"fill in = يملا","form":"استمارة","bottom":"تحت خالص","nice":"حلو","six":"ستة","mine":"بتاعي","space":"مكان","behind":"ورا","other":"التاني","file":"ملف","read":"يقرا","break":"راحة","goodbye":"مع السلامة","ended":"خلص أو انتهى بيه الحال","wonder":"no wonder = مش غريبة","eyes":"عينين","person":"بني آدم","believe":"يصدق","think":"يظن","pack":"باكو","found":"لقيت","else":"تاني","bottle":"إزازة","anywhere":"في أي حتة","bathroom":"الحمام","floor":"الأرض","wear":"يلبس","hurry":"بسرعة","crowded":"زحمة","moment":"لحظة","certainly":"أكيد","apologies":"اعتذاري","immediately":"حالًا","half":"نص","noon":"الضهر","another":"تاني","bought":"اشتريت","wrong":"غلط","zip":"سوستة","exchange":"يبدّل","told":"قلت لـ","visitors":"الزوار","only":"بس","promise":"أوعد","pharmacy":"صيدلية","monday's":"بتاع الاتنين","tried":"حاولنا","advance":"in advance = قبلها","understood":"مفهوم","refused":"مرفوض","ran":"ran out = خلص","owe":"مديون","system":"السيستم","signed":"اتوقع عليه","explain":"يشرح","records":"السجلات","binge-watching":"الفرجة على حلقات ورا بعض","guilty":"أعترف أو مذنب","cliffhanger":"نهاية مشوقة","spare":"spare me = اعفيني من","lecture":"محاضرة","conversation":"كلام","snoring":"بتشخر","suspiciously":"بشكل مريب","effortless":"سهل من غير مجهود","pocket":"جيب","trousers":"بنطلون","wore":"لبست","end":"ينتهي","taken":"point taken = وصلت","hook":"شماعة","sold":"sold out = خلص","shame":"خسارة","recommend":"يرشّح","bread":"عيش","most":"at most = بالكتير","house":"on the house = على حساب المحل","hate":"أكره","longer":"أطول","wish":"ياريت","waive":"يعفي من","very":"جدًا","considerate":"ذوق","stopped":"بطل","thirty":"تلاتين","exceptions":"استثناءات","speak":"يكلم","supervisor":"المشرف","news":"خبر","approved":"وافقت","entrance":"مدخل","vehicles":"عربيات","fell":"وقع","monday":"الاتنين","stuck":"محبوس","battery":"بطارية","died":"فصلت","happen":"يحصل","website":"الموقع","rejecting":"بيرفض","prove":"يثبت","exactly":"بالظبط","remove":"يشيل","provided":"بشرط","complained":"اشتكى","photographed":"صورت","intact":"سليم","offer":"يعرض","replacement":"بديل","investigate":"يتحقق","decide":"يقرر","together":"سوا"};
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
  const player = (i, n, cur) => { const p = box && box.querySelector('.player'); if (!p) return; const on = i !== undefined; p.classList.toggle('on', on);
    const node = on && cur, who = node && node.closest('.turn').dataset.who;
    p.querySelector('.pbtn').textContent = on ? '■' : '▶';
    p.querySelector('.now').textContent = !on ? (role ? '🎭 You are Sam' : '🎬 Play the whole scene') : FACE[who] + ' ' + who + ' is speaking';
    p.querySelector('.say').textContent = on ? node.textContent : (role ? 'Answer Maya in the gaps' : '10 scenes · or play one scene');
    p.querySelector('.bar i').style.width = on ? (i + 1) / n * 100 + '%' : '0'; p.querySelector('.count').textContent = on ? (i + 1) + ' / ' + n : ''; };
  const halt = () => { player(); run++; stopAudio(); if (window.speechSynthesis) speechSynthesis.cancel(); if (box) box.querySelectorAll('.playing').forEach(x => x.classList.remove('playing')); };
  const busy = () => !getAu().paused || !!(window.speechSynthesis && speechSynthesis.speaking);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function play(list, times = 1) {          // list of [element, english]
    halt(); const mine = run;
    for (const [k, [node, en]] of list.entries()) for (let t = 0; t < times; t++) {
      if (list.length > 1) player(k, list.length, node);
      node.classList.add('playing'); node.scrollIntoView({ block: 'nearest' });
      speak(en, whoOf(node));
      for (let i = 0; i < 75 && !busy() && run === mine; i++) await wait(200);
      while (busy() && run === mine) await wait(150);
      if (run !== mine) return;
      await wait(times > 1 ? 1500 : 250); node.classList.remove('playing');
      if (run !== mine) return;
    }
    player();
  }
  async function acting(all) {
    halt(); const mine = run;
    for (const [k, [node, en]] of all.entries()) {
      player(k, all.length, node); node.classList.add('playing'); node.scrollIntoView({ block: 'center' });
      if (node.closest('.turn').classList.contains('b')) await wait(1500 + en.split(' ').length * 550);   // your turn
      else { speak(en, whoOf(node)); for (let i = 0; i < 75 && !busy() && run === mine; i++) await wait(200); while (busy() && run === mine) await wait(150); }
      if (run !== mine) return;
      node.classList.remove('playing', 'hide2');
    }
    player();
  }
  const VK = 'sentencequiz-dlg-voices';
  const picked = () => { try { return JSON.parse(localStorage.getItem(VK)) || {}; } catch (e) { return {}; } };
  const keep = (who, id) => { try { localStorage.setItem(VK, JSON.stringify({ ...picked(), [who]: id })); } catch (e) { } };
  function phone(text, who) {          // no ElevenLabs: two phone voices, different pitch
    if (!window.speechSynthesis) return;
    const en = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)), u = new SpeechSynthesisUtterance(text);
    const female = FEMALE.has(who), v = en.find(x => (female ? /samantha|female|zira|jenny|aria/i : /daniel|\bmale|david|guy|alex|fred/i).test(x.name)) || en[female ? 0 : 1] || en[0];
    if (v) u.voice = v;
    u.lang = 'en-US'; u.pitch = PITCH[who]; u.rate = voiceCfg.rate || 1;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }
  function speak(text, who) {
    const id = picked()[who] || auto[who];
    if (id && elevenCfg().key) elevenSay(text, () => phone(text, who), id);
    else if (elevenOn()) say(text);
    else phone(text, who);
  }
  const whoOf = node => node.closest('.turn').dataset.who;
  function menu(label, items) {        // rounded drop-down list
    const list = $('div', 'list'); list.hidden = true;
    const head = btn(label + ' ▾', () => { list.hidden = !list.hidden; });
    items.forEach(([text, fn]) => list.append(btn(text, () => { list.hidden = true; fn(head); })));
    return $('div', 'menu', head, list);
  }
  const auto = {};
  async function autoCast() {
    const key = elevenCfg().key; if (!key) return;
    try {
      const r = await fetch(ELEVEN_API + 'voices', { headers: { 'xi-api-key': key } }); if (!r.ok) return;
      const list = (await r.json()).voices, used = new Set(Object.values(picked()));
      Object.keys(FACE).forEach(who => {
        const g = FEMALE.has(who) ? 'female' : 'male', v = list.find(x => !used.has(x.voice_id) && x.labels && x.labels.gender === g) || list.find(x => !used.has(x.voice_id));
        if (v && !picked()[who]) { auto[who] = v.voice_id; used.add(v.voice_id); }
      });
    } catch (e) { }
  }
  async function voices(area) {
    if (area.childNodes.length) return area.replaceChildren();
    const key = elevenCfg().key;
    if (!key) return area.replaceChildren($('small', '', 'Add your ElevenLabs key in Settings > App voice first. Now using two phone voices.'));
    let list = [], note = '';
    try { const r = await fetch(ELEVEN_API + 'voices', { headers: { 'xi-api-key': key } }); if (!r.ok) throw new Error(r.status); list = (await r.json()).voices; }
    catch (e) { note = 'Could not load the list (' + e.message + '). Paste a Voice ID from ElevenLabs instead.'; }
    area.replaceChildren($('small', 'note', note));
    Object.keys(FACE).forEach(who => {
      const id = picked()[who] || auto[who], cur = list.find(v => v.voice_id === id), hi = () => speak('Hi, I am ' + who + '.', who);
      const card = $('div', 'char ' + who, $('div', 'face', FACE[who]), $('b', '', who));
      if (list.length) card.append(menu(cur ? cur.name : 'Choose voice', list.map(v => [v.name, head => { keep(who, v.voice_id); head.textContent = v.name + ' ▾'; hi(); }])));
      else { const x = $('input', ''); x.placeholder = 'Voice ID'; x.value = id || ''; x.onchange = () => { keep(who, x.value.trim()); hi(); }; card.append(x); }
      card.append(btn('🔊 Try', hi)); area.append(card);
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
    const parts = en.split(' '), idx = parts.map((p, i) => i).filter(i => norm(parts[i]));
    const good = idx.filter(i => norm(parts[i]).length >= 3 && !SKIP.has(norm(parts[i])));
    const pool = good.length >= n ? good : good.concat(shuffle(idx.filter(i => !good.includes(i))).slice(0, n - good.length));   // always exactly n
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
    const tools = $('div', 'tools', listen, btn('✍️ Write', () => dictation()),
      menu('🧩 Fill blanks', [1, 2, 3].map(n => [n + (n > 1 ? ' words' : ' word'), () => { halt(); sent.classList.add('hide'); area.replaceChildren(blanks(en, n)); }])));
    const box_ = $('div', 'panel', tr, tools, area);
    return box_;
  }
  function offer(sent, all) {        // "continue?" bubble, gone after 4 seconds
    box.querySelectorAll('.cont').forEach(x => x.remove());
    const from = all.findIndex(x => x[0] === sent);
    const c = $('div', 'cont', $('span', '', 'Continue the dialogue?'), btn('▶ Continue', () => { c.remove(); const rest = all.slice(from); role ? acting(rest) : play(rest); }, 'go'), $('i', ''));
    box.append(c); setTimeout(() => c.remove(), 4000);
  }
  function closePanel(all, ask) {
    const sent = box.querySelector('.s.open');
    if (!sent) return;
    halt(); box.querySelectorAll('.panel').forEach(p => p.remove()); box.querySelectorAll('.s').forEach(x => x.classList.remove('open', 'hide'));
    if (ask) offer(sent, all);
  }
  const RK = 'sentencequiz-dlg-rate';
  let appRate = null;
  const dlgRate = () => { try { return Number(localStorage.getItem(RK)) || 0.85; } catch (e) { return 0.85; } };
  const setRate = v => { voiceCfg.rate = v; getAu().defaultPlaybackRate = getAu().playbackRate = v; };
  function speed() {
    const x = $('input', ''), out = $('b', '', dlgRate().toFixed(2) + 'x');
    x.type = 'range'; x.min = 0.6; x.max = 1.2; x.step = 0.05; x.value = dlgRate();
    x.oninput = () => { const v = Number(x.value); out.textContent = v.toFixed(2) + 'x'; setRate(v); try { localStorage.setItem(RK, v); } catch (e) { } };
    return $('div', 'speed', $('span', '', '🐢'), x, $('span', '', '🐇'), out);
  }
  function draw() {
    halt();
    const all = [], body = $('div', 'paper');
    let scene = 0;
    DIALOGS[level].turns.forEach(([who, pair, title]) => {
      const list = [pair];
      if (title) { const no = ++scene; body.append($('div', 'scene', no + ' · ' + title + ' ', btn('▶ Play scene', () => {
        const starts = DIALOGS[level].turns.map((t, i) => t[2] ? i : -1).filter(i => i >= 0), part = all.slice(starts[no - 1], starts[no]);
        closePanel(all); role ? acting(part) : play(part); }, 'pscene'))); }
      const text = $('div', 'text'), turn = $('div', 'turn ' + (who === 'Maya' ? 'a' : who === 'Sam' ? 'b' : 'c'), $('div', 'who', FACE[who] + ' ' + who), text);
      list.forEach(([en, ar]) => {
        const sent = $('span', 's' + (role && who === 'Sam' ? ' hide2' : '')); sent.dataset.en = en; en.split(' ').forEach(w => sent.append(word(w, sent), ' '));
        turn.dataset.who = who; all.push([sent, en]); text.append(sent);
        sent.onclick = () => {
          const was = sent.classList.contains('open');
          body.querySelectorAll('.panel').forEach(p => p.remove()); body.querySelectorAll('.s').forEach(s => s.classList.remove('open', 'hide')); halt();
          box.querySelectorAll('.cont').forEach(x => x.remove());
          if (!was) { sent.classList.add('open'); turn.append(panel(en, ar, sent)); } else offer(sent, all);
        };
      });
      if (role && who === 'Sam') turn.append(btn('👀 Show my line', () => text.querySelectorAll('.s').forEach(x => x.classList.remove('hide2'))));
      body.append(turn);
    });
    const tabs = $('div', 'tabs', ...Object.keys(DIALOGS).map(l => btn(l, () => { level = l; draw(); }, l === level ? 'on' : '')));
    const head = $('div', 'head', $('div', 'top', $('div', '', $('h2', '', DIALOGS[level].title), $('small', '', 'Topics from files 01–10')), btn('✕', () => { halt(); setRate(appRate); box.remove(); })), tabs,
      $('div', 'tools', btn('🎙 Voices', () => voices(box.querySelector('.vbox'))), btn(role ? '🎭 Role-play: on' : '🎭 Be Sam', () => { role = !role; draw(); }, role ? 'on' : '')),
      $('small', '', 'Tap a sentence for tools. Tap a word in it for its meaning.'));
    const [icon, place, colors] = SCENE[level], cover = $('div', 'cover', $('div', 'icon', icon), $('b', '', place));
    cover.style.background = 'linear-gradient(135deg,' + colors + ')';
    const pl = $('div', 'player', $('div', 'pring', btn('▶', () => { if (pl.classList.contains('on')) return halt(); closePanel(all); role ? acting(all) : play(all); }, 'pbtn')),
      $('div', 'pinfo', $('b', 'now'), $('div', 'say'), $('div', 'bar', $('i', '')), $('div', 'foot', $('div', 'eq', ...Array.from({ length: 9 }, () => $('i', ''))), $('span', 'count'))));
    head.append($('div', 'vbox'), cover, pl, speed(), $('div', 'meter', $('i', '')), $('small', '', ''));
    box.replaceChildren(head, body); box.scrollTop = 0; star(''); player();
    box.addEventListener('click', box.outside || (box.outside = e => {
      if (e.target.closest('.panel,.s,.cont,.pbtn,.pscene')) return;
      box.current && box.current(!e.target.closest('button,input'));
    }), true);
    box.current = ask => closePanel(all, ask);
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
#dlg .turn.c{margin:0 12px 10px;border-radius:18px;border:1.5px dashed #f59e0b}#dlg .c .who{color:#d97706}
#dlg .turn.b{border-radius:18px 18px 4px 18px;margin:0 0 10px 24px;background:var(--hi)}#dlg .b .s.open,#dlg .b .s.playing{background:var(--card)}
#dlg .s.won{text-decoration:underline 2px #f59e0b;text-underline-offset:5px}#dlg .s.hide2{filter:blur(6px)}`;
  css.textContent += `#dlg .menu{position:relative;display:inline-block}#dlg .list{position:absolute;top:calc(100% + 6px);left:0;z-index:5;min-width:170px;max-height:260px;overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:6px;box-shadow:0 12px 30px #0003}
#dlg .list[hidden]{display:none}#dlg .list button{display:block;width:100%;text-align:left;border:0;border-radius:12px}#dlg .vbox{display:flex;flex-wrap:wrap;gap:8px}#dlg .vbox:not(:empty){margin:8px 0}#dlg button.back{display:block;margin-top:12px}
#dlg .w .word-pop{position:absolute;top:auto;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);display:inline-flex;white-space:nowrap;max-width:none}`;
  css.textContent += `#dlg .vbox:not(:empty){display:grid;grid-template-columns:1fr 1fr;gap:10px}#dlg .vbox .note{grid-column:1/-1}#dlg .vbox .note:empty{display:none}
#dlg .char{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 8px;border-radius:22px;border:1px solid var(--line);background:linear-gradient(160deg,#ec489933,var(--card) 70%)}#dlg .char.Sam{background:linear-gradient(160deg,#0ea5e933,var(--card) 70%)}
#dlg .face{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;font-size:32px;background:linear-gradient(135deg,#f472b6,#a855f7)}#dlg .Sam .face{background:linear-gradient(135deg,#38bdf8,#4f46e5)}#dlg .char input{width:100%;box-sizing:border-box}
#dlg .player{display:flex;align-items:center;gap:14px;padding:12px 16px;margin:0 0 10px;border-radius:28px;background:var(--card);border:1.5px solid var(--acc)}
#dlg .player button.pbtn{width:54px;height:54px;flex:none;padding:0;border:0;border-radius:50%;font-size:20px;color:#fff;background:linear-gradient(135deg,#6366f1,#a855f7);box-shadow:0 6px 16px #6366f166}
#dlg .pinfo{flex:1;display:flex;flex-direction:column}#dlg .bar{height:5px;background:var(--line);border-radius:5px;margin-top:6px;overflow:hidden}#dlg .bar i{display:block;height:100%;width:0;background:var(--acc)}
#dlg .eq{display:flex;gap:3px;align-items:flex-end;height:24px}#dlg .eq i{width:4px;height:6px;border-radius:2px;background:var(--acc)}#dlg .on .eq i{animation:eq .8s ease-in-out infinite alternate}#dlg .eq i:nth-child(2){animation-delay:.3s}#dlg .eq i:nth-child(3){animation-delay:.15s}#dlg .eq i:nth-child(4){animation-delay:.45s}@keyframes eq{to{height:24px}}
#dlg .cont{position:fixed;left:14px;right:14px;bottom:calc(16px + env(safe-area-inset-bottom,0px));max-width:460px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 16px 16px;border-radius:22px;background:var(--card);border:1px solid var(--line);box-shadow:0 12px 34px #0004;overflow:hidden;font-weight:700}
#dlg .cont i{position:absolute;left:0;bottom:0;height:4px;width:100%;background:var(--acc);animation:drain 4s linear forwards}@keyframes drain{to{width:0}}`;
  css.textContent += `#dlg .speed{display:flex;align-items:center;gap:10px;margin:0 0 10px}#dlg .speed input{flex:1;padding:0;border:0;accent-color:var(--acc)}`;
  css.textContent += `#dlg .scene{text-align:center;color:var(--soft);font-size:12px;font-weight:800;letter-spacing:.08em;margin:18px 0 10px;text-transform:uppercase}
#dlg .player{background:linear-gradient(135deg,#312e81,#6d28d9 55%,#be185d);border:0;color:#fff;padding:18px 16px;gap:18px;box-shadow:0 14px 34px #6d28d955}
#dlg .pring{position:relative;flex:none}#dlg .pring::before,#dlg .pring::after{content:'';position:absolute;inset:-4px;border-radius:50%;border:2px solid #fff6}#dlg .on .pring::before{animation:ring 1.6s ease-out infinite}#dlg .on .pring::after{animation:ring 1.6s ease-out .8s infinite}@keyframes ring{to{transform:scale(1.45);opacity:0}}
#dlg .player button.pbtn{position:relative;z-index:1;width:62px;height:62px;background:#fff;color:#6d28d9;font-size:22px;box-shadow:none}#dlg .pinfo{min-width:0;gap:2px}
#dlg .say{font-size:13px;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#dlg .bar{background:#fff3}#dlg .bar i{background:#fff;transition:width .3s}
#dlg .foot{display:flex;justify-content:space-between;align-items:flex-end;margin-top:6px;font-size:12px}#dlg .eq{height:18px}#dlg .eq i{background:#fff;height:4px}@keyframes eq{to{height:18px}}#dlg .eq i:nth-child(3n){animation-delay:.5s}`;
  css.textContent += `#dlg .scene button.pscene{display:block;margin:6px auto 0;font-size:12px;padding:5px 12px}`;
  document.head.append(css);
  const open = btn('💬 Dialogue', () => {
    box = $('div', document.documentElement.dataset.theme === 'dark' ? 'dk' : ''); box.id = 'dlg';
    document.body.append(box); appRate = voiceCfg.rate; setRate(dlgRate()); draw(); autoCast();
  }, 'sec ico');
  document.querySelector('.top-actions').prepend(open);
})();
