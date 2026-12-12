import { Facility } from '../types';

export const facilitiesData: Facility[] = [
  {
    id: 'fac-emergency',
    icon: 'Ambulance',
    name: {
      en: '24/7 Emergency & Trauma Unit',
      ps: '۲۴/۷ عاجله او تروما څانګه',
      dr: 'بخش اورژانس و تروما ۲۴/۷',
    },
    desc: {
      en: 'Round-the-clock life-support bay with oxygen lines, cardiac monitoring, trauma stabilization, and on-call surgical readiness.',
      ps: 'د اکسیجن، د زړه څارنې، عاجل ثبات او چمتو جراحۍ سره ۲۴ ساعته بېړنۍ څانګه.',
      dr: 'واحد شبانه‌روزی با اکسیژن، مانیتورینگ قلبی، تثبیت تروما و جراحی آماده.',
    },
    highlights: {
      en: ['Immediate triage', 'Oxygen & resuscitation', 'Direct ambulance dispatch'],
      ps: ['سمدستي تریاژ', 'اکسیجن او احیا', 'چمتو امبولانس'],
      dr: ['تریاژ فوری', 'اکسیژن و احیا', 'اعزام فوری آمبولانس'],
    },
    image: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&q=80&w=900',
  },
  {
    id: 'fac-ultrasound',
    icon: 'ScanLine',
    name: {
      en: 'Ultrasound & Imaging Suite',
      ps: 'د الټراساؤنډ او تصویري تشخیص څانګه',
      dr: 'سونوگرافی و تصویربرداری',
    },
    desc: {
      en: 'High-resolution diagnostic ultrasound supporting prenatal maternal scans, abdominal studies, and rapid emergency imaging.',
      ps: 'د امیندوارۍ، خیټې غړو او عاجلو ناروغیو لپاره دقیق او پرمختللی الټراساؤنډ.',
      dr: 'سونوگرافی با وضوح بالا برای پیگیری بارداری، تشخیص شکمی و تصویربرداری فوری.',
    },
    highlights: {
      en: ['Prenatal & obstetric scans', 'Abdominal diagnostics', 'Same-day printed reports'],
      ps: ['ولادي الټراساؤنډ', 'د خیټې تشخیص', 'په همغه ورځ رپوټ'],
      dr: ['سونوگرافی بارداری', 'تشخیص شکمی', 'گزارش همان روز'],
    },
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=900',
  },
  {
    id: 'fac-lab',
    icon: 'FlaskConical',
    name: {
      en: 'Automated Diagnostic Laboratory',
      ps: 'اتوماتیک طبي لابراتوار',
      dr: 'آزمایشگاه تشخیص طبی مدرن',
    },
    desc: {
      en: 'Modern clinical pathology laboratory providing biochemistry, hematology, blood typing, and serology with rapid turnaround.',
      ps: 'د وینې، بیوشیمي، هیماتولوژي او انتانونو دقیق معاینات په لنډ وخت کې.',
      dr: 'آزمایش‌های بیوشیمی، هماتولوژی، گروه خون و سرولوژی با دقت و سرعت بالا.',
    },
    highlights: {
      en: ['Auto-analyzing hematology', 'Single-use sterile sampling', 'Fast printed results'],
      ps: ['اتوماتیک هیماتولوژي', 'یوځل کارېدونکي وسایل', 'چټک رپوټونه'],
      dr: ['هماتولوژی اتوماتیک', 'نمونه‌گیری استریل', 'نتیجه سریع چاپی'],
    },
    image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&q=80&w=900',
  },
  {
    id: 'fac-pharmacy',
    icon: 'Pill',
    name: {
      en: '24/7 Authentic Pharmacy',
      ps: '۲۴/۷ باوري درملتون',
      dr: 'داروخانه شبانه‌روزی معتبر',
    },
    desc: {
      en: 'Fully stocked with verified, temperature-controlled medicines from trusted manufacturers — open every hour of the day.',
      ps: 'د باوري او لوړ کیفیته درملو بشپړ ذخیره چې په خوندي تودوخه کې ۲۴ ساعته برابرېږي.',
      dr: 'داروخانه مجهز به داروهای اصلی و معتبر با کنترل دقیق دما، فعال در تمام ساعات شبانه‌روز.',
    },
    highlights: {
      en: ['Licensed imported medicines', 'Cold-chain storage', 'Open day & night'],
      ps: ['اصلي وارداتي درمل', 'سړه خونه او خوندي ساتنه', '۲۴ ساعته خلاص'],
      dr: ['داروهای اصلی و مجاز', 'زنجیره سرما استاندارد', 'باز در شب و روز'],
    },
    image: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=900',
  },
  {
    id: 'fac-ot',
    icon: 'ShieldCheck',
    name: {
      en: 'Sterile Operating Theater',
      ps: 'تعقیم شوې جراحي خونه',
      dr: 'اتاق عمل استریل',
    },
    desc: {
      en: 'Dedicated surgical suite with autoclave instrument sterilization, anesthesia workstations, and post-anesthesia monitoring.',
      ps: 'د اتوکلاو تعقیم، بې هوشۍ ماشینونو او مسلکي څارنې سره معیاري عملیاتي خونه.',
      dr: 'اتاق عمل مجهز به اتوکلاو، دستگاه بیهوشی و مراقبت‌های ویژه بعد از عمل.',
    },
    highlights: {
      en: ['Autoclave sterilization', 'General & C-section ready', 'Continuous vital monitoring'],
      ps: ['اتوکلاو تعقیم', 'عمومي او سیزارین', 'د حیاتي علایمو څارنه'],
      dr: ['استریل با اتوکلاو', 'آماده جراحی و سزارین', 'پایش مداوم علائم حیاتی'],
    },
    image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=900',
  },
  {
    id: 'fac-wards',
    icon: 'BedDouble',
    name: {
      en: 'Clean Inpatient Recovery Wards',
      ps: 'پاکې بستر او استراحت خونې',
      dr: 'اتاق‌های بستری و استراحت آرام',
    },
    desc: {
      en: 'Quiet, hygienic male, female, and maternity recovery rooms staffed by caring nurses for comfortable healing.',
      ps: 'د نارینه، ښځینه او میندو لپاره جلا، پاکې او ارامې خونې د مهربانو نرسانو په خدمت کې.',
      dr: 'اتاق‌های جداگانه، پاک و آرام برای آقایان، بانوان و مادران با پرستاری دلسوزانه.',
    },
    highlights: {
      en: ['Separate private wards', '24-hour nursing support', 'Daily sanitization'],
      ps: ['جلا خصوصي خونې', '۲۴ ساعته نرسینګ', 'هره ورځ پاکوالی'],
      dr: ['اتاق‌های خصوصی جداگانه', 'پرستاری ۲۴ ساعته', 'نظافت روزانه'],
    },
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=900',
  },
];
