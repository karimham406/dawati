/* ============================================================
   دعوتي — بيانات العملاء
   كل عميل = بلوك واحد هنا. التصميم بيقرا البلوك وبيعرض الدعوة.
   لإضافة عميل: انسخ بلوك، غيّر الـ slug والبيانات، وابعت اللينك:
   https://karimham406.github.io/dawati/?c=slug
   ============================================================ */
/* كل بلوك عميل فيه الحقول دي:
   photo: 'photos/<slug>.jpg'  صورة العميل (فاضي = القوس بيتشال)
   music: 'audio/<file>.mp3'   الموسيقى (فاضي = زرار الصوت بيتشال)
   maps:  لينك جوجل ماب       (فاضي = بندوّر على المكان والمنطقة)
*/
window.INVITE_CUSTOMERS = {

  /* ---------- العميل ١: النموذج الأساسي (كريم وبسمة) ---------- */
  sample: {
    design: 1,                       /* 1 كلاسيك · 2 ليلي · 3 وردي · 4 مشربية · 5 قصاصة · 6 فانوس · 7 شباك · 8 ليالي · 9 ليلة الفوانيس · 10 جواب */
    type: 'خطوبة',
    groom: 'كريم',
    bride: 'بسمة',
    latin: 'Karim & Basma',
    dateISO: '2026-12-19T19:00:00+02:00',
    venue: 'قاعة الفرح',
    area: 'نزلة السمان، الهرم',
    maps: 'https://maps.app.goo.gl/Qw7HBbBdoVJvJYGCA',
    photo: 'photo.jpeg',
    inviteLine: 'يسعدنا أن ندعوكم لمشاركتنا فرحتنا',
    storyTitle: 'حكايتنا',
    story: [
      'بدأت الحكاية بكلمة، وكبرت مع الأيام',
      'وكل خطوة كانت بتقرّبنا لليوم ده',
      'النهارده بنبدأ فصل جديد مع بعض',
      'ونفسنا تكونوا معانا تشاركونا الفرحة'
    ],
    storyEn: 'Our story begins here, with you beside us.',
    closingNote: 'وجودكم هو أجمل هدية',
    sheetUrl: '',                    /* لينك شيت التهاني بتاع العميل (Apps Script) */
    photosUrl: '',                   /* صفحة صور الضيوف، لو العميل عايزها */
    music: 'audio/gymnopedie.mp3'    /* mp3 من فولدر audio، أو أي ملف تحطه انت */
  },

  /* ---------- العميل ٢: نفس التصميم، بيانات مختلفة (إثبات إن البيانات بس اللي بتتغير) ---------- */
  nour: {
    design: 1,
    type: 'خطوبة',
    groom: 'أحمد',
    bride: 'نور',
    latin: 'Ahmed & Nour',
    dateISO: '2027-02-14T19:30:00+02:00',
    venue: 'قاعة النيل',
    area: 'الزمالك، القاهرة',
    maps: 'https://www.google.com/maps/search/?api=1&query=El+Zamalek+Cairo',
    photo: 'photo.jpeg',
    inviteLine: 'بكل الحب، بنستناكم تشاركونا الفرحة',
    storyTitle: 'حكايتنا',
    story: [
      'التقينا وقلوبنا كانت عارفة',
      'وكل يوم زوّد حكايتنا حلاوة',
      'وجاء اليوم اللي بنقول فيه: بدينا'
    ],
    storyEn: 'Some stories are written before we meet.',
    closingNote: 'فرحتنا بتكمل بوجودكم',
    sheetUrl: '',
    photosUrl: '',
    music: ''
  },

  /* ---------- العميل ٣: تصميم ٤ (مشربية) — مصطفى وسلمى ---------- */
  bab: {
    design: 4,
    type: 'فرح',
    groom: 'مصطفى',
    bride: 'سلمى',
    latin: 'Mostafa & Salma',
    dateISO: '2027-05-08T20:00:00+02:00',
    venue: 'قاعة الماسة',
    area: 'مدينة نصر، القاهرة',
    maps: 'https://www.google.com/maps/search/?api=1&query=Nasr+City+Cairo',
    photo: 'photo.jpeg',
    inviteLine: 'بنفتح باب الفرح، ونستناكم تشاركونا الليلة',
    storyTitle: 'حكايتنا',
    story: [
      'الحكاية بدأت في قعدة عيلة، وخلصت بموعد',
      'كل يوم كان بيقرّبنا خطوة للباب ده',
      'والنهارده الباب بيفتح على عمر جديد'
    ],
    storyEn: 'A door opens, and a life begins.',
    closingNote: 'نوركم هو اللي بيكمّل الفرحة',
    sheetUrl: '',
    photosUrl: '',
    music: ''
  },

  /* ---------- العميل ٤: تصميم ٥ (قصاصة) — يوسف ومريم ---------- */
  waraq: {
    design: 5,
    type: 'خطوبة',
    groom: 'يوسف',
    bride: 'مريم',
    latin: 'Youssef & Mariam',
    dateISO: '2027-03-20T19:30:00+02:00',
    venue: 'فيلا النخيل',
    area: 'الشيخ زايد، الجيزة',
    maps: 'https://www.google.com/maps/search/?api=1&query=Sheikh+Zayed+Giza',
    photo: 'photo.jpeg',
    inviteLine: 'ورقة صغيرة فيها خبر كبير: إحنا بنبدأ',
    storyTitle: 'حكايتنا',
    story: [
      'أول مرة اتقابلنا كان الكلام قليل والضحك كتير',
      'بعدها بقى كل حاجة ليها معنى',
      'والنهارده بنكتب أول سطر من حكايتنا'
    ],
    storyEn: 'Written on paper, kept for life.',
    closingNote: 'وجودكم أحلى هدية',
    sheetUrl: '',
    photosUrl: '',
    music: ''
  },

  /* ---------- العميل ٥: تصميم ٦ (فانوس) — عمر وهنا ---------- */
  fanous: {
    design: 6,
    type: 'كتب كتاب',
    groom: 'عمر',
    bride: 'هنا',
    latin: 'Omar & Hana',
    dateISO: '2027-01-15T19:00:00+02:00',
    venue: 'قاعة الياسمين',
    area: 'التجمع الخامس، القاهرة',
    maps: 'https://www.google.com/maps/search/?api=1&query=New+Cairo+Egypt',
    photo: 'photo.jpeg',
    inviteLine: 'نوّروا الليلة معانا، الفرحة بتبقى أحلى بالنور',
    storyTitle: 'حكايتنا',
    story: [
      'بدأنا بضحكة، وكملنا بثقة',
      'وكل ليلة كانت بتقربنا من الليلة دي',
      'النهارده بننوّر الفانوس على اسمنا'
    ],
    storyEn: 'One lantern, one light, one beginning.',
    closingNote: 'نوركم بيزيد الفرحة',
    sheetUrl: '',
    photosUrl: '',
    music: '',

  },

  /* ---------- العميل ٦: تصميم ٧ (شباك) — خالد وندى ---------- */
  shabak: {
    design: 7,
    type: 'فرح',
    groom: 'خالد',
    bride: 'ندى',
    latin: 'Khaled & Nada',
    dateISO: '2027-04-10T19:30:00+02:00',
    venue: 'قصر البارون',
    area: 'مصر الجديدة، القاهرة',
    maps: 'https://www.google.com/maps/search/?api=1&query=Baron+Palace+Heliopolis+Cairo',
    photo: 'photo.jpeg',
    inviteLine: 'الشباك اتفتح والنور دخل، وناقص نوركم انتوا',
    storyTitle: 'حكايتنا',
    story: [
      'اتقابلنا في صيف، والكلام فضل مفتوح',
      'كل مرة كان النور بيدخل من شباك مختلف',
      'والنهارده بنفتح شباك واحد على عمر كامل'
    ],
    storyEn: 'The window opens, and the light comes in.',
    closingNote: 'وجودكم هو النور',
    sheetUrl: '',
    photosUrl: '',
    music: '',

  },

  /* ---------- العميل ٧: تصميم ٨ (ليالي) — طارق ولينا ---------- */
  layla: {
    design: 8,
    type: 'فرح',
    groom: 'طارق',
    bride: 'لينا',
    latin: 'Tarek & Lina',
    dateISO: '2027-06-12T20:00:00+02:00',
    venue: 'قصر القبة',
    area: 'مصر الجديدة، القاهرة',
    maps: 'https://www.google.com/maps/search/?api=1&query=Koubbeh+Palace+Cairo',
    photo: 'photo.jpeg',
    inviteLine: 'في ليلة من ليالي الحكايات، بنبدأ فصل جديد من حكايتنا، ونفسنا تكونوا جزء من الفرحة',
    storyTitle: 'حكايتنا',
    story: [
      'الحكاية بدأت بكلمة، والكلمة بقت حكاية',
      'كل ليلة كانت بتزيدها صفحة',
      'والليلة دي أول صفحة في كتاب جديد'
    ],
    storyEn: 'وما زالت الحكاية تُروى',
    closingNote: 'وجودكم هو أجمل هدية',
    sheetUrl: '',
    photosUrl: '',
    music: '',

  },

  /* ---------- العميل ٨: تصميم ٩ (ليلة الفوانيس) — حسام وفرح ---------- */
  'fanous-layla': {
    design: 9,
    type: 'فرح',
    groom: 'حسام',
    bride: 'فرح',
    latin: 'Hossam & Farah',
    dateISO: '2027-07-24T20:30:00+02:00',
    venue: 'فندق الماريوت',
    area: 'الزمالك، القاهرة',
    maps: 'https://www.google.com/maps/search/?api=1&query=Marriott+Zamalek+Cairo',
    photo: 'photo.jpeg',
    inviteLine: 'في ليلة مليانة نور وأمنيات، بنبدأ فصل جديد من حكايتنا، ونفسنا تكونوا معانا',
    storyTitle: 'حكايتنا',
    story: [
      'كل حكاية حلوة بتبدأ بلحظة',
      'وإحنا لحظتنا كانت فانوس صغير نوّر الطريق',
      'والليلة بنطلق فانوس كبير على اسمنا'
    ],
    storyEn: 'كل فانوس في السما شاهد على فرحتنا',
    closingNote: 'وجودكم وسطنا هو أحلى هدية',
    sheetUrl: '',
    photosUrl: '',
    music: '',

  },

  /* ---------- العميل ٩: تصميم ١٠ (جواب) — كريم ومروة ---------- */
  gawab: {
    design: 10,
    type: 'خطوبة',
    groom: 'كريم',
    bride: 'مروة',
    latin: 'Karim & Marwa',
    dateISO: '2027-02-06T19:00:00+02:00',
    venue: 'قاعة الفرسان',
    area: 'المعادي، القاهرة',
    maps: 'https://www.google.com/maps/search/?api=1&query=Maadi+Cairo',
    photo: 'photo.jpeg',
    inviteLine: 'يسعدنا نشارككم أجمل لحظاتنا، وتكونوا جزء من بداية حكايتنا',
    storyTitle: 'حكايتنا',
    story: [
      'بكل الحب والفرحة، بنعزمكم تشاركونا يوم خطوبتنا',
      'وجودكم بيننا هو أجمل هدية وأحلى ذكرى'
    ],
    storyEn: '',
    closingNote: 'مستنيينكم تنورونا وتفرحوا معانا',
    sheetUrl: '',
    photosUrl: '',
    music: ''
  },

  /* ---------- العميل ١٠: تصميم ٢ (ليلي) — محمد وساره (أول أوردر) ---------- */
  'mohamed-sara': {
    design: 2,
    type: 'فرح',
    groom: 'محمد',
    bride: 'ساره',
    latin: 'Mohamed & Sara',
    dateISO: '2026-12-30T07:00:00+02:00',
    venue: 'البيت',
    area: 'التجمع الخامس',
    maps: 'https://www.google.com/maps/search/?api=1&query=%D8%A7%D9%84%D8%AA%D8%AC%D9%85%D8%B9+%D8%A7%D9%84%D8%AE%D8%A7%D9%85%D8%B3%D8%8C+%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9',
    photo: '',
    inviteLine: 'بنفرح ونفرحكم معانا، ونفسنا تكونوا أول الناس',
    storyTitle: 'الفرحة',
    story: [
      'يوم فرحنا قرّب، وأحلى حاجة فيه إنكم تكونوا معانا',
      'من غيركم اليوم ناقص، وجودكم بيكمّله'
    ],
    storyEn: '',
    closingNote: 'مستنيينكم تنورونا',
    sheetUrl: '',
    photosUrl: '',
    music: ''
  }

};
