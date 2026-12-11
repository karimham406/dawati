/* ============================================================
   دعوتي — بيانات العملاء
   كل عميل = بلوك واحد هنا. التصميم بيقرا البلوك وبيعرض الدعوة.
   لإضافة عميل: انسخ بلوك، غيّر الـ slug والبيانات، وابعت اللينك:
   https://karimham406.github.io/dawati/?c=slug
   ============================================================ */
window.INVITE_CUSTOMERS = {

  /* ---------- العميل ١: النموذج الأساسي (كريم وبسمة) ---------- */
  sample: {
    design: 1,                       /* 1 = كلاسيك · 2 = ليلي · 3 = وردي */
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
    music: ''                        /* mp3 لو حبيت تضيف أغنية */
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
  }

};
