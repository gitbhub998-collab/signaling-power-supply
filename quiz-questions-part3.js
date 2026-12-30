const stage5 = [
  {
    questionAr: "ما هي الوظيفة الأساسية لنظام التعشيق في السكة الحديد؟[cite: 29]",
    questionEn: "What is the primary function of a railway interlocking system?[cite: 29]",
    optionsAr: {
      A: "التحكم مباشرة في تسارع القطار ومنحنى الفرملة[cite: 29]",
      B: "التحكم الآمن في الإشارات ونقاط التحويل والمسارات لمنع حركات القطارات المتعارضة[cite: 29]",
      C: "حساب جداول القطارات التجارية وأجرة الركاب[cite: 29]",
      D: "الحفاظ على جهد تغذية الجر على خطوط الكاتيناري[cite: 29]"
    },
    optionsEn: {
      A: "To directly control train acceleration and braking profile[cite: 29]",
      B: "To safety-control signals, points, and routes to prevent conflicting train movements[cite: 29]",
      C: "To calculate commercial train schedules and passenger fares[cite: 29]",
      D: "To maintain traction power supply voltage on catenary lines[cite: 29]"
    },
    hintAr: "التعشيق لا يقود القطار؛ وظيفته منع المسارات المتعارضة عبر تحكم آمن في الإشارات ونقاط التحويل.[cite: 29]",
    hintEn: "Interlocking does not drive the train; it prevents conflicting routes by safety-controlling signals and points.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "أي تسلسل يصف بشكل صحيح الخطوات التشغيلية لإنشاء مسار في منطق التعشيق؟[cite: 29]",
    questionEn: "Which sequence correctly describes the operational steps for establishing a route in interlocking logic?[cite: 29]",
    optionsAr: {
      A: "إظهار الإشارة → فحص الإتاحة → تحريك نقاط التحويل → قفل المسار[cite: 29]",
      B: "تحريك نقاط التحويل → إظهار الإشارة → فحص الإتاحة → إثبات قفل نقاط التحويل[cite: 29]",
      C: "طلب المسار → فحص الإتاحة → تحريك نقاط التحويل → إثبات قفل نقاط التحويل → قفل المسار → إظهار الإشارة[cite: 29]",
      D: "قفل المسار → تحريك نقاط التحويل → طلب المسار → إظهار الإشارة[cite: 29]"
    },
    optionsEn: {
      A: "Clear signal → Check availability → Move points → Lock route[cite: 29]",
      B: "Move points → Clear signal → Check availability → Prove points locked[cite: 29]",
      C: "Request route → Check availability → Move points → Prove points locked → Lock route → Clear signal[cite: 29]",
      D: "Lock route → Move points → Request route → Clear signal[cite: 29]"
    },
    hintAr: "الطلب أولاً، ثم الفحص، ثم تحريك النقاط وإثبات قفلها، ثم قفل المسار، وأخيراً إظهار الإشارة.[cite: 29]",
    hintEn: "Request first, then check availability, move and prove points, lock the route, and only then clear the signal.[cite: 29]",
    answer: "C"
  },
  {
    questionAr: "أي مما يلي ليس خطراً يمنعه التعشيق مباشرة؟[cite: 29]",
    questionEn: "Which of the following is NOT a hazard directly prevented by railway interlocking?[cite: 29]",
    optionsAr: {
      A: "تصادم أمامي أو جانبي أو خلفي بين القطارات[cite: 29]",
      B: "تحرك نقاط التحويل أثناء مرور القطار فوقها[cite: 29]",
      C: "انقطاع سلك الكاتيناري العلوي بسبب الشد الميكانيكي[cite: 29]",
      D: "توجيه القطار إلى مسار غير مقفول أو مسار خاطئ[cite: 29]"
    },
    optionsEn: {
      A: "Head-on, side, or rear-end collision between trains[cite: 29]",
      B: "Points moving while a train is passing over them[cite: 29]",
      C: "Catastrophic overhead catenary wire snapping due to mechanical tension[cite: 29]",
      D: "A train being misdirected onto an unlocked or wrong route[cite: 29]"
    },
    hintAr: "التعشيق يحمي حركة القطارات على المسار؛ أعطال الكاتيناري الميكانيكية خارج نطاقه.[cite: 29]",
    hintEn: "Interlocking protects train movements along the track; catenary mechanical failures are outside its scope.[cite: 29]",
    answer: "C"
  },
  {
    questionAr: "في نموذج محطة الحلقة ذات الطرفين (إشارتا A و B، نقطتا التحويل P1 و P2، المسار 1 رئيسي والمسار 2 حلقة)، ما وضع نقطة التحويل المطلوب للمسار R1 (من الإشارة A إلى المسار 1)؟[cite: 29]",
    questionEn: "In the standard double-ended loop station model (Signals A & B, Points P1 & P2, Track 1 main line, Track 2 loop), what point position is required for Route R1 (Signal A to Track 1)?[cite: 29]",
    optionsAr: {
      A: "P1 في الوضع الطبيعي (Normal)[cite: 29]",
      B: "P1 في الوضع المعكوس (Reverse)[cite: 29]",
      C: "P2 في الوضع المعكوس (Reverse)[cite: 29]",
      D: "P1 و P2 في الوضع المعكوس[cite: 29]"
    },
    optionsEn: {
      A: "P1 Normal[cite: 29]",
      B: "P1 Reverse[cite: 29]",
      C: "P2 Reverse[cite: 29]",
      D: "P1 and P2 Reverse[cite: 29]"
    },
    hintAr: "المسار R1 يخرج من A على المسار الرئيسي مباشرة، لذا تبقى P1 في وضعها الطبيعي.[cite: 29]",
    hintEn: "R1 runs from A straight along the main line, so P1 stays in its normal position.[cite: 29]",
    answer: "A"
  },
  {
    questionAr: "في النموذج نفسه، أي زوج من المسارات يمثل تعارضاً أمامياً على المسار 1؟[cite: 29]",
    questionEn: "In the same double-ended loop station model, which pair of routes represents a head-on conflict on Track 1?[cite: 29]",
    optionsAr: {
      A: "R1 (A إلى المسار 1) و R4 (B إلى المسار 2)[cite: 29]",
      B: "R1 (A إلى المسار 1) و R3 (B إلى المسار 1)[cite: 29]",
      C: "R2 (A إلى المسار 2) و R3 (B إلى المسار 1)[cite: 29]",
      D: "R1 (A إلى المسار 1) و R2 (A إلى المسار 2)[cite: 29]"
    },
    optionsEn: {
      A: "R1 (A to Track 1) and R4 (B to Track 2)[cite: 29]",
      B: "R1 (A to Track 1) and R3 (B to Track 1)[cite: 29]",
      C: "R2 (A to Track 2) and R3 (B to Track 1)[cite: 29]",
      D: "R1 (A to Track 1) and R2 (A to Track 2)[cite: 29]"
    },
    hintAr: "التعارض الأمامي يحدث عندما يدخل قطاران المسار نفسه من طرفين متقابلين.[cite: 29]",
    hintEn: "A head-on conflict occurs when two trains enter the same track from opposite ends.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "لماذا يتعارض المسار R1 (A إلى المسار 1) مع المسار R2 (A إلى المسار 2)؟[cite: 29]",
    questionEn: "Why do Route R1 (A to Track 1) and Route R2 (A to Track 2) conflict?[cite: 29]",
    optionsAr: {
      A: "كلاهما يتطلب أن يكون المسار 2 مشغولاً[cite: 29]",
      B: "كلاهما يخرج من إشارة الدخول نفسها A ويحتاج P1 في وضعين مختلفين (طبيعي مقابل معكوس)[cite: 29]",
      C: "كلاهما يتطلب إظهار الإشارة B في الوقت نفسه[cite: 29]",
      D: "كلاهما يتشارك قطاع التغطية نفسه بعد الإشارة B[cite: 29]"
    },
    optionsEn: {
      A: "They both require Track 2 to be occupied[cite: 29]",
      B: "They originate from the same entrance signal A and require Point P1 in different positions (Normal vs Reverse)[cite: 29]",
      C: "They require Signal B to be cleared simultaneously[cite: 29]",
      D: "They share the same overlap track section beyond Signal B[cite: 29]"
    },
    hintAr: "نقطة تحويل واحدة لا يمكن أن تكون في وضعين في الوقت نفسه، وإشارة دخول واحدة لا تُظهر مسارين.[cite: 29]",
    hintEn: "One point cannot be in two positions at once, and one entrance signal cannot clear two routes.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "أي زوج من المسارات في نموذج محطة الحلقة يمكن إعداده في الوقت نفسه دون تعارض؟[cite: 29]",
    questionEn: "Which pair of routes in the double-ended loop station model CAN be set simultaneously without conflict?[cite: 29]",
    optionsAr: {
      A: "R1 (A إلى المسار 1) و R3 (B إلى المسار 1)[cite: 29]",
      B: "R2 (A إلى المسار 2) و R4 (B إلى المسار 2)[cite: 29]",
      C: "R1 (A إلى المسار 1) و R4 (B إلى المسار 2)[cite: 29]",
      D: "R1 (A إلى المسار 1) و R2 (A إلى المسار 2)[cite: 29]"
    },
    optionsEn: {
      A: "R1 (A to Track 1) and R3 (B to Track 1)[cite: 29]",
      B: "R2 (A to Track 2) and R4 (B to Track 2)[cite: 29]",
      C: "R1 (A to Track 1) and R4 (B to Track 2)[cite: 29]",
      D: "R1 (A to Track 1) and R2 (A to Track 2)[cite: 29]"
    },
    hintAr: "المساران يستخدمان مسارين مختلفين وطرفين مختلفين، فلا تشترك نقاط التحويل ولا التغطية.[cite: 29]",
    hintEn: "These two routes use different tracks and opposite ends, so they share neither points nor overlap.[cite: 29]",
    answer: "C"
  },
  {
    questionAr: "ما هي الميزة التكنولوجية الأساسية لنظام التعشيق المعتمد على الحاسب (CBI) مقارنة بالتعشيق المرحلي؟[cite: 29]",
    questionEn: "What is the key technological advantage of Computer-Based Interlocking (CBI) over Relay Interlocking?[cite: 29]",
    optionsAr: {
      A: "إلغاء كل كابلات الإشارات الجانبية[cite: 29]",
      B: "مرونة عالية، وتعديل برمجي قياسي، وبنية شبكية، وقدرة تشخيصية مدمجة[cite: 29]",
      C: "خفض استهلاك الطاقة باستبدال ماكينات نقاط التحويل الكهربائية برافعات يدوية[cite: 29]",
      D: "حصانة كاملة من أخطاء البرمجة[cite: 29]"
    },
    optionsEn: {
      A: "Elimination of all trackside signaling cables[cite: 29]",
      B: "High flexibility, standard software modification, networked architecture, and integrated diagnostic capability[cite: 29]",
      C: "Lower power requirement by replacing electric point machines with manual hand levers[cite: 29]",
      D: "Immunity to all software programming errors[cite: 29]"
    },
    hintAr: "البرمجيات تمنح المرونة والتشخيص، لكنها لا تعني حصانة من الأخطاء.[cite: 29]",
    hintEn: "Software gives flexibility and diagnostics, but it does not make the system immune to errors.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "ما مجموعة العناصر الكاملة التي تعرّف 'المسار' في بيانات التعشيق؟[cite: 29]",
    questionEn: "What complete set of components defines a 'Route' in interlocking data?[cite: 29]",
    optionsAr: {
      A: "إشارة الدخول، ونقاط التحويل على الطريق، وقطاعات المسار، وقطاع التغطية بعد إشارة الخروج[cite: 29]",
      B: "إشارة الدخول وإشارة الخروج فقط[cite: 29]",
      C: "موتور ماكينة نقطة التحويل ومحوّل المسار[cite: 29]",
      D: "شاشة المرسل ولوحة الاتصالات اللاسلكية[cite: 29]"
    },
    optionsEn: {
      A: "Entrance signal, points on the path, track sections, and the overlap section beyond the exit signal[cite: 29]",
      B: "Entrance signal and exit signal only[cite: 29]",
      C: "Point machine motor and track transformer[cite: 29]",
      D: "Dispatcher display console and communication radio[cite: 29]"
    },
    hintAr: "المسار ليس إشارتين فقط: يدخل فيه كل ما يمر عليه القطار من نقاط وقطاعات، مع التغطية بعد إشارة الخروج.[cite: 29]",
    hintEn: "A route is more than two signals: it covers every point and track section the train passes, plus the overlap.[cite: 29]",
    answer: "A"
  },
  {
    questionAr: "ما هو 'جدول القفل' (جدول المسارات)؟[cite: 29]",
    questionEn: "What is a 'locking table' (route table)?[cite: 29]",
    optionsAr: {
      A: "قائمة بمواعيد مغادرة القطارات للركاب[cite: 29]",
      B: "جدول منظم يحدد لكل مسار إشارة الدخول، وأوضاع نقاط التحويل المطلوبة، وقطاعات المسار التي يجب أن تكون خالية، والمسارات المتعارضة[cite: 29]",
      C: "جدول صيانة لتزييت موتورات نقاط التحويل[cite: 29]",
      D: "قاعدة بيانات لورديات سائقي القطارات[cite: 29]"
    },
    optionsEn: {
      A: "A list of train departure times for passengers[cite: 29]",
      B: "A systematic table defining for each route the entrance signal, required point positions, track sections to be clear, and conflicting routes[cite: 29]",
      C: "A maintenance schedule for point motor lubrication[cite: 29]",
      D: "A database of train driver shift hours[cite: 29]"
    },
    hintAr: "جدول القفل هو المرجع الذي يترجم تصميم المحطة إلى شروط تحقق لكل مسار.[cite: 29]",
    hintEn: "The locking table is the reference that turns the station layout into per-route conditions.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "ماذا يحدث إذا طلب المرسل مساراً بينما مسار متعارض مقفول حالياً؟[cite: 29]",
    questionEn: "What happens if a dispatcher requests a route while a conflicting route is currently locked?[cite: 29]",
    optionsAr: {
      A: "يتجاوز التعشيق المسار المقفول ويظهر الإشارة الجديدة فوراً[cite: 29]",
      B: "يرفض التعشيق الطلب ويُبقي إشارة الدخول على الأحمر (خطر)[cite: 29]",
      C: "تُظهر الإشارتان معاً ليتفاوض السائقون على أولوية المرور[cite: 29]",
      D: "تتبدل ماكينة نقاط التحويل بسرعة بين الوضعين[cite: 29]"
    },
    optionsEn: {
      A: "The interlocking overrides the existing locked route and clears the new signal immediately[cite: 29]",
      B: "The interlocking refuses the request and keeps the entrance signal at Red (Danger)[cite: 29]",
      C: "Both signals clear simultaneously to let drivers negotiate right-of-way[cite: 29]",
      D: "The point machine toggles rapidly between normal and reverse[cite: 29]"
    },
    hintAr: "مبدأ التعشيق أن الطلب المتعارض يُرفض ويبقى الخطر مسيطراً، لا أن يُلغى القفل القائم.[cite: 29]",
    hintEn: "The interlocking refuses a conflicting request and holds the signal at danger rather than breaking an existing lock.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "أي معامل لا يتم التحقق منه صراحةً قبل إظهار إشارة الدخول؟[cite: 29]",
    questionEn: "Which parameter is NOT explicitly verified before clearing an entrance signal?[cite: 29]",
    optionsAr: {
      A: "أن كل قطاعات المسار داخل المسار والتغطية خالية[cite: 29]",
      B: "أن كل نقاط التحويل في المسار في الوضع الصحيح ومقفولة[cite: 29]",
      C: "أن دائرة لمبة الإشارة سليمة ومُثبتة[cite: 29]",
      D: "أن درجة حرارة الجو المحيط أعلى من 15 درجة مئوية[cite: 29]"
    },
    optionsEn: {
      A: "All track sections in the route and overlap are clear[cite: 29]",
      B: "All route points are in the correct position and locked[cite: 29]",
      C: "Signal lamp aspect circuit is proved intact[cite: 29]",
      D: "Ambient atmospheric temperature is above 15°C[cite: 29]"
    },
    hintAr: "شروط الإظهار تخص الحركة والسلامة الكهربائية، وليست الأحوال الجوية.[cite: 29]",
    hintEn: "Clearing conditions concern movement and electrical safety, not ambient weather.[cite: 29]",
    answer: "D"
  },
  {
    questionAr: "في أنظمة التعشيق الميكانيكي، ما المكونات المادية التي كانت تُنفّذ منطق السلامة؟[cite: 29]",
    questionEn: "In mechanical interlocking systems, what physical components were used to enforce safety logic?[cite: 29]",
    optionsAr: {
      A: "معالجات دقيقة وكابلات ألياف بصرية[cite: 29]",
      B: "رافعات ميكانيكية وقضبان قفل وأذرع تثبيت (Tappets)[cite: 29]",
      C: "مرحلات صلبة ونواقل CAN[cite: 29]",
      D: "باليزات ومراكز كتلة راديوية[cite: 29]"
    },
    optionsEn: {
      A: "Microprocessors and optical fiber cables[cite: 29]",
      B: "Mechanical levers, locking bars, and tappets[cite: 29]",
      C: "Solid-state relays and CAN bus interfaces[cite: 29]",
      D: "Balises and radio block centers[cite: 29]"
    },
    hintAr: "الجيل الأول كان ميكانيكياً بالكامل: رافعات وقضبان قفل تمنع الحركات المتعارضة فيزيائياً.[cite: 29]",
    hintEn: "The first generation was purely mechanical: levers and locking bars physically blocked conflicting movements.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "ما الدور الذي يلعبه التحكم المركزي في الحركة (CTC) / مركز التحكم بالنسبة للتعشيق؟[cite: 29]",
    questionEn: "What role does the Centralized Traffic Control (CTC) / Control Center play relative to the interlocking?[cite: 29]",
    optionsAr: {
      A: "يقرر CTC ما إذا كانت نقاط التحويل تتحرك بأمان تحت قطار يمر فوقها[cite: 29]",
      B: "يرسل CTC طلبات المسارات إلى التعشيق، فيفحص التعشيق منطق السلامة وينفّذ القفل[cite: 29]",
      C: "يستبدل CTC كل مرحلات جانب المسار بمشغّلين يدويين[cite: 29]",
      D: "يغذي CTC فتيل لمبة الإشارة بالكهرباء مباشرة[cite: 29]"
    },
    optionsEn: {
      A: "CTC decides whether points move safely under a passing train[cite: 29]",
      B: "CTC sends route requests to the interlocking; the interlocking checks safety logic and executes locking[cite: 29]",
      C: "CTC physically replaces all trackside relays with manual operators[cite: 29]",
      D: "CTC directly energizes the signal lamp filaments[cite: 29]"
    },
    hintAr: "مركز التحكم يطلب، والتعشيق هو من يفحص السلامة وينفذ.[cite: 29]",
    hintEn: "The control center requests; the interlocking is what checks safety and executes.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "ما المقصود بـ'الاصطدام الجانبي' (Flank Hit) في تشغيل السكك الحديدية؟[cite: 29]",
    questionEn: "What is meant by a 'flank hit' in railway operations?[cite: 29]",
    optionsAr: {
      A: "تصادم أمامي بين قطارين على خط مفرد[cite: 29]",
      B: "تصادم ناتج عن دخول قطار أو مركبة أخرى إلى مسار مُعد من خط فرعي متقارب من الجانب[cite: 29]",
      C: "اصطدام القطار بشجرة ساقطة على مقطع خط عادي[cite: 29]",
      D: "تصادم خلفي داخل رصيف محطة[cite: 29]"
    },
    optionsEn: {
      A: "A head-on collision between two trains on a single track line[cite: 29]",
      B: "A collision caused by another train or vehicle entering a set route from a converging side track[cite: 29]",
      C: "A train striking a fallen tree on a plain line section[cite: 29]",
      D: "A rear-end collision inside a station platform[cite: 29]"
    },
    hintAr: "الاصطدام الجانبي يأتي من الجنب لا من الأمام أو الخلف، ولذلك تُستخدم الحماية الجانبية.[cite: 29]",
    hintEn: "A flank hit comes from the side rather than head-on or from behind, which is why flank protection exists.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "ما وضع نقطة التحويل P2 المطلوب للمسار R3 (من الإشارة B إلى المسار 1) في نموذج المحطة؟[cite: 29]",
    questionEn: "What is the position of Point P2 required for Route R3 (Signal B to Track 1) in the station model?[cite: 29]",
    optionsAr: {
      A: "P2 في الوضع الطبيعي (Normal)[cite: 29]",
      B: "P2 في الوضع المعكوس (Reverse)[cite: 29]",
      C: "P2 في وضع حر (Free)[cite: 29]",
      D: "P1 في الوضع المعكوس[cite: 29]"
    },
    optionsEn: {
      A: "P2 Normal[cite: 29]",
      B: "P2 Reverse[cite: 29]",
      C: "P2 Free[cite: 29]",
      D: "P1 Reverse[cite: 29]"
    },
    hintAr: "المسار من B إلى المسار 1 يمر مباشرة على الخط الرئيسي، فتبقى P2 طبيعية.[cite: 29]",
    hintEn: "The route from B to Track 1 runs straight onto the main line, so P2 stays normal.[cite: 29]",
    answer: "A"
  },
  {
    questionAr: "أي جيل من أجيال التعشيق أدخل دوائر المرحلات الكهرومغناطيسية الآمنة من الفشل؟[cite: 29]",
    questionEn: "Which generation of interlocking introduced fail-safe electromagnetic relay circuits?[cite: 29]",
    optionsAr: {
      A: "الجيل الأول (ميكانيكي)[cite: 29]",
      B: "الجيل الثاني (التعشيق المرحلي)[cite: 29]",
      C: "الجيل الثالث (التعشيق المعتمد على الحاسب)[cite: 29]",
      D: "الجيل الرابع (التعشيق بالأقمار الصناعية)[cite: 29]"
    },
    optionsEn: {
      A: "First Generation (Mechanical)[cite: 29]",
      B: "Second Generation (Relay Interlocking)[cite: 29]",
      C: "Third Generation (Computer-Based Interlocking)[cite: 29]",
      D: "Fourth Generation (Satellite Interlocking)[cite: 29]"
    },
    hintAr: "المرحلات الكهرومغناطيسية هي جوهر الجيل الثاني، وهي أول من طبّق مبدأ سقوط المرحل عند الفشل.[cite: 29]",
    hintEn: "Electromagnetic relays define the second generation and were the first to apply the drop-out-on-failure principle.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "إذا أُعد المسار R2 (من الإشارة A إلى المسار 2) وقُفل، فما المظهر الذي يجب أن تعرضه الإشارة B؟[cite: 29]",
    questionEn: "If Route R2 (Signal A to Track 2) is set and locked, what aspect must Signal B display?[cite: 29]",
    optionsAr: {
      A: "أخضر (المرور مسموح)[cite: 29]",
      B: "أصفر (تحذير)[cite: 29]",
      C: "أحمر (توقف / خطر)[cite: 29]",
      D: "أصفر وامض[cite: 29]"
    },
    optionsEn: {
      A: "Green (Proceed)[cite: 29]",
      B: "Yellow (Caution)[cite: 29]",
      C: "Red (Stop / Danger)[cite: 29]",
      D: "Flashing Yellow[cite: 29]"
    },
    hintAr: "المسار R2 يشغل المسار 2، فإشارة الدخول المقابلة B يجب أن تبقى على الأحمر لمنع التصادم الأمامي.[cite: 29]",
    hintEn: "R2 occupies Track 2, so the opposing entrance signal B must stay at red to prevent a head-on collision.[cite: 29]",
    answer: "C"
  },
  {
    questionAr: "ما العلاقة بين التعشيق وأنظمة تحكم القطارات عالية السرعة (TCC/RBC)؟[cite: 29]",
    questionEn: "What is the relationship between interlocking and high-speed train control systems (TCC/RBC)?[cite: 29]",
    optionsAr: {
      A: "يتم تجاوز التعشيق تماماً في السكك الحديدية عالية السرعة[cite: 29]",
      B: "يوفر التعشيق حالة المسار المُتحقق منها ومؤشرات قفل نقاط التحويل إلى TCC/RBC لإنتاج صلاحيات الحركة[cite: 29]",
      C: "يخبر RBC التعشيق أي موتور نقطة تحويل يحتاج تزييتاً[cite: 29]",
      D: "لا يعمل التعشيق إلا عند فشل روابط الراديو عالية السرعة[cite: 29]"
    },
    optionsEn: {
      A: "Interlocking is completely bypassed in high-speed railways[cite: 29]",
      B: "Interlocking provides validated route status and point locking indications to TCC/RBC to generate Movement Authorities[cite: 29]",
      C: "RBC tells interlocking which point motor to grease[cite: 29]",
      D: "Interlocking only operates when high-speed radio links fail[cite: 29]"
    },
    hintAr: "صلاحية الحركة تُبنى على حالة مسار موثوقة، والتعشيق هو مصدرها.[cite: 29]",
    hintEn: "A movement authority is built on trusted route status, and the interlocking is its source.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "يفشل طلب المسار إذا حدث أي مما يلي أثناء الفحص؟[cite: 29]",
    questionEn: "A route request fails if which of the following occurs during checking?[cite: 29]",
    optionsAr: {
      A: "قطاع مسار داخل المسار مشغول بعربة مستقرة[cite: 29]",
      B: "ماكينة نقطة تحويل لا تحقق الكشف في الوضع المطلوب[cite: 29]",
      C: "مسار متعارض مقفول حالياً لقطار آخر[cite: 29]",
      D: "كل ما سبق[cite: 29]"
    },
    optionsEn: {
      A: "A track section in the route is occupied by a stabled car[cite: 29]",
      B: "A point machine fails to achieve detection in the required position[cite: 29]",
      C: "A conflicting route is currently locked for another train[cite: 29]",
      D: "All of the above[cite: 29]"
    },
    hintAr: "أي شرط من شروط السلامة لا يتحقق يعني رفض الطلب.[cite: 29]",
    hintEn: "If any safety condition is not satisfied, the request is refused.[cite: 29]",
    answer: "D"
  },
  {
    questionAr: "ما الوظيفة الأساسية لـ'التغطية' (Overlap) في إشارات السكك الحديدية؟[cite: 29]",
    questionEn: "What is the primary function of an 'Overlap' in railway signaling?[cite: 29]",
    optionsAr: {
      A: "السماح لقطارين بشغل قطاع المسار نفسه في الوقت نفسه[cite: 29]",
      B: "توفير هامش أمان من المسار الخالي بعد إشارة التوقف في حال تجاوز القطار للإشارة بسرعة منخفضة[cite: 29]",
      C: "زيادة السرعة القصوى للخط بنسبة 20%[cite: 29]",
      D: "تخزين قاطرات احتياطية داخل المحطة[cite: 29]"
    },
    optionsEn: {
      A: "To allow two trains to occupy the same track section simultaneously[cite: 29]",
      B: "To provide a safety margin of clear track beyond a stop signal in case a train overruns the signal at low speed[cite: 29]",
      C: "To increase maximum line speed by 20%[cite: 29]",
      D: "To store spare locomotives inside the station[cite: 29]"
    },
    hintAr: "التغطية مسافة خالية إضافية بعد الإشارة لامتصاص تجاوز محتمل.[cite: 29]",
    hintEn: "The overlap is extra clear distance beyond the signal to absorb a possible overrun.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "يتجاوز قطار إشارة توقف بسرعة v = 30 كم/ساعة بعد الفرملة. بافتراض تباطؤ خدمة ثابت a = 0.7 م/ث²، ما أقل طول نظري مطلوب للتغطية؟[cite: 29]",
    questionEn: "A train passes a stop signal at v = 30 km/h after braking. Assuming a constant service deceleration a = 0.7 m/s², what is the minimum theoretical overlap length required?[cite: 29]",
    optionsAr: {
      A: "25.4 م[cite: 29]",
      B: "35.8 م[cite: 29]",
      C: "49.6 م (مقرّبة إلى 50 م)[cite: 29]",
      D: "75.2 م[cite: 29]"
    },
    optionsEn: {
      A: "25.4 m[cite: 29]",
      B: "35.8 m[cite: 29]",
      C: "49.6 m (rounded to 50 m)[cite: 29]",
      D: "75.2 m[cite: 29]"
    },
    hintAr: "طول التغطية = v² / 2a، مع تحويل 30 كم/ساعة إلى 8.33 م/ث.[cite: 29]",
    hintEn: "Overlap length = v² / 2a, with 30 km/h converted to 8.33 m/s.[cite: 29]",
    answer: "C"
  },
  {
    questionAr: "إذا قُدّرت سرعة التجاوز بـ v = 40 كم/ساعة مع تباطؤ a = 0.7 م/ث²، فما أقل طول تغطية مطلوب؟[cite: 29]",
    questionEn: "If an overrun speed is estimated at v = 40 km/h with deceleration a = 0.7 m/s², what is the minimum required overlap length?[cite: 29]",
    optionsAr: {
      A: "49.6 م[cite: 29]",
      B: "88.2 م[cite: 29]",
      C: "112.5 م[cite: 29]",
      D: "140.0 م[cite: 29]"
    },
    optionsEn: {
      A: "49.6 m[cite: 29]",
      B: "88.2 m[cite: 29]",
      C: "112.5 m[cite: 29]",
      D: "140.0 m[cite: 29]"
    },
    hintAr: "40 كم/ساعة = 11.11 م/ث، وطول التغطية = 11.11² / (2 × 0.7).[cite: 29]",
    hintEn: "40 km/h is 11.11 m/s, and overlap length = 11.11² / (2 × 0.7).[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "ما هو 'قفل الكشف' (Detection Locking)؟[cite: 29]",
    questionEn: "What is 'Detection Locking'?[cite: 29]",
    optionsAr: {
      A: "قفل الإشارة على الأخضر عند اقتراب قطار[cite: 29]",
      B: "منع تحرك نقاط التحويل كلما كان قطاع المسار الذي يحتويها مشغولاً بقطار[cite: 29]",
      C: "قفل أبواب برج التحكم أثناء الوردية الليلية[cite: 29]",
      D: "حماية دوائر المسار من اندفاعات الصواعق[cite: 29]"
    },
    optionsEn: {
      A: "Locking a signal at green when a train approaches[cite: 29]",
      B: "Preventing point movement whenever the track section containing the points is occupied by a train[cite: 29]",
      C: "Locking the control tower doors during night shift[cite: 29]",
      D: "Locking track circuits against lightning surges[cite: 29]"
    },
    hintAr: "ما دام القطاع مشغولاً فالتبديل ممنوع، وهذا هو معنى قفل الكشف.[cite: 29]",
    hintEn: "While the section is occupied, no switching is allowed; that is what detection locking enforces.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "ما هو 'قفل المسار' (Route Locking)؟[cite: 29]",
    questionEn: "What is 'Route Locking'?[cite: 29]",
    optionsAr: {
      A: "إبقاء كل نقاط التحويل في المسار مقفولة في وضعها من لحظة إعداد المسار حتى تحريره[cite: 29]",
      B: "قفل نقاط التحويل فقط عندما يضغط سائق القطار زراً[cite: 29]",
      C: "قفل مفاتيح المسار أثناء الصقيع الشديد في الشتاء[cite: 29]",
      D: "قفل الإشارات على المظهر الأخضر إلى ما لا نهاية[cite: 29]"
    },
    optionsEn: {
      A: "Keeping all route points locked in position continuously from the moment the route is set until it is released[cite: 29]",
      B: "Locking points only when the train driver presses a button[cite: 29]",
      C: "Locking track switches during severe winter frost[cite: 29]",
      D: "Locking signals in the green aspect indefinitely[cite: 29]"
    },
    hintAr: "قفل المسار يبدأ بالإعداد وينتهي بالتحرير، ويشمل كل نقاط المسار.[cite: 29]",
    hintEn: "Route locking runs from setting to release and covers every point in the route.[cite: 29]",
    answer: "A"
  }
];
const stage6 = [
  {
    questionAr: "ما هو 'الحماية الجانبية' (Flank Protection)؟[cite: 29]",
    questionEn: "What is 'Flank Protection'?[cite: 29]",
    optionsAr: {
      A: "حماية سقف القطار من شرارات الكاتيناري العلوي[cite: 29]",
      B: "إعداد وقفل نقاط تحويل بعيداً عن المسار المُعد (أو استخدام نقاط إلقاء/مُخرِجات) لمنع الدخول الجانبي غير المصرح به[cite: 29]",
      C: "تركيب أسوار جانبية على طول مسارات السرعة العالية[cite: 29]",
      D: "تدريع دوائر المسار ضد التداخل الكهرومغناطيسي[cite: 29]"
    },
    optionsEn: {
      A: "Protecting the train roof against overhead catenary sparks[cite: 29]",
      B: "Setting and locking track points away from a set route (or using trap points/derailers) to prevent unauthorized lateral entry[cite: 29]",
      C: "Installing side barrier fences along high-speed tracks[cite: 29]",
      D: "Shielding track circuits against electromagnetic interference[cite: 29]"
    },
    hintAr: "الحماية الجانبية تُقفل النقاط في الاتجاه البعيد عن المسار أو تستخدم مُخرِجاً.[cite: 29]",
    hintEn: "Flank protection locks points away from the set route or uses a derailer.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "أي مما يلي ليس طريقة معترفاً بها لتوفير الحماية الجانبية؟[cite: 29]",
    questionEn: "Which of the following is NOT a recognized method of providing flank protection?[cite: 29]",
    optionsAr: {
      A: "قفل نقاط الجناح في وضع يحوّل الحركات الجانبية بعيداً[cite: 29]",
      B: "استخدام نقطة التقاط / مُخرِج لإخراج المركبات المنطلقة قبل أن تعتدي على الخط الرئيسي[cite: 29]",
      C: "إبقاء إشارات الجناح الحامية مقفولة على الأحمر[cite: 29]",
      D: "زيادة جهد جر القطار أثناء مغادرة الرصيف[cite: 29]"
    },
    optionsEn: {
      A: "Locking flank points in a position that diverts side movements away[cite: 29]",
      B: "Using a catch point / derailer to derail runaway vehicles before they foul the main line[cite: 29]",
      C: "Holding protecting flank signals locked at Red[cite: 29]",
      D: "Increasing train traction voltage during platform departure[cite: 29]"
    },
    hintAr: "الحماية الجانبية إجراء تعشيق على النقاط والإشارات، لا علاقة لها بجهد الجر.[cite: 29]",
    hintEn: "Flank protection is an interlocking measure on points and signals, not a traction voltage change.[cite: 29]",
    answer: "D"
  },
  {
    questionAr: "يتم إعداد المسار R1 (من الإشارة A إلى المسار 1). يتصل خط فرعي بالمسار 1 عبر نقطة التحويل P3، التي يمكن أن تكون طبيعية (الخط الفرعي معزول بالمُخرِج) أو معكوسة (الخط الفرعي مفتوح على المسار 1). ما الوضع الذي يجب قفل P3 عليه من أجل المسار R1؟[cite: 29]",
    questionEn: "Route R1 (Signal A to Track 1) is being established. A siding connects to Track 1 via Point P3. Point P3 can be Normal (siding isolated by derailer) or Reverse (siding open to Track 1). What position must P3 be locked in for Route R1?[cite: 29]",
    optionsAr: {
      A: "P3 معكوسة، للسماح لحركة الخط الفرعي بالدخول إلى R1[cite: 29]",
      B: "P3 طبيعية، لعزل الخط الفرعي ومنع الاعتداء الجانبي[cite: 29]",
      C: "P3 حرة (غير مقفولة)[cite: 29]",
      D: "P3 تتبدل باستمرار[cite: 29]"
    },
    optionsEn: {
      A: "P3 Reverse, to allow siding traffic onto R1[cite: 29]",
      B: "P3 Normal, to isolate the siding and prevent flank intrusion[cite: 29]",
      C: "P3 Free (unlocked)[cite: 29]",
      D: "P3 toggling continuously[cite: 29]"
    },
    hintAr: "لحماية المسار من الجانب، يُقفل جناح الخط الفرعي في الوضع الذي يعزله.[cite: 29]",
    hintEn: "To protect the route from the side, the siding point is locked in the position that isolates it.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "ما استخدام 'المُخرِج' (Derailer / Trap Point) في ساحات المحطات؟[cite: 29]",
    questionEn: "What is a 'Derailer' (Trap Point) used for in station yards?[cite: 29]",
    optionsAr: {
      A: "إخراج مركبة غير مصرح بها أو منطلقة من خط فرعي عمداً قبل أن تصطدم بقطارات على المسار الرئيسي[cite: 29]",
      B: "إخراج القطارات عالية السرعة إذا وصلت متأخرة[cite: 29]",
      C: "نقل القطارات بين مسارات الخط الرئيسي بسرعة 300 كم/ساعة[cite: 29]",
      D: "قياس وزن محاور العجلات[cite: 29]"
    },
    optionsEn: {
      A: "To intentionally derail an unauthorized or runaway vehicle from a siding before it can collide with trains on the main route[cite: 29]",
      B: "To derail high-speed trains if they arrive late[cite: 29]",
      C: "To switch trains between main line tracks at 300 km/h[cite: 29]",
      D: "To measure wheel axle weight[cite: 29]"
    },
    hintAr: "المُخرِج يضحّي بالمركبة الشاردة في الخط الفرعي لينقذ الخط الرئيسي.[cite: 29]",
    hintEn: "The derailer sacrifices the runaway vehicle on the siding to save the main line.[cite: 29]",
    answer: "A"
  },
  {
    questionAr: "في جدول القفل، إذا كان المسار R1 يتطلب P1 طبيعية والمسار R2 يتطلب P1 معكوسة، فأي نوع من التعارض بين R1 و R2؟[cite: 29]",
    questionEn: "In a locking table, if Route R1 requires Point P1 Normal and Route R2 requires Point P1 Reverse, what type of conflict exists between R1 and R2?[cite: 29]",
    optionsAr: {
      A: "تعارض أمامي[cite: 29]",
      B: "تعارض نقطة واحدة بوضعين مختلفين[cite: 29]",
      C: "تعارض تغطية[cite: 29]",
      D: "تعارض تقاطع[cite: 29]"
    },
    optionsEn: {
      A: "Head-on conflict[cite: 29]",
      B: "Same point, different position conflict[cite: 29]",
      C: "Overlap conflict[cite: 29]",
      D: "Crossing conflict[cite: 29]"
    },
    hintAr: "المساران يتقاسمان نقطة التحويل نفسها لكن بوضعين متضادين.[cite: 29]",
    hintEn: "Both routes need the same point but in opposite positions.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "ما المسافة التي يجب إثبات خلوّها خلف إشارة التوقف قبل إظهار إشارة الدخول؟[cite: 29]",
    questionEn: "What distance must be proved clear behind a stop signal before the entrance signal can be cleared?[cite: 29]",
    optionsAr: {
      A: "طول رصيف المحطة فقط[cite: 29]",
      B: "قطاعات مسار المسار نفسه بالإضافة إلى مسافة التغطية[cite: 29]",
      C: "خمسة أمتار بالضبط بعد عمود الإشارة[cite: 29]",
      D: "لا حاجة لإثبات خلو أي مسافة خلف إشارة التوقف[cite: 29]"
    },
    optionsEn: {
      A: "The length of the station platform only[cite: 29]",
      B: "The route track sections PLUS the overlap distance[cite: 29]",
      C: "Exactly 5 meters beyond the signal post[cite: 29]",
      D: "No distance behind the stop signal needs to be clear[cite: 29]"
    },
    hintAr: "الفحص يشمل المسار كاملاً ثم التغطية بعده.[cite: 29]",
    hintEn: "The check covers the whole route and then the overlap beyond it.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "لماذا يجب أن يبقى قطاع التغطية مقفولاً ما دامت الإشارة مُظهِرة؟[cite: 29]",
    questionEn: "Why must the overlap track section remain locked while a signal is clear?[cite: 29]",
    optionsAr: {
      A: "لمنع أي مسار آخر من استخدام قطاع التغطية هذا كجزء من طريقه[cite: 29]",
      B: "لتوفير الطاقة الكهربائية في مرحلات المسار[cite: 29]",
      C: "لمنع تحول إشارة الدخول إلى الأصفر[cite: 29]",
      D: "للسماح بالفحص اليدوي للمسار أثناء مرور القطار[cite: 29]"
    },
    optionsEn: {
      A: "To prevent another route from using that overlap track as part of its path[cite: 29]",
      B: "To conserve electrical power in track relays[cite: 29]",
      C: "To prevent the entrance signal from turning yellow[cite: 29]",
      D: "To allow manual track inspection during train passage[cite: 29]"
    },
    hintAr: "التغطية يجب أن تكون خالية ومحمية من أي مسار آخر أثناء سريان المسار.[cite: 29]",
    hintEn: "The overlap must stay clear and protected from other routes while the route is active.[cite: 29]",
    answer: "A"
  },
  {
    questionAr: "إذا اقترب قطار من إشارة توقف بسرعة v = 50 كم/ساعة (13.89 م/ث) مع تباطؤ a = 0.7 م/ث²، فما مسافة التوقف عند التجاوز؟[cite: 29]",
    questionEn: "If a train approaches a stop signal at v = 50 km/h (13.89 m/s) with deceleration a = 0.7 m/s², what is the stopping distance overrun?[cite: 29]",
    optionsAr: {
      A: "49.6 م[cite: 29]",
      B: "88.2 م[cite: 29]",
      C: "137.8 م[cite: 29]",
      D: "180.5 م[cite: 29]"
    },
    optionsEn: {
      A: "49.6 m[cite: 29]",
      B: "88.2 m[cite: 29]",
      C: "137.8 m[cite: 29]",
      D: "180.5 m[cite: 29]"
    },
    hintAr: "d = v² / 2a = 13.89² / 1.4.[cite: 29]",
    hintEn: "d = v² / 2a = 13.89² / 1.4.[cite: 29]",
    answer: "C"
  },
  {
    questionAr: "ماذا يحدث إذا كشف قطاع مسار داخل قطاع التغطية انشغالاً بينما إشارة الدخول مُظهِرة؟[cite: 29]",
    questionEn: "What happens if a track circuit inside an overlap section detects an occupancy while the entrance signal is cleared?[cite: 29]",
    optionsAr: {
      A: "تعود إشارة الدخول فوراً إلى الأحمر (خطر)[cite: 29]",
      B: "تبقى إشارة الدخول خضراء[cite: 29]",
      C: "تنعكس ماكينة نقطة التحويل داخل المسار تلقائياً[cite: 29]",
      D: "تُغلق لوحة المرسل[cite: 29]"
    },
    optionsEn: {
      A: "The entrance signal immediately reverts to Red (Danger)[cite: 29]",
      B: "The entrance signal remains Green[cite: 29]",
      C: "The point machine in the route reverses automatically[cite: 29]",
      D: "The dispatcher panel shuts down[cite: 29]"
    },
    hintAr: "فقدان شرط خلو التغطية يُسقط الإشارة إلى الخطر فوراً.[cite: 29]",
    hintEn: "Losing the clear-overlap condition drops the signal to danger immediately.[cite: 29]",
    answer: "A"
  },
  {
    questionAr: "ما هو 'تعارض التقاطع' (Crossing Conflict) في تصميم التعشيق؟[cite: 29]",
    questionEn: "What is a 'Crossing Conflict' in interlocking design?[cite: 29]",
    optionsAr: {
      A: "مساران يدخلان رصيف المحطة نفسه من طرفين متقابلين[cite: 29]",
      B: "مساران تتقاطع مساراتهما فيزيائياً عند تقاطع ماسي أو وصلة مسطحة[cite: 29]",
      C: "قطاران يسيران بالتوازي على خط مزدوج[cite: 29]",
      D: "ماكينة نقطة تحويل تغيّر وضعها تحت قطار[cite: 29]"
    },
    optionsEn: {
      A: "Two routes entering the same station platform from opposite ends[cite: 29]",
      B: "Two routes whose paths physically cross each other at a diamond crossing or flat junction[cite: 29]",
      C: "Two trains running in parallel on double tracks[cite: 29]",
      D: "A point machine changing position under a train[cite: 29]"
    },
    hintAr: "التعارض هنا هندسي: المساران يتقاطعان فعلياً في نقطة واحدة.[cite: 29]",
    hintEn: "This conflict is geometric: the two paths actually cross at one point.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "نقطة التحويل P4 تتصل بالمسار 2 وليس لها اتصال مادي بالمسار R1 (A إلى المسار 1). ما شرط القفل على P4 عندما يكون R1 مُعداً؟[cite: 29]",
    questionEn: "Point P4 connects to Track 2 and has no physical connection to Route R1 (A to Track 1). What is the locking condition for P4 when R1 is set?[cite: 29]",
    optionsAr: {
      A: "يجب قفلها في الوضع الطبيعي[cite: 29]",
      B: "يجب قفلها في الوضع المعكوس[cite: 29]",
      C: "حرة (غير مقفولة / لا تأثير لها على R1)[cite: 29]",
      D: "يجب مراقبتها باستمرار بواسطة الإشارة A[cite: 29]"
    },
    optionsEn: {
      A: "Must be locked Normal[cite: 29]",
      B: "Must be locked Reverse[cite: 29]",
      C: "Free (unlocked / no effect on R1)[cite: 29]",
      D: "Must be continuously monitored by signal A[cite: 29]"
    },
    hintAr: "ما لا يشترك في المسار ولا يؤثر عليه لا يُقفل من أجله.[cite: 29]",
    hintEn: "A point that neither forms part of the route nor affects it is not locked for it.[cite: 29]",
    answer: "C"
  },
  {
    questionAr: "ما الغرض من 'قفل الاقتراب' (Approach Locking)؟[cite: 29]",
    questionEn: "What is the purpose of 'Approach Locking'?[cite: 29]",
    optionsAr: {
      A: "قفل نقاط التحويل عندما يكون القطار على بعد 100 كم[cite: 29]",
      B: "منع المرسل من فك قفل مسار لحظياً أمام قطار مقترب قد لا يتمكن من التوقف في الوقت المناسب[cite: 29]",
      C: "منع القطارات من الاقتراب من أرصفة المحطات[cite: 29]",
      D: "قفل أبواب القطار قبل المغادرة[cite: 29]"
    },
    optionsEn: {
      A: "To lock points when a train is 100 km away[cite: 29]",
      B: "To prevent a signaller from instantaneously unlocking a route in front of an approaching train that may be unable to stop in time[cite: 29]",
      C: "To prevent trains from approaching station platforms[cite: 29]",
      D: "To lock train doors before departure[cite: 29]"
    },
    hintAr: "قفل الاقتراب يحمي القطار المقترب من إلغاء المسار فجأة أمامه.[cite: 29]",
    hintEn: "Approach locking protects an approaching train from having its route cancelled suddenly.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "إذا كان تجاوز القطار محسوباً عند v = 20 كم/ساعة مع تباطؤ a = 0.7 م/ث²، فما أقل طول تغطية؟[cite: 29]",
    questionEn: "If a train overrun is calculated at v = 20 km/h with deceleration a = 0.7 m/s², what is the minimum overlap?[cite: 29]",
    optionsAr: {
      A: "15.4 م[cite: 29]",
      B: "22.0 م[cite: 29]",
      C: "33.5 م[cite: 29]",
      D: "49.6 م[cite: 29]"
    },
    optionsEn: {
      A: "15.4 m[cite: 29]",
      B: "22.0 m[cite: 29]",
      C: "33.5 m[cite: 29]",
      D: "49.6 m[cite: 29]"
    },
    hintAr: "20 كم/ساعة = 5.56 م/ث، و 5.56² / 1.4 = 22.0 م.[cite: 29]",
    hintEn: "20 km/h is 5.56 m/s, and 5.56² / 1.4 = 22.0 m.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "في نموذج المحطة، طُلب المسار R2 (A إلى المسار 2) والمسار R4 (B إلى المسار 2) معاً. ما الخطر الذي يحدث إذا أُظهرت الإشارتان؟[cite: 29]",
    questionEn: "In a station model, Route R2 (A to Track 2) and Route R4 (B to Track 2) are both requested. What hazard occurs if both signals are cleared?[cite: 29]",
    optionsAr: {
      A: "تصادم خلفي[cite: 29]",
      B: "تصادم أمامي على المسار 2[cite: 29]",
      C: "اصطدام جانبي عند نقطة التحويل P1[cite: 29]",
      D: "انحراف عند نقطة التحويل P3[cite: 29]"
    },
    optionsEn: {
      A: "Rear-end collision[cite: 29]",
      B: "Head-on collision on Track 2[cite: 29]",
      C: "Flank hit at Point P1[cite: 29]",
      D: "Derailment at Point P3[cite: 29]"
    },
    hintAr: "المساران يدخلان المسار 2 من طرفين متقابلين، فالتعارض أمامي.[cite: 29]",
    hintEn: "Both routes enter Track 2 from opposite ends, so the conflict is head-on.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "أي عامل يزيد مباشرةً طول التغطية النظري المطلوب؟[cite: 29]",
    questionEn: "Which factor directly increases the required theoretical overlap length?[cite: 29]",
    optionsAr: {
      A: "سرعة أعلى للقطار عند تجاوز الإشارة[cite: 29]",
      B: "معدل تباطؤ خدمة أقل[cite: 29]",
      C: "انحدار هابط للمسار (يقلل التباطؤ الفعّال)[cite: 29]",
      D: "كل ما سبق[cite: 29]"
    },
    optionsEn: {
      A: "Higher train speed at signal pass[cite: 29]",
      B: "Lower service braking deceleration rate[cite: 29]",
      C: "Downhill track gradient (reducing effective deceleration)[cite: 29]",
      D: "All of the above[cite: 29]"
    },
    hintAr: "طول التغطية = v²/2a: سرعة أعلى أو تباطؤ أقل أو ميل هابط كلها تزيده.[cite: 29]",
    hintEn: "Overlap = v²/2a: higher speed, lower deceleration or a downhill gradient all increase it.[cite: 29]",
    answer: "D"
  },
  {
    questionAr: "ما المعادلة التي تحكم مدة مؤقت قفل الاقتراب t لسرعة اقتراب قصوى v (م/ث) وتباطؤ a = 0.7 م/ث²، مع زمن رد فعل للسائق 3 ثوانٍ؟[cite: 29]",
    questionEn: "What formula governs the approach locking timer duration t for a maximum approach speed v (m/s) and deceleration a = 0.7 m/s², including a 3-second driver reaction time?[cite: 29]",
    optionsAr: {
      A: "t = v · a + 3[cite: 29]",
      B: "t = (v / a) + 3[cite: 29]",
      C: "t = (v² / 2a) + 3[cite: 29]",
      D: "t = (a / v) - 3[cite: 29]"
    },
    optionsEn: {
      A: "t = v · a + 3[cite: 29]",
      B: "t = (v / a) + 3[cite: 29]",
      C: "t = (v² / 2a) + 3[cite: 29]",
      D: "t = (a / v) - 3[cite: 29]"
    },
    hintAr: "زمن الوصول إلى السكون = v/a، ويُضاف إليه زمن رد الفعل.[cite: 29]",
    hintEn: "Time to bring the train to rest is v/a, and the reaction time is added to it.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "لسرعة اقتراب v = 120 كم/ساعة (33.33 م/ث) وتباطؤ a = 0.7 م/ث²، ما مدة مؤقت قفل الاقتراب t المطلوبة (بما فيها 3 ثوانٍ لرد الفعل)؟[cite: 29]",
    questionEn: "For an approach speed of v = 120 km/h (33.33 m/s) and deceleration a = 0.7 m/s², what is the required approach locking timer duration t (including 3 s reaction time)?[cite: 29]",
    optionsAr: {
      A: "26.8 ث[cite: 29]",
      B: "38.2 ث[cite: 29]",
      C: "50.6 ث[cite: 29]",
      D: "65.4 ث[cite: 29]"
    },
    optionsEn: {
      A: "26.8 s[cite: 29]",
      B: "38.2 s[cite: 29]",
      C: "50.6 s[cite: 29]",
      D: "65.4 s[cite: 29]"
    },
    hintAr: "t = (33.33 / 0.7) + 3 = 47.6 + 3 = 50.6 ث.[cite: 29]",
    hintEn: "t = (33.33 / 0.7) + 3 = 47.6 + 3 = 50.6 s.[cite: 29]",
    answer: "C"
  },
  {
    questionAr: "لسرعة اقتراب v = 60 كم/ساعة (16.67 م/ث) مع a = 0.7 م/ث²، ما مدة مؤقت قفل الاقتراب t؟[cite: 29]",
    questionEn: "For an approach speed of v = 60 km/h (16.67 m/s) with a = 0.7 m/s², what is the approach locking timer duration t?[cite: 29]",
    optionsAr: {
      A: "16.8 ث[cite: 29]",
      B: "26.8 ث[cite: 29]",
      C: "35.0 ث[cite: 29]",
      D: "42.8 ث[cite: 29]"
    },
    optionsEn: {
      A: "16.8 s[cite: 29]",
      B: "26.8 s[cite: 29]",
      C: "35.0 s[cite: 29]",
      D: "42.8 s[cite: 29]"
    },
    hintAr: "t = (16.67 / 0.7) + 3 = 23.8 + 3 = 26.8 ث.[cite: 29]",
    hintEn: "t = (16.67 / 0.7) + 3 = 23.8 + 3 = 26.8 s.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "لسرعة اقتراب v = 100 كم/ساعة (27.78 م/ث) مع a = 0.7 م/ث²، ما مدة مؤقت قفل الاقتراب t؟[cite: 29]",
    questionEn: "For an approach speed of v = 100 km/h (27.78 m/s) with a = 0.7 m/s², what is the approach locking timer duration t?[cite: 29]",
    optionsAr: {
      A: "30.5 ث[cite: 29]",
      B: "42.7 ث[cite: 29]",
      C: "52.1 ث[cite: 29]",
      D: "60.0 ث[cite: 29]"
    },
    optionsEn: {
      A: "30.5 s[cite: 29]",
      B: "42.7 s[cite: 29]",
      C: "52.1 s[cite: 29]",
      D: "60.0 s[cite: 29]"
    },
    hintAr: "t = (27.78 / 0.7) + 3 = 39.7 + 3 = 42.7 ث.[cite: 29]",
    hintEn: "t = (27.78 / 0.7) + 3 = 39.7 + 3 = 42.7 s.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "إذا ألغى المرسل إشارة مُظهِرة بينما لا يوجد قطار في قطاع الاقتراب، فمتى يُحرَّر المسار؟[cite: 29]",
    questionEn: "If a signaller cancels a cleared signal when NO train is present in the approach section, when is the route released?[cite: 29]",
    optionsAr: {
      A: "فوراً[cite: 29]",
      B: "بعد تأخير ثابت مدته 5 دقائق[cite: 29]",
      C: "فقط بعد إعادة ضبط يدوية من فني[cite: 29]",
      D: "بعد 50.6 ثانية[cite: 29]"
    },
    optionsEn: {
      A: "Immediately[cite: 29]",
      B: "After a 5-minute fixed delay[cite: 29]",
      C: "Only after manual technician reset[cite: 29]",
      D: "After 50.6 seconds[cite: 29]"
    },
    hintAr: "لا يوجد قطار مقترب يستدعي تأخيراً، فالتحرير فوري.[cite: 29]",
    hintEn: "With no approaching train to protect, the release is immediate.[cite: 29]",
    answer: "A"
  },
  {
    questionAr: "إذا ألغى المرسل إشارة مُظهِرة بينما يوجد قطار مكتشف في قطاع الاقتراب، كيف يُحرَّر المسار بأمان؟[cite: 29]",
    questionEn: "If a signaller cancels a cleared signal while a train IS detected in the approach section, how is the route released safely?[cite: 29]",
    optionsAr: {
      A: "فوراً بمجرد الضغط على الزر[cite: 29]",
      B: "بعد انتهاء مؤقت الاقتراب أو عندما تؤكد دوائر المسار توقف القطار توقفاً كاملاً[cite: 29]",
      C: "يُقفل المسار نهائياً ولا يمكن تحريره[cite: 29]",
      D: "تُفتح نقاط التحويل فوراً بينما تتحول الإشارة إلى الأحمر[cite: 29]"
    },
    optionsEn: {
      A: "Immediately upon button press[cite: 29]",
      B: "After the approach timer expires OR when track circuits confirm the train has come to a complete stop[cite: 29]",
      C: "Route is permanently locked and cannot be released[cite: 29]",
      D: "Points are unlocked instantly while signal turns red[cite: 29]"
    },
    hintAr: "التحرير ينتظر إما نهاية المؤقت أو إثبات توقف القطار.[cite: 29]",
    hintEn: "Release waits either for the timer to expire or for proof that the train has stopped.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "ما هو 'التحرير القطاعي للمسار' (Sectional Route Release)؟[cite: 29]",
    questionEn: "What is 'Sectional Route Release' (Sequential Release)?[cite: 29]",
    optionsAr: {
      A: "تحرير كل قطاعات المسار دفعة واحدة قبل دخول القطار[cite: 29]",
      B: "تحرير قطاعات المسار واحداً بعد الآخر بمجرد خروج مؤخرة القطار من كل قطاع[cite: 29]",
      C: "تحرير لمبة إشارة الخروج فقط[cite: 29]",
      D: "تحرير نقاط التحويل بينما القطار فوقها[cite: 29]"
    },
    optionsEn: {
      A: "Releasing all route sections at once before the train enters[cite: 29]",
      B: "Releasing individual track sections one by one as the rear of the train clears each section[cite: 29]",
      C: "Releasing only the exit signal lamp[cite: 29]",
      D: "Releasing points while the train is on top of them[cite: 29]"
    },
    hintAr: "كل قطاع يُحرَّر بمجرد خروج مؤخرة القطار منه، لا كل المسار مرة واحدة.[cite: 29]",
    hintEn: "Each section releases as soon as the train's rear clears it, rather than the whole route at once.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "يتكون المسار R1 من القطاع 1 (نقاط P1، طوله 80 م) والقطاع 2 (المسار 1، طوله 400 م). يمر قطار طوله 200 م عبر R1 بسرعة ثابتة v = 60 كم/ساعة (16.67 م/ث). بعد كم ثانية من دخول مقدمة القطار إلى القطاع 1 يُحرَّر القطاع 1 (P1)؟[cite: 29]",
    questionEn: "Route R1 consists of Section 1 (Points P1, length = 80 m) and Section 2 (Track 1, length = 400 m). A 200 m long train runs through R1 at a constant speed of v = 60 km/h (16.67 m/s). How many seconds after the front of the train enters Section 1 is Section 1 (P1) released?[cite: 29]",
    optionsAr: {
      A: "4.8 ث[cite: 29]",
      B: "12.0 ث[cite: 29]",
      C: "16.8 ث[cite: 29]",
      D: "40.8 ث[cite: 29]"
    },
    optionsEn: {
      A: "4.8 s[cite: 29]",
      B: "12.0 s[cite: 29]",
      C: "16.8 s[cite: 29]",
      D: "40.8 s[cite: 29]"
    },
    hintAr: "يُحرَّر القطاع عندما تقطع المؤخرة طول القطاع: (80 + 200) / 16.67 = 16.8 ث.[cite: 29]",
    hintEn: "The section releases when the rear clears it: (80 + 200) / 16.67 = 16.8 s.[cite: 29]",
    answer: "C"
  },
  {
    questionAr: "في السيناريو نفسه (قطاع P1 = 80 م، المسار 1 = 400 م، القطار = 200 م، v = 60 كم/ساعة = 16.67 م/ث)، متى يُحرَّر المسار كاملاً (القطاع 2)؟[cite: 29]",
    questionEn: "In the same scenario (P1 section = 80 m, Track 1 = 400 m, Train = 200 m, v = 60 km/h = 16.67 m/s), when is the whole route (Section 2) fully released?[cite: 29]",
    optionsAr: {
      A: "16.8 ث[cite: 29]",
      B: "28.8 ث[cite: 29]",
      C: "40.8 ث[cite: 29]",
      D: "52.0 ث[cite: 29]"
    },
    optionsEn: {
      A: "16.8 s[cite: 29]",
      B: "28.8 s[cite: 29]",
      C: "40.8 s[cite: 29]",
      D: "52.0 s[cite: 29]"
    },
    hintAr: "المسافة الكلية = 80 + 400 + 200 = 680 م، والزمن = 680 / 16.67 = 40.8 ث.[cite: 29]",
    hintEn: "Total distance = 80 + 400 + 200 = 680 m, so time = 680 / 16.67 = 40.8 s.[cite: 29]",
    answer: "C"
  },
  {
    questionAr: "باستخدام التحرير القطاعي بدلاً من تحرير المسار كاملاً في السيناريو السابق، بكم ثانية تُتاح نقطة التحويل P1 مبكراً لإعداد مسار آخر؟[cite: 29]",
    questionEn: "By using Sectional Release instead of Whole Route Release in the above scenario, how many seconds earlier is Point P1 available for setting another route?[cite: 29]",
    optionsAr: {
      A: "12.0 ث[cite: 29]",
      B: "16.8 ث[cite: 29]",
      C: "24.0 ث[cite: 29]",
      D: "40.8 ث[cite: 29]"
    },
    optionsEn: {
      A: "12.0 s[cite: 29]",
      B: "16.8 s[cite: 29]",
      C: "24.0 s[cite: 29]",
      D: "40.8 s[cite: 29]"
    },
    hintAr: "الفرق بين زمن تحرير المسار كاملاً (40.8 ث) وتحرير القطاع الأول (16.8 ث) = 24.0 ث.[cite: 29]",
    hintEn: "The difference between whole-route release (40.8 s) and first-section release (16.8 s) is 24.0 s.[cite: 29]",
    answer: "C"
  }
];
const stage7 = [
  {
    questionAr: "يتكون المسار R1 من القطاع 1 (P1 = 100 م) والقطاع 2 (المسار 1 = 500 م). يمر قطار طوله 150 م بسرعة v = 72 كم/ساعة (20 م/ث). متى يُحرَّر القطاع 1؟[cite: 29]",
    questionEn: "Route R1 has Section 1 (P1 = 100 m) and Section 2 (Track 1 = 500 m). A 150 m train runs at v = 72 km/h (20 m/s). When is Section 1 released?[cite: 29]",
    optionsAr: {
      A: "7.5 ث[cite: 29]",
      B: "12.5 ث[cite: 29]",
      C: "25.0 ث[cite: 29]",
      D: "37.5 ث[cite: 29]"
    },
    optionsEn: {
      A: "7.5 s[cite: 29]",
      B: "12.5 s[cite: 29]",
      C: "25.0 s[cite: 29]",
      D: "37.5 s[cite: 29]"
    },
    hintAr: "(100 + 150) / 20 = 12.5 ث.[cite: 29]",
    hintEn: "(100 + 150) / 20 = 12.5 s.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "في سيناريو السؤال السابق (القطاع 1 = 100 م، القطاع 2 = 500 م، القطار = 150 م، v = 20 م/ث)، متى يُحرَّر المسار كاملاً؟[cite: 29]",
    questionEn: "In the scenario of the previous question (Section 1 = 100 m, Section 2 = 500 m, Train = 150 m, v = 20 m/s), when is the whole route released?[cite: 29]",
    optionsAr: {
      A: "12.5 ث[cite: 29]",
      B: "25.0 ث[cite: 29]",
      C: "37.5 ث[cite: 29]",
      D: "45.0 ث[cite: 29]"
    },
    optionsEn: {
      A: "12.5 s[cite: 29]",
      B: "25.0 s[cite: 29]",
      C: "37.5 s[cite: 29]",
      D: "45.0 s[cite: 29]"
    },
    hintAr: "(100 + 500 + 150) / 20 = 37.5 ث.[cite: 29]",
    hintEn: "(100 + 500 + 150) / 20 = 37.5 s.[cite: 29]",
    answer: "C"
  },
  {
    questionAr: "ما الفائدة الأساسية للتحرير القطاعي للمسار في ساحات المحطات ذات الكثافة العالية؟[cite: 29]",
    questionEn: "What is the primary benefit of sectional route release in high-density railway station yards?[cite: 29]",
    optionsAr: {
      A: "يزيد سعة الوصلات بشكل ملحوظ بالسماح باستخدام النقاط المحرَّرة لحركات قطارات أخرى في وقت أبكر[cite: 29]",
      B: "يقلل استهلاك القطار للوقود بنسبة 50%[cite: 29]",
      C: "يستغني عن الحاجة لصيانة دوائر المسار[cite: 29]",
      D: "يلغي الحاجة إلى مظاهر الإشارة الحمراء[cite: 29]"
    },
    optionsEn: {
      A: "It significantly increases junction capacity by allowing freed points to be used for other train movements sooner[cite: 29]",
      B: "It reduces train fuel consumption by 50%[cite: 29]",
      C: "It bypasses the need for track circuit maintenance[cite: 29]",
      D: "It eliminates the need for red signal aspects[cite: 29]"
    },
    hintAr: "الفائدة تشغيلية: نقاط تُتاح أبكر تعني مسارات أكثر في الساعة.[cite: 29]",
    hintEn: "The benefit is operational: points freed sooner mean more routes per hour.[cite: 29]",
    answer: "A"
  },
  {
    questionAr: "ما هو 'التحرير الطارئ للمسار' (Emergency Route Release)؟[cite: 29]",
    questionEn: "What is 'Emergency Route Release'?[cite: 29]",
    optionsAr: {
      A: "تحرير تلقائي لنقاط التحويل بينما يمر قطار فوقها بسرعة 200 كم/ساعة[cite: 29]",
      B: "عملية يدوية خاصة بتأخيرات سلامة وتسجيل تدقيق، تُستخدم لتحرير مسار معلَّق عندما يفشل منطق التحرير العادي[cite: 29]",
      C: "إيقاف التغذية الكهربائية عن المحطة[cite: 29]",
      D: "فتح بوابات تذاكر المحطة أثناء الحرائق[cite: 29]"
    },
    optionsEn: {
      A: "Automatic release of points while a train is running over them at 200 km/h[cite: 29]",
      B: "A special manual operation with safety delays and audit logging used to release a stuck route when normal release logic fails[cite: 29]",
      C: "Turning off electrical power to the station[cite: 29]",
      D: "Opening station ticket gates during fires[cite: 29]"
    },
    hintAr: "التحرير الطارئ إجراء يدوي محكوم بتأخير وتسجيل، لا تحرير تلقائي.[cite: 29]",
    hintEn: "Emergency release is a controlled manual procedure with delay and logging, never automatic.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "ما نتيجة حدوث 'فشل خطر' (Dangerous Failure) في منطق تحرير المسار؟[cite: 29]",
    questionEn: "What is the consequence of a 'Dangerous Failure' in route release logic?[cite: 29]",
    optionsAr: {
      A: "يبقى المسار مقفولاً بأمان، مما يسبب تأخيرات للقطارات[cite: 29]",
      B: "تُحرَّر نقاط التحويل أو قطاعات المسار قبل موعدها بينما يمر القطار، مما قد يسبب انحرافاً أو تصادماً[cite: 29]",
      C: "تنطفئ لمبة الإشارة بأمان[cite: 29]",
      D: "يسجل إنذار تشخيصي رسالة تحذير[cite: 29]"
    },
    optionsEn: {
      A: "A route remains safely locked, causing train delays[cite: 29]",
      B: "Points or route sections release prematurely while a train is passing, potentially causing derailment or collision[cite: 29]",
      C: "A signal lamp turns off safely[cite: 29]",
      D: "A diagnostic alarm logs a warning message[cite: 29]"
    },
    hintAr: "الفشل الخطر يعني فقدان الحماية في اللحظة الحرجة، لا مجرد تأخير.[cite: 29]",
    hintEn: "A dangerous failure means protection is lost at the critical moment, not merely a delay.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "ما هو 'مبدأ الدائرة المغلقة' (Closed-Circuit Principle) في تصميم الإشارات الآمنة من الفشل؟[cite: 29]",
    questionEn: "What is the 'Closed-Circuit Principle' in fail-safe signaling design?[cite: 29]",
    optionsAr: {
      A: "الاحتفاظ بكل لوحات الدوائر الإلكترونية داخل أغلفة معدنية محكمة[cite: 29]",
      B: "تصميم الدوائر بحيث تكون كل شروط السلامة مغذّاة/مغلقة على التوالي لإظهار الإشارة، فأي قطع في الدائرة أو سلك يسقط الإشارة إلى الأحمر[cite: 29]",
      C: "توصيل طاقة البطارية بالأرضي عند الأعطال[cite: 29]",
      D: "تشغيل القطارات في حلقة مسار دائرية مستمرة[cite: 29]"
    },
    optionsEn: {
      A: "Keeping all electronic circuit boards inside sealed metal enclosures[cite: 29]",
      B: "Designing circuits such that all safety conditions must be energized/closed in series to clear a signal; any open circuit or wire break drops the signal to Red[cite: 29]",
      C: "Short-circuiting battery power to ground during faults[cite: 29]",
      D: "Running trains in a continuous circular loop track[cite: 29]"
    },
    hintAr: "كل الشروط على التوالي؛ انقطاع أي سلك يقطع التيار ويُسقط الإشارة.[cite: 29]",
    hintEn: "All conditions sit in series; a break anywhere removes the current and drops the signal.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "في دائرة إظهار إشارة آمنة من الفشل، تُوصل أربعة شروط على التوالي: المسار خالٍ، النقاط مقفولة، لا تعارض، اللمبة مُثبتة. ما المظهر المعروض إذا انقطع سلك مدخل 'النقاط مقفولة'؟[cite: 29]",
    questionEn: "In a fail-safe signal clear circuit, four conditions are connected in series: Track Clear, Points Locked, No Conflict, Lamp Proved. What aspect is displayed if a wire breaks on the Points Locked input?[cite: 29]",
    optionsAr: {
      A: "أخضر (المرور مسموح)[cite: 29]",
      B: "أصفر (تحذير)[cite: 29]",
      C: "أحمر (توقف / آمن من الفشل)[cite: 29]",
      D: "أخضر وامض[cite: 29]"
    },
    optionsEn: {
      A: "Green (Proceed)[cite: 29]",
      B: "Yellow (Caution)[cite: 29]",
      C: "Red (Stop / Fail-safe)[cite: 29]",
      D: "Flashing Green[cite: 29]"
    },
    hintAr: "انقطاع السلك يفتح الدائرة على التوالي، فيسقط المرحل والإشارة تصبح حمراء.[cite: 29]",
    hintEn: "A broken wire opens the series circuit, the relay drops, and the signal goes red.[cite: 29]",
    answer: "C"
  },
  {
    questionAr: "ما بنية التكرار التي تُعرف عادةً بـ'2 من 2' (2oo2) في التعشيق المعتمد على الحاسب (CBI)؟[cite: 29]",
    questionEn: "What redundancy architecture is commonly designated as '2-out-of-2' (2oo2) in Computer-Based Interlocking (CBI)?[cite: 29]",
    optionsAr: {
      A: "معالجان ينفذان المنطق بشكل مستقل؛ والمخرج صالح فقط إذا اتفق المعالجان بنسبة 100%[cite: 29]",
      B: "معالجان يعملان، لكن إذا فشل أحدهما يتولى الآخر المهمة دون فحص[cite: 29]",
      C: "معالج يتحكم في الإشارات والثاني في إضاءة المحطة[cite: 29]",
      D: "معالجان يعملان في أيام متبادلة فقط[cite: 29]"
    },
    optionsEn: {
      A: "Two processors execute logic independently; output is valid ONLY if both processors agree 100%[cite: 29]",
      B: "Two processors run, but if one fails the other takes over without checking[cite: 29]",
      C: "One processor controls signals and the second controls station lighting[cite: 29]",
      D: "Two processors operate only on alternating days[cite: 29]"
    },
    hintAr: "في 2oo2 لا مخرج إلا باتفاق القناتين، وهذا أمان عالٍ دون تحمّل للأعطال.[cite: 29]",
    hintEn: "In 2oo2 no output without agreement of both channels: high safety, but no fault tolerance.[cite: 29]",
    answer: "A"
  },
  {
    questionAr: "ماذا يحدث في نظام CBI ببنية 2oo2 إذا حسب المعالج A 'إظهار الإشارة' وحسب المعالج B 'رفض الإظهار (أحمر)' بسبب انقلاب بت في الذاكرة؟[cite: 29]",
    questionEn: "What happens in a 2oo2 CBI system if Processor A calculates 'Clear Signal' and Processor B calculates 'Refuse Signal (Red)' due to a memory bit flip?[cite: 29]",
    optionsAr: {
      A: "يتجاوز المعالج A المعالج B ويظهر الإشارة[cite: 29]",
      B: "يكتشف النظام عدم اتفاق القناتين فيُطلق إيقافاً آمناً يُسقط الإشارة إلى الأحمر[cite: 29]",
      C: "تومض الإشارة بالأصفر[cite: 29]",
      D: "يقرر النظام بإلقاء عملة[cite: 29]"
    },
    optionsEn: {
      A: "Processor A overrides Processor B and clears the signal[cite: 29]",
      B: "The system detects channel disagreement and triggers a safe shutdown, dropping the signal to Red[cite: 29]",
      C: "The signal flashes Yellow[cite: 29]",
      D: "The system flips a coin to decide[cite: 29]"
    },
    hintAr: "اختلاف القناتين يعني فشلاً مكتشفاً، والاستجابة الآمنة هي الإيقاف والإسقاط للأحمر.[cite: 29]",
    hintEn: "Channel disagreement is a detected fault, and the safe response is shutdown and a red aspect.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "ما الذي صُممت بنية '2 من 2 المزدوجة' (2oo2x2) لتحقيقه؟[cite: 29]",
    questionEn: "What is 'Double 2-out-of-2' (2oo2x2) architecture designed to achieve?[cite: 29]",
    optionsAr: {
      A: "سلامة وظيفية عالية مع توافر تشغيلي عالٍ (تحمّل للأعطال دون إيقاف آمن عند فشل عتاد منفرد)[cite: 29]",
      B: "أربعة أضعاف سرعة ساعة المعالج[cite: 29]",
      C: "تكلفة تصنيع عتاد أقل[cite: 29]",
      D: "إلغاء متطلبات اختبار البرمجيات[cite: 29]"
    },
    optionsEn: {
      A: "High safety integrity AND high operational availability (fault tolerance without safe shutdown on single hardware fault)[cite: 29]",
      B: "Four times the processor clock speed[cite: 29]",
      C: "Lower hardware manufacturing cost[cite: 29]",
      D: "Elimination of software testing requirements[cite: 29]"
    },
    hintAr: "2oo2 يعطي أماناً، وإضافة قناتين أخريين تعطي تحمّلاً للفشل مع الحفاظ على السلامة.[cite: 29]",
    hintEn: "2oo2 gives safety; adding a second pair adds fault tolerance while keeping it.[cite: 29]",
    answer: "A"
  },
  {
    questionAr: "ما مستوى سلامة الأمان (SIL) المطلوب لأنظمة التعشيق في السكك الحديدية وفق معايير CENELEC (EN 50126 و 50128 و 50129)؟[cite: 29]",
    questionEn: "What Safety Integrity Level (SIL) is required for railway interlocking systems under CENELEC standards (EN 50126, 50128, 50129)?[cite: 29]",
    optionsAr: {
      A: "SIL 1[cite: 29]",
      B: "SIL 2[cite: 29]",
      C: "SIL 3[cite: 29]",
      D: "SIL 4[cite: 29]"
    },
    optionsEn: {
      A: "SIL 1[cite: 29]",
      B: "SIL 2[cite: 29]",
      C: "SIL 3[cite: 29]",
      D: "SIL 4[cite: 29]"
    },
    hintAr: "التعشيق من أعلى مستويات السلامة في السكك الحديدية، أي SIL 4.[cite: 29]",
    hintEn: "Interlocking sits at the highest railway safety level, SIL 4.[cite: 29]",
    answer: "D"
  },
  {
    questionAr: "ما أقصى معدل مقبول للفشل الخطر في الساعة (THR) لنظام تعشيق سككي بمستوى SIL 4؟[cite: 29]",
    questionEn: "What is the maximum tolerable rate of dangerous failures per hour (THR) for a SIL 4 railway interlocking system?[cite: 29]",
    optionsAr: {
      A: "من 10⁻² إلى 10⁻³ فشل/ساعة[cite: 29]",
      B: "من 10⁻⁴ إلى 10⁻⁵ فشل/ساعة[cite: 29]",
      C: "من 10⁻⁶ إلى 10⁻⁷ فشل/ساعة[cite: 29]",
      D: "من 10⁻⁸ إلى 10⁻⁹ فشل/ساعة (أقل من 10⁻⁸/ساعة)[cite: 29]"
    },
    optionsEn: {
      A: "10⁻² to 10⁻³ failures/hour[cite: 29]",
      B: "10⁻⁴ to 10⁻⁵ failures/hour[cite: 29]",
      C: "10⁻⁶ to 10⁻⁷ failures/hour[cite: 29]",
      D: "10⁻⁸ to 10⁻⁹ failures/hour (< 10⁻⁸ / hour)[cite: 29]"
    },
    hintAr: "كل مستوى أعلى يقلل المعدل بمرتبة عشرية، وSIL 4 يصل إلى ما دون 10⁻⁸ في الساعة.[cite: 29]",
    hintEn: "Each level lowers the rate by an order of magnitude; SIL 4 goes below 10⁻⁸ per hour.[cite: 29]",
    answer: "D"
  },
  {
    questionAr: "قناة إلكترونية منفردة لها احتمال فشل خطر غير مكتشف P1 = 10⁻⁵ في الساعة. بافتراض قناتين متطابقتين مستقلتين تماماً في تكوين سلامة 2oo2 (بدون فشل بسبب مشترك)، ما الاحتمال المشترك للفشل الخطر P؟[cite: 29]",
    questionEn: "A single electronic channel has an undetected dangerous failure probability P1 = 10⁻⁵ per hour. Assuming two completely independent identical channels in a 2oo2 safety configuration (no common-cause failure), what is the combined probability of dangerous failure P?[cite: 29]",
    optionsAr: {
      A: "2 × 10⁻⁵ في الساعة[cite: 29]",
      B: "10⁻⁵ في الساعة[cite: 29]",
      C: "10⁻¹⁰ في الساعة[cite: 29]",
      D: "10⁻¹⁵ في الساعة[cite: 29]"
    },
    optionsEn: {
      A: "2 × 10⁻⁵ per hour[cite: 29]",
      B: "10⁻⁵ per hour[cite: 29]",
      C: "10⁻¹⁰ per hour[cite: 29]",
      D: "10⁻¹⁵ per hour[cite: 29]"
    },
    hintAr: "لقناتين مستقلتين تُضرب الاحتمالات: 10⁻⁵ × 10⁻⁵ = 10⁻¹⁰.[cite: 29]",
    hintEn: "For two independent channels the probabilities multiply: 10⁻⁵ × 10⁻⁵ = 10⁻¹⁰.[cite: 29]",
    answer: "C"
  },
  {
    questionAr: "بتقييم الحساب في السؤال السابق (P = 10⁻¹⁰/ساعة مقابل 10⁻⁵/ساعة للقناة المنفردة)، هل تحقق القناة المنفردة متطلبات SIL 4 (أقل من 10⁻⁸/ساعة)؟ وهل يحققها التكوين ثنائي القنوات؟[cite: 29]",
    questionEn: "Evaluating the calculation in the previous question (P = 10⁻¹⁰/h vs single channel 10⁻⁵/h), does the single channel meet SIL 4 requirements (< 10⁻⁸/h)? Does the dual-channel configuration meet SIL 4?[cite: 29]",
    optionsAr: {
      A: "القناة المنفردة تحقق SIL 4؛ والثنائية تفشل[cite: 29]",
      B: "القناة المنفردة تفشل في SIL 4 (10⁻⁵ > 10⁻⁸)؛ والثنائية تحقق SIL 4 (10⁻¹⁰ < 10⁻⁸)[cite: 29]",
      C: "كلاهما يحقق SIL 4[cite: 29]",
      D: "لا هذا ولا ذاك يحقق SIL 4[cite: 29]"
    },
    optionsEn: {
      A: "Single channel meets SIL 4; dual channel fails[cite: 29]",
      B: "Single channel fails SIL 4 (10⁻⁵ > 10⁻⁸); dual channel meets SIL 4 (10⁻¹⁰ < 10⁻⁸)[cite: 29]",
      C: "Both meet SIL 4[cite: 29]",
      D: "Neither meets SIL 4[cite: 29]"
    },
    hintAr: "قارن كل احتمال بالحد 10⁻⁸ في الساعة: القناة المنفردة أعلى، والثنائية أقل.[cite: 29]",
    hintEn: "Compare each probability with the 10⁻⁸ per hour limit: the single channel is above it, the pair is below.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "ما هو 'الفشل بسبب مشترك' (Common-Cause Failure) في أنظمة السلامة المكررة؟[cite: 29]",
    questionEn: "What is 'Common-Cause Failure' (CCF) in redundant safety systems?[cite: 29]",
    optionsAr: {
      A: "فشل مستقل لمكونين غير مرتبطين في أوقات مختلفة[cite: 29]",
      B: "حدث واحد (مثل اندفاع كهربائي أو خطأ برمجي أو حرارة شديدة) يسبب فشل قنوات تكرار متعددة في الوقت نفسه[cite: 29]",
      C: "استبدال روتيني لموتورات نقاط التحويل بسبب التآكل[cite: 29]",
      D: "مرسل يكتب طلب مسار خاطئ[cite: 29]"
    },
    optionsEn: {
      A: "Independent failure of two unrelated components at different times[cite: 29]",
      B: "A single event (e.g. power surge, software bug, extreme temperature) that causes multiple redundant channels to fail simultaneously[cite: 29]",
      C: "A routine wear-and-tear replacement of point motors[cite: 29]",
      D: "A signaller typing a wrong route request[cite: 29]"
    },
    hintAr: "الخطر أن سبباً واحداً يُسقط القنوات كلها معاً، فتنهار فكرة التكرار.[cite: 29]",
    hintEn: "The danger is one cause dropping every channel at once, which defeats redundancy.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "كيف يخفف مهندسو التصميم من الفشل بسبب مشترك في التعشيق المعتمد على الحاسب؟[cite: 29]",
    questionEn: "How do design engineers mitigate Common-Cause Failures in Computer-Based Interlocking?[cite: 29]",
    optionsAr: {
      A: "باستخدام خوارزميات برمجية متنوعة، ومعالجات عتاد متنوعة، وتغذيات كهربائية معزولة[cite: 29]",
      B: "بإزالة كل المعالجات الاحتياطية[cite: 29]",
      C: "بتشغيل البرمجيات على حواسب أحادية النواة[cite: 29]",
      D: "بإلغاء اختبارات التحقق[cite: 29]"
    },
    optionsEn: {
      A: "By using diverse software algorithms, diverse hardware microprocessors, and isolated power supplies[cite: 29]",
      B: "By removing all backup microprocessors[cite: 29]",
      C: "By running the software on single-core PCs[cite: 29]",
      D: "By eliminating validation testing[cite: 29]"
    },
    hintAr: "التنويع والتعزل يمنعان سبباً واحداً من إسقاط كل القنوات.[cite: 29]",
    hintEn: "Diversity and isolation stop a single cause from dropping every channel.[cite: 29]",
    answer: "A"
  },
  {
    questionAr: "إذا حدث قصر أو قطع في كابل إدخال رقمي إلى نظام CBI، كيف تفسر وحدة الإدخال الآمنة من الفشل الإشارة؟[cite: 29]",
    questionEn: "If a cable short-circuit or open-circuit occurs on a digital input wire to a CBI, how does a fail-safe input module interpret the signal?[cite: 29]",
    optionsAr: {
      A: "كـ'منطقي 1' صحيح (الشرط متحقق)[cite: 29]",
      B: "كـ'منطقي 0' خطأ (غير مغذّى / الشرط غير متحقق)[cite: 29]",
      C: "كإشارة متذبذبة[cite: 29]",
      D: "يتجاهل القصر تماماً[cite: 29]"
    },
    optionsEn: {
      A: "As a true 'Logical 1' (Condition Satisfied)[cite: 29]",
      B: "As a false 'Logical 0' (De-energized / Condition Not Satisfied)[cite: 29]",
      C: "As an oscillating signal[cite: 29]",
      D: "It ignores the short circuit completely[cite: 29]"
    },
    hintAr: "مبدأ الدائرة المغلقة يجعل الأعطال في الكابل تُقرأ كعدم تحقق للشرط.[cite: 29]",
    hintEn: "The closed-circuit principle makes a cable fault read as the condition not being satisfied.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "ما نتيجة حدوث 'تلامس مرحل ملتحم' (Welded Relay Contact) في دائرة تعشيق مرحلية تقليدية، وكيف يُعالج بأمان؟[cite: 29]",
    questionEn: "What is the consequence of a 'Welded Relay Contact' in a conventional relay interlocking circuit, and how is it safely handled?[cite: 29]",
    optionsAr: {
      A: "لا يسبب أي مشكلة ويُتجاهل[cite: 29]",
      B: "قد يعطي التلامس الملتحم إشارة إظهار كاذبة؛ لذا تستخدم دوائر المرحلات الآمنة من الفشل تلامسات موجَّهة (مُثبِتة) لكشف الالتحام ومنع إظهار الإشارات التابعة[cite: 29]",
      C: "يصلح المرحل نفسه تلقائياً[cite: 29]",
      D: "يتضاعف جهد المسار[cite: 29]"
    },
    optionsEn: {
      A: "It causes no issue and is ignored[cite: 29]",
      B: "A welded contact can give a false clear indication; fail-safe relay circuits use force-guided (proving) contacts to detect the weld and prevent clearing dependent signals[cite: 29]",
      C: "The relay automatically repairs itself[cite: 29]",
      D: "The track voltage doubles[cite: 29]"
    },
    hintAr: "الالتحام يثبت الشرط كأنه متحقق، والتلامسات الموجَّهة هي التي تكشفه.[cite: 29]",
    hintEn: "A weld holds a condition as satisfied; force-guided contacts are what detect it.[cite: 29]",
    answer: "B"
  },
  {
    questionAr: "ما خطوة التحقق البشرية الحرجة المطلوبة قبل تشغيل تكوين جدول مسارات جديد في نظام CBI؟[cite: 29]",
    questionEn: "What critical human factor / verification step is required before commissioning a new CBI route table configuration?[cite: 29]",
    optionsAr: {
      A: "تحقق برمجي رسمي لبيانات التكوين، ومراجعة من مدقق مستقل، واختبار محاكاة للتعارضات بنسبة 100% مساراً بمسار[cite: 29]",
      B: "موافقة شفهية من سائق قطار[cite: 29]",
      C: "تشغيل المحطة أسبوعاً بدون إشارات[cite: 29]",
      D: "طلاء أعمدة الإشارات باللون البرتقالي[cite: 29]"
    },
    optionsEn: {
      A: "Formal software data verification, independent checker review, and 100% route-by-route conflict simulation testing[cite: 29]",
      B: "Verbal approval from a train driver[cite: 29]",
      C: "Operating the station for one week without signals[cite: 29]",
      D: "Painting signal posts bright orange[cite: 29]"
    },
    hintAr: "بيانات المسارات تُتحقق رسمياً وتُراجع مستقلاً وتُحاكى مساراً بمسار قبل التشغيل.[cite: 29]",
    hintEn: "Route data is formally verified, independently reviewed and simulated route by route before commissioning.[cite: 29]",
    answer: "A"
  },
  {
    questionAr: "خلاصة فلسفة تصميم التعشيق: ما الفرق الجوهري بين 'الفشل الآمن' و'الفشل الخطر'؟[cite: 29]",
    questionEn: "Summarizing interlocking design philosophy: What is the fundamental difference between a 'Safe Failure' and a 'Dangerous Failure'?[cite: 29]",
    optionsAr: {
      A: "الفشل الآمن يؤدي إلى زيادة سرعة القطار؛ والفشل الخطر يؤدي إلى توقفه[cite: 29]",
      B: "الفشل الآمن يؤدي إلى تأخير تشغيلي مع الحفاظ على السلامة كاملة (مثل إشارة عالقة على الأحمر)؛ والفشل الخطر يخترق منطق السلامة ويخلق مخاطر تصادم أو انحراف[cite: 29]",
      C: "الفشل الآمن أكثر تكلفة من الفشل الخطر[cite: 29]",
      D: "لا فرق بين الفشل الآمن والفشل الخطر[cite: 29]"
    },
    optionsEn: {
      A: "Safe failure results in train speed increase; dangerous failure results in train stop[cite: 29]",
      B: "Safe failure leads to an operational delay while maintaining full safety (e.g. signal stuck at Red); dangerous failure compromises safety logic and creates collision/derailment hazards[cite: 29]",
      C: "Safe failure costs more money than dangerous failure[cite: 29]",
      D: "There is no difference between safe and dangerous failures[cite: 29]"
    },
    hintAr: "الفشل الآمن يكلّف وقتاً، والفشل الخطر يكلّف أرواحاً؛ لذلك يُقبل الأول ويُمنع الثاني.[cite: 29]",
    hintEn: "A safe failure costs time; a dangerous one costs lives. The first is accepted, the second is designed out.[cite: 29]",
    answer: "B"
  }
];

window.quizQuestions = [...window.quizQuestions, ...stage5, ...stage6, ...stage7];
