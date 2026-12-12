export interface FAQItem {
  id: number;
  category: { en: string; ps: string; dr: string };
  question: { en: string; ps: string; dr: string };
  answer: { en: string; ps: string; dr: string };
}

export const faqData: FAQItem[] = [
  {
    id: 1,
    category: { en: 'Appointments', ps: 'کتنې او نوبتونه', dr: 'نوبت‌دهی و ویزیت' },
    question: {
      en: 'How can I book an appointment with a specialist?',
      ps: 'زه څنګه کولای شم یو ځانګړي ډاکټر سره د لیدنې وخت واخلم؟',
      dr: 'چگونه می‌توانم از یک پزشک متخصص وقت ملاقات رزرو کنم؟',
    },
    answer: {
      en: 'You can book online using our Appointment page, call our hotlines (0093766864121 / 0093766003480), or email Info@alhayatmedicalcomplex.com. Walk-in patients are also welcome at our reception near Sarobi Village, Khost.',
      ps: 'تاسو کولای شئ آنلاین د نوبت پاڼې، زموږ د شمیرو (0093766864121 / 0093766003480)، یا Info@alhayatmedicalcomplex.com له لارې نوبت واخلئ. تاسو مستقیم هم روغتون ته راتلای شئ.',
      dr: 'می‌توانید از طریق صفحه نوبت‌دهی، تماس با شماره‌های (0093766864121 / 0093766003480)، ایمیل Info@alhayatmedicalcomplex.com یا مراجعه حضوری به پذیرش ما در نزدیک قریه سروبی خوست نوبت بگیرید.',
    },
  },
  {
    id: 2,
    category: { en: 'Emergency', ps: 'بېړني خدمات', dr: 'خدمات اورژانسی' },
    question: {
      en: 'Are emergency services available 24/7?',
      ps: 'ایا ستاسو عاجل خدمات ۲۴ ساعته خلاص وي؟',
      dr: 'آیا بخش اورژانس به صورت ۲۴ ساعته فعال است؟',
    },
    answer: {
      en: 'Yes. Alhayat Medical Complex provides 24/7 Emergency Care, trauma stabilization, and pharmacy services, supported by resident emergency doctors and on-call surgeons.',
      ps: 'هو، د الحیات طبي مجتمع عاجل څانګه، د حادثو پاملرنه او درملتون په ۲۴ ساعته توګه خلاص دي.',
      dr: 'بله، بخش اورژانس، تثبیت تروما و داروخانه مجتمع طبی الحیات به صورت ۲۴ ساعته هفت روز هفته فعال است.',
    },
  },
  {
    id: 3,
    category: { en: 'Emergency', ps: 'بېړني خدمات', dr: 'خدمات اورژانسی' },
    question: {
      en: 'Do you offer ambulance services in Khost?',
      ps: 'ایا تاسو په خوست ولایت کې د امبولانس خدمات لرئ؟',
      dr: 'آیا خدمات آمبولانس در ولایت خوست دارید؟',
    },
    answer: {
      en: 'Yes, our ambulance dispatch serves Sarobi Village and surrounding areas of Khost province. For urgent transport, call 0093766003480 or 0093766864121 immediately.',
      ps: 'هو، زموږ امبولانس د سروبي کلي او د خوست نورو نږدې سیمو لپاره چمتو دی. د بېړني انتقال لپاره سمدستي 0093766003480 یا 0093766864121 ته زنګ ووهئ.',
      dr: 'بله، آمبولانس ما برای انتقال بیماران از قریه سروبی و مناطق اطراف خوست آماده است. فوراً با شماره 0093766003480 یا 0093766864121 تماس بگیرید.',
    },
  },
  {
    id: 4,
    category: { en: 'Services', ps: 'خدمات', dr: 'خدمات' },
    question: {
      en: 'What core services are provided at Alhayat Medical Complex?',
      ps: 'الحیات طبي مجتمع کې کوم اساسي خدمات وړاندې کیږي؟',
      dr: 'کدام خدمات اصلی در مجتمع طبی الحیات ارائه می‌شود؟',
    },
    answer: {
      en: 'Our five core departments are: General Medicine, General Surgery, Pediatric First Care, Gynee / Obs (Obstetrics & Gynecology), and 24/7 Emergency Care — supported by ultrasound, laboratory, and a 24/7 pharmacy.',
      ps: 'زموږ پنځه اساسي څانګې دا دي: عمومي داخله، عمومي جراحي، د ماشومانو لومړنۍ پاملرنه، نسایي ولادي، او ۲۴/۷ عاجله څانګه.',
      dr: 'پنج بخش اصلی ما عبارت‌اند از: داخله عمومی، جراحی عمومی، مراقبت اولیه اطفال، زنان و زایمان و اورژانس ۲۴/۷.',
    },
  },
  {
    id: 5,
    category: { en: 'General', ps: 'عمومي معلومات', dr: 'معلومات عمومی' },
    question: {
      en: 'Where exactly is the hospital located?',
      ps: 'روغتون دقیق په کوم ځای کې موقعیت لري؟',
      dr: 'آدرس دقیق شفاخانه کجاست؟',
    },
    answer: {
      en: 'Alhayat Medical Complex is located Near Sarobi Village, Khost, Afghanistan — Postal Code: 2559.',
      ps: 'الحیات طبي مجتمع د سروبي کلي ته څېرمه، خوست، افغانستان — پوسټل کوډ: 2559 کې موقعیت لري.',
      dr: 'مجتمع طبی الحیات در نزدیک قریه سروبی، خوست، افغانستان — کد پستی: 2559 واقع شده است.',
    },
  },
  {
    id: 6,
    category: { en: 'Maternity', ps: 'ولادي څانګه', dr: 'زنان و زایمان' },
    question: {
      en: 'Are female doctors available for female patient privacy?',
      ps: 'ایا د ښځینه ناروغانو لپاره ښځینه ډاکټرانې موجودې دي؟',
      dr: 'آیا پزشکان خانم برای حریم خصوصی بیماران زن حضور دارند؟',
    },
    answer: {
      en: 'Yes. Our Gynee / Obs department is staffed by qualified female physicians and trained midwives to uphold full cultural respect and patient privacy.',
      ps: 'هو، زموږ نسایي ولادي څانګه د ښځینه متخصصینو او قابلو لخوا اداره کیږي ترڅو کلتوري حیا او پرده په بشپړ ډول خوندي وي.',
      dr: 'بله، بخش زنان و زایمان ما توسط متخصصین خانم و ماماهای مجرب اداره می‌شود تا احترام فرهنگی و محرمیت کامل رعایت گردد.',
    },
  },
  {
    id: 7,
    category: { en: 'Diagnostics', ps: 'تشخیص او معاینات', dr: 'تشخیص و آزمایش‌ها' },
    question: {
      en: 'Can we receive lab and ultrasound results on the same day?',
      ps: 'ایا د لابراتوار او الټراساؤنډ رپوټونه په همغه ورځ ترلاسه کولی شو؟',
      dr: 'آیا نتایج آزمایشگاه و سونوگرافی در همان روز تحویل داده می‌شود؟',
    },
    answer: {
      en: 'Yes, routine blood tests, biochemistry panels, and diagnostic ultrasound scans provide clear printed reports on the same day.',
      ps: 'هو، عادي لابراتواري معاینات او الټراساؤنډ رپوټونه په همغه ورځ چمتو او سپارل کیږي.',
      dr: 'بله، آزمایش‌های روتین، بیوشیمی و سونوگرافی در همان روز آماده و گزارش چاپی تحویل داده می‌شود.',
    },
  },
  {
    id: 8,
    category: { en: 'Cost', ps: 'لګښت او خیریه', dr: 'هزینه‌ها و خیریه' },
    question: {
      en: 'Do you offer discounts or welfare care for families in need?',
      ps: 'ایا د اړمنو کورنیو لپاره په لګښتونو کې تخفیف شته؟',
      dr: 'آیا برای خانواده‌های نیازمند تخفیف در نظر می‌گیرید؟',
    },
    answer: {
      en: 'Yes, we regularly host community wellness camps and offer significant discounts on consultations, lab tests, and medicines for disadvantaged families.',
      ps: 'هو، موږ وخت ناوخت وړیا طبي کمپونه چمتو کوو او د بې وزلو کورنیو لپاره په فیسونو او درملو کې د پام وړ تخفیف ورکوو.',
      dr: 'بله، کمپ‌های صحی خیریه برگزار کرده و تخفیف‌های ویژه‌ای در ویزیت، آزمایش و دارو برای خانواده‌های بی‌بضاعت ارائه می‌کنیم.',
    },
  },
  {
    id: 9,
    category: { en: 'Pharmacy', ps: 'درملتون', dr: 'داروخانه' },
    question: {
      en: 'Are the medicines in your pharmacy authentic?',
      ps: 'ایا ستاسو د درملتون درمل اصلي او باوري دي؟',
      dr: 'آیا داروهای داروخانه معتبر و اصلی هستند؟',
    },
    answer: {
      en: 'Our 24/7 pharmacy stocks licensed, branded medications from verified suppliers, kept under strict climate and cold-chain control.',
      ps: 'زموږ ۲۴ ساعته درملتون د معتبرو شرکتونو اصلي درمل په مناسب تودوخه کې ساتي او وړاندې کوي.',
      dr: 'داروخانه شبانه‌روزی ما داروهای اصلی و مجاز را از نمایندگی‌های معتبر در شرایط دمایی استاندارد نگهداری می‌کند.',
    },
  },
  {
    id: 10,
    category: { en: 'General', ps: 'عمومي معلومات', dr: 'معلومات عمومی' },
    question: {
      en: 'What are inpatient visiting hours?',
      ps: 'د بستر شویو ناروغانو د لیدنې وختونه کوم دي؟',
      dr: 'ساعات ملاقات بیماران بستری چه زمانی است؟',
    },
    answer: {
      en: 'Inpatient visiting hours are daily from 2:00 PM to 6:00 PM so recovering patients enjoy quiet rest in the mornings.',
      ps: 'د بستر شویو ناروغانو پوښتنه هره ورځ له ۲:۰۰ تر ۶:۰۰ مازدیګر خلاصه ده.',
      dr: 'ساعات ملاقات روزانه از ساعت ۲:۰۰ تا ۶:۰۰ بعد از ظهر است.',
    },
  },
  {
    id: 11,
    category: { en: 'Services', ps: 'خدمات', dr: 'خدمات' },
    question: {
      en: 'Do you perform emergency surgeries at night?',
      ps: 'ایا د شپې په عاجل حالت کې جراحي عملیات کیږي؟',
      dr: 'آیا در شرایط اورژانسی شبانه جراحی انجام می‌دهید؟',
    },
    answer: {
      en: 'Yes. Our on-call surgical and anesthesia team responds 24/7 for urgent appendicitis, trauma, internal bleeding, and emergency cesarean sections.',
      ps: 'هو، زموږ د جراحۍ ټیم ۲۴ ساعته د اپنډکس، تروما، خونریزۍ او عاجل سیزارین لپاره چمتو دی.',
      dr: 'بله، تیم جراحی و بیهوشی ما به‌صورت ۲۴/۷ برای جراحی‌های اورژانسی و سزارین آماده است.',
    },
  },
  {
    id: 12,
    category: { en: 'Appointments', ps: 'کتنې او نوبتونه', dr: 'نوبت‌دهی و ویزیت' },
    question: {
      en: 'Do I need a referral letter to visit a specialist?',
      ps: 'ایا متخصص ډاکټر ته د کتلو لپاره مکتوب اړین دی؟',
      dr: 'آیا برای ویزیت متخصص نیاز به برگه ارجاع داریم؟',
    },
    answer: {
      en: 'No referral is needed. You can book directly with any department or physician.',
      ps: 'نه، هیڅ مکتوب ته اړتیا نشته. تاسو مستقیم د هرې څانګې یا ډاکټر سره نوبت اخیستلی شئ.',
      dr: 'خیر، نیازی به برگه ارجاع نیست و می‌توانید مستقیم نوبت بگیرید.',
    },
  },
];
