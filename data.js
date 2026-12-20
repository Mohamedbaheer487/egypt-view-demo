/* Egypt View Wedding Events (Mokattam) - demo content. English opens first.
   Photos: Egypt View's Google Maps profile (enhanced). Videos: free Pexels stock clips (display only). Reviews: Google. No prices shown. */
const C = {
 key: 'ev', lang: 'en',
 name: { ar: 'إيجيبت فيو', en: 'Egypt View' }, sub: { ar: 'قاعات أفراح ومناسبات · المقطم', en: 'Wedding & event venue · Mokattam' },
 title: { ar: 'إيجيبت فيو | قاعات أفراح على كورنيش المقطم', en: 'Egypt View | Wedding venue on the Mokattam corniche' },
 phone: '01080003310', phoneShow: '010 8000 3310', wa: '201080003310',
 soc: [['Facebook', 'https://www.facebook.com/egyptviewhalls/'], ['Google Maps', 'https://www.google.com/maps/search/?api=1&query=Egypt+View+Wedding+Events+Mokattam']],
 rating: '4.3', ratingTxt: { ar: '905 تقييمًا على جوجل', en: '905 Google reviews' },
 stats: [{ v: '905', ar: 'تقييم على جوجل', en: 'Google reviews' }, { v: '4', ar: 'إضاءات للقاعة', en: 'lighting moods' }, { v: 'P', ar: 'جراج للعربيات', en: 'parking on site' }, { v: '360°', ar: 'إطلالة على القاهرة', en: 'Cairo views' }],
 marquee: { ar: ['أفراح', 'كتب كتاب', 'خطوبة', 'حفلات تخرج', 'إطلالة على القاهرة', 'جراج', 'كورنيش المقطم'], en: ['Weddings', 'Katb El-Ketab', 'Engagements', 'Graduations', 'Cairo views', 'Parking', 'Mokattam corniche'] },
 hero: { mode: 'cine', wide: 'hall-w', v: ['chandelier', 'dance', 'lights'] },
 cats: [{ id: 'wed', ar: 'الأفراح', en: 'Weddings' }, { id: 'ev', ar: 'مناسبات', en: 'Events' }],
 services: [
  { id: 'wedding', cat: 'wed', v: 'banquet', ar: 'فرح كامل', en: 'Full wedding', dAr: 'القاعة والكوشة والإضاءة والصوت والضيافة، في ليلة واحدة منظمة.', dEn: 'Hall, kosha stage, lights, sound and hospitality, in one organised night.', meta: [{ ar: 'ليلة كاملة', en: 'Full night' }], incAr: ['كوشة', 'إضاءة وصوت', 'ضيافة'], incEn: ['Kosha stage', 'Lights & sound', 'Hospitality'] },
  { id: 'katb', cat: 'wed', v: 'floral', ar: 'كتب كتاب', en: 'Katb El-Ketab', dAr: 'ديكور ورد هادي وترابيزة كتب كتاب ومكان للعيلتين.', dEn: 'Soft floral decor, a signing table and space for both families.', meta: [{ ar: 'ديكور ورد', en: 'Floral decor' }], incAr: ['ترابيزة كتب كتاب', 'ورد', 'تصوير'], incEn: ['Signing table', 'Flowers', 'Photo spot'] },
  { id: 'engage', cat: 'wed', v: 'tables', ar: 'خطوبة', en: 'Engagement', dAr: 'سهرة أصغر وأهدى، بنفس الإطلالة.', dEn: 'A smaller, calmer evening with the same view.', meta: [{ ar: 'سهرة', en: 'Evening' }], incAr: ['ترتيب ترابيزات', 'إضاءة', 'دي جي'], incEn: ['Table setup', 'Lighting', 'DJ'] },
  { id: 'event', cat: 'ev', v: 'tent', ar: 'تخرج وحفلات', en: 'Graduations & parties', dAr: 'حفلات تخرج وأعياد ميلاد ومناسبات شركات.', dEn: 'Graduations, birthdays and company events.', meta: [{ ar: 'مرن', en: 'Flexible' }], incAr: ['قاعة أو خيمة', 'صوت', 'ضيافة'], incEn: ['Hall or tent', 'Sound', 'Hospitality'] }
 ],
 works: [
  { v: 'chandelier', ar: 'النجف', en: 'Chandeliers', sAr: 'لمعة الليلة', sEn: 'The sparkle' },
  { v: 'dance', ar: 'الرقصة الأولى', en: 'First dance', sAr: 'لحظة العمر', sEn: 'The moment' },
  { v: 'floral', ar: 'الورد', en: 'Flowers', sAr: 'ديكور الكوشة', sEn: 'Stage decor' },
  { v: 'lights', ar: 'الإضاءة', en: 'Lighting', sAr: 'جو مختلف', sEn: 'Set the mood' },
  { v: 'gate', ar: 'الدخلة', en: 'The entrance', sAr: 'زفة على مزاجك', sEn: 'Your zaffa' },
  { v: 'marquee', ar: 'الخيمة', en: 'The tent', sAr: 'سهرة مفتوحة', sEn: 'Open-air night' }
 ],
 wall: [{ img: 'media/g1.jpg', ar: 'الدخلة البنفسجي', en: 'The purple entrance' }, { img: 'media/g3.jpg', ar: 'إيجيبت فيو بالليل', en: 'Egypt View at night' }, { img: 'media/g5.jpg', ar: 'ورد أزرق', en: 'Blue florals' }, { img: 'media/g6.jpg' }, { img: 'media/g7.jpg' }, { img: 'media/g2.jpg' }, { img: 'media/g4.jpg' }, { img: 'media/g9.jpg' }],
 why: [
  { ar: 'مكان على الكورنيش', en: 'On the corniche', dAr: 'إطلالة على القاهرة من فوق المقطم.', dEn: 'Cairo views from the top of Mokattam.' },
  { ar: 'جراج للضيوف', en: 'Parking for guests', dAr: 'زوارنا بيقولوا: مكان حلو وفيه جراج، والقاعة كبيرة.', dEn: 'Guests say: nice location, parking available, and the hall is big.' },
  { ar: 'إضاءة على ذوقك', en: 'Lighting your way', dAr: 'بنفسجي أو أزرق أو بينك أو أبيض، والقاعة تتغير.', dEn: 'Purple, blue, pink or white: the hall changes with it.' },
  { ar: 'فريق خدمة', en: 'Service team', dAr: 'خدمة كويسة جدًا ليلة الفرح، من الدخلة للآخر.', dEn: 'Very good service on the night, from the entrance to the end.' }
 ],
 reviews: [
  { n: 'Usama M. Salah', native: true, en: 'Nice location, parking available, the hall is big and the service is very good.', ar: 'مكان حلو وفيه جراج، والقاعة كبيرة والخدمة كويسة جدًا.' },
  { n: 'Youssef Ali', native: true, en: 'Great experience, wonderful people. Highly recommended.', ar: 'تجربة ممتازة وناس رائعين. أنصح بيه جدًا.' }
 ],
 visit: { addr: { ar: 'محور عبد المجيد محمود، كورنيش المقطم، الأباجية، القاهرة', en: 'Abdel Meguid Mahmoud axis, Mokattam corniche, Al Abageyah, Cairo' }, hours: { ar: 'زيارة القاعة بميعاد · الحفلات بالليل', en: 'Hall visits by appointment · Events in the evening' }, map: 'https://www.google.com/maps/search/?api=1&query=30.0195989,31.3215408', q: '30.0195989,31.3215408' },
 form: {
  svcLabel: { ar: 'نوع المناسبة', en: 'Type of event' },
  fields: [
   { k: 'date', type: 'date', def: 60, ar: 'تاريخ المناسبة', en: 'Event date' },
   { k: 'guests', type: 'number', min: 50, def: 300, ar: 'عدد الضيوف', en: 'Guests' }
  ]
 },
 T: {
  ar: {
   slogan: 'قاعات أفراح ومناسبات على كورنيش المقطم', navFeat: 'خطط ليلتك', navBook: 'احجز زيارة',
   heroKick: 'قاعات أفراح · المقطم', heroTitle: 'ليلتكم، <em>والقاهرة كلها تحتكم.</em>', heroSub: 'قاعات أفراح على كورنيش المقطم، بإطلالة وجراج وإضاءة على ذوقكم. اختاروا لون الليلة وشوفوا القاعة بجد، واحجزوا زيارة.',
   heroCta: 'خطط ليلتك', heroCta2: 'المناسبات',
   svKick: 'المناسبات', svTitle: 'من كتب الكتاب <em>للفرح.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'الليلة', wkTitle: 'كل تفصيلة <em>محسوبة.</em>',
   glKick: 'القاعة', glTitle: 'صور حقيقية <em>من إيجيبت فيو.</em>',
   whyKick: 'ليه إيجيبت فيو', whyTitle: 'إطلالة، <em>وجراج، ومساحة.</em>',
   rvKick: 'آراء الضيوف', rvTitle: 'من <em>ضيوفنا.</em>',
   bkKick: 'احجز', bkTitle: 'تعالوا شوفوا <em>القاعة.</em>', bkSub: 'اختاروا الميعاد ونأكدلكم على واتساب.',
   st1: 'اختاروا المناسبة والتاريخ', st2: 'نأكد على واتساب', st3: 'تعالوا زوروا القاعة',
   fNotesPh: 'لون الإضاءة، الزفة، أي طلب',
   viKick: 'العنوان', viTitle: 'كورنيش <em>المقطم.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الصور من صفحة إيجيبت فيو على خرائط جوجل (محسّنة)، والفيديوهات لقطات مجانية من Pexels للعرض فقط، والتقييمات من جوجل.'
  },
  en: {
   slogan: 'Wedding & event venue on the Mokattam corniche', navFeat: 'Plan your night', navBook: 'Book a visit',
   heroKick: 'Wedding venue · Mokattam', heroTitle: 'Your night, <em>with all of Cairo below.</em>', heroSub: 'Wedding halls on the Mokattam corniche, with a view, parking and lighting your way. Pick the colour of your night, see the real hall, and book a visit.',
   heroCta: 'Plan your night', heroCta2: 'Events',
   svKick: 'Events', svTitle: 'From Katb El-Ketab <em>to the wedding.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'The night', wkTitle: 'Every detail, <em>planned.</em>',
   glKick: 'The venue', glTitle: 'Real photos <em>from Egypt View.</em>',
   whyKick: 'Why Egypt View', whyTitle: 'View, <em>parking, space.</em>',
   rvKick: 'Reviews', rvTitle: 'From <em>our guests.</em>',
   bkKick: 'Book', bkTitle: 'Come and see <em>the hall.</em>', bkSub: 'Pick a time and we confirm on WhatsApp.',
   st1: 'Pick the event and date', st2: 'We confirm on WhatsApp', st3: 'Visit the hall',
   fNotesPh: 'Lighting colour, zaffa, any request',
   viKick: 'Address', viTitle: 'Mokattam <em>corniche.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Photos are from Egypt View\'s Google Maps page (enhanced), videos are free Pexels stock clips for display only, and reviews are from Google.'
  }
 },
 crm: {
  prefix: 'EV', start: 2600, money: true,
  item: { ar: 'مناسبة', en: 'event' },
  flow: [{ id: 'new', ar: 'استفسار', en: 'Inquiry' }, { id: 'visit', ar: 'زيارة القاعة', en: 'Hall visit' }, { id: 'hold', ar: 'تاريخ محجوز مبدئيًا', en: 'Date on hold' }, { id: 'dep', ar: 'عربون', en: 'Deposit paid' }, { id: 'done', ar: 'اتعملت', en: 'Held' }],
  doneId: 'done', lostId: 'lost', lost: { ar: 'مكملش', en: 'Lost' },
  kpi: ['new', 'visit', 'dep'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'مناسبات الشهر ده' : 'Events this month', I.filter(j => j.date >= DB.off(0) && j.date <= DB.off(30) && ['hold', 'dep'].includes(j.status)).length]],
  sources: ['website', 'facebook', 'instagram', 'whatsapp', 'google', 'referral', 'walkin'],
  fields: [
   { k: 'guests', type: 'number', ar: 'الضيوف', en: 'Guests', card: true },
   { k: 'hall', type: 'select', ar: 'القاعة', en: 'Hall', card: true, opts: [{ v: 'main', ar: 'القاعة الكبيرة', en: 'Main hall' }, { v: 'tent', ar: 'الخيمة', en: 'Tent' }, { v: 'small', ar: 'القاعة الصغيرة', en: 'Small hall' }] },
   { k: 'mood', type: 'select', ar: 'الإضاءة', en: 'Lighting', opts: [{ v: 'purple', ar: 'بنفسجي', en: 'Purple' }, { v: 'blue', ar: 'أزرق', en: 'Blue' }, { v: 'pink', ar: 'بينك', en: 'Pink' }, { v: 'white', ar: 'أبيض', en: 'White' }] },
   { k: 'zaffa', type: 'select', ar: 'الزفة', en: 'Zaffa', opts: [{ v: 'none', ar: 'من غير', en: 'None' }, { v: 'classic', ar: 'كلاسيك', en: 'Classic' }, { v: 'saidi', ar: 'صعيدي', en: 'Saidi' }] },
   { k: 'couple', grp: 'cust', ar: 'اسم العروسين', en: 'Couple names' }
  ],
  blank: { guests: 300, hall: 'main', mood: 'white', zaffa: 'classic', source: 'facebook' },
  custCol: 'couple',
  line: (j, h) => h.fv(j, 'hall') + ' · ' + (j.guests || '') + (h.lang === 'ar' ? ' ضيف' : ' guests'),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'ميعاد الزيارة', en: 'Visit', text: `أهلًا ${j.name}، مستنيينكم تشوفوا القاعة في إيجيبت فيو. ابعتولنا اليوم والساعة اللي تناسبكم.` },
   { ar: 'تأكيد التاريخ', en: 'Date', text: `أهلًا ${j.name}، تاريخ ${h.fmtD(j.date)} محجوز ليكم مبدئيًا في ${h.fv(j, 'hall')}. نكمل العربون عشان نثبته؟` }
  ] : [
   { ar: 'زيارة', en: 'Visit', text: `Hello ${j.name}, we would love to show you the hall at Egypt View. Send us a day and time that suit you.` },
   { ar: 'التاريخ', en: 'Date', text: `Hello ${j.name}, ${h.fmtD(j.date)} is on hold for you in the ${h.fv(j, 'hall')}. Shall we complete the deposit to confirm it?` }
  ],
  follow: { days: 3, ar: 'متابعة بعد الزيارة', en: 'Follow up after visit', msg: (j, h) => h.lang === 'en' ? `Hello ${j.name}, thank you for visiting Egypt View. Any questions about the hall or the date?` : `أهلًا ${j.name}، شكرًا على زيارتكم لإيجيبت فيو. فيه أي سؤال عن القاعة أو التاريخ؟` },
  print: { ar: 'تفاصيل المناسبة', en: 'Event sheet' },
  T: {
   ar: { newItem: '+ مناسبة جديدة', v_board: 'المناسبات', s_board: 'من الاستفسار لليلة الفرح', v_agenda: 'تقويم القاعات', s_agenda: 'التواريخ المحجوزة', v_cust: 'العملاء', bySvc: 'الأكثر طلبًا', d_info: 'المناسبة' },
   en: { newItem: '+ New event', v_board: 'Events', s_board: 'From inquiry to the night', v_agenda: 'Hall calendar', s_agenda: 'Booked dates', v_cust: 'Clients', bySvc: 'Most requested', d_info: 'Event' }
  },
  seed: [
   { name: 'Mahmoud Adel', phone: '01011223344', services: ['wedding'], d: 24, time: '20:00', status: 'dep', guests: 450, hall: 'main', mood: 'purple', zaffa: 'classic', source: 'facebook', total: 180000, paid: 50000, couple: 'Mahmoud & Nour' },
   { name: 'Rana Hesham', phone: '01122334455', services: ['katb'], d: 12, time: '18:00', status: 'hold', guests: 150, hall: 'small', mood: 'white', source: 'instagram', couple: 'Rana & Karim' },
   { name: 'Sherif Kamal', phone: '01233445566', services: ['wedding'], d: 75, status: 'visit', guests: 350, hall: 'main', mood: 'blue', source: 'website' },
   { name: 'Dina Samir', phone: '01544556677', services: ['engage'], d: 40, status: 'new', guests: 120, hall: 'tent', mood: 'pink', source: 'whatsapp' },
   { name: 'Future Academy', phone: '01066778899', services: ['event'], d: 18, time: '17:00', status: 'dep', guests: 400, hall: 'tent', source: 'referral', total: 90000, paid: 30000 },
   { name: 'Amr Fawzy', phone: '01277889900', services: ['wedding'], d: 100, status: 'new', guests: 500, hall: 'main', source: 'google' },
   { name: 'Hossam & Salma', phone: '01188990011', services: ['wedding'], d: -9, status: 'done', guests: 380, hall: 'main', mood: 'white', source: 'facebook', total: 165000, paid: 165000 },
   { name: 'Yasmin Tarek', phone: '01099001122', services: ['katb'], d: 30, status: 'lost', guests: 100, source: 'website', notes: 'Chose another date elsewhere' }
  ]
 }
};
