import React from 'react';
import { Target, Eye, Heart, ShieldCheck, Users, Award, ZoomIn, Calendar, MapPin } from 'lucide-react';
import { Language, PageId } from '../../types';
import { translations } from '../../translations';

interface AboutPageProps {
  currentLang: Language;
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (url: string, title: string, subtitle?: string) => void;
}

export default function AboutPage({ currentLang, onNavigate, onOpenLightbox }: AboutPageProps) {
  const t = (key: string) => translations[key]?.[currentLang] || translations[key]?.en || key;
  const isRtl = currentLang === 'ps' || currentLang === 'dr';

  const values = [
    {
      icon: Heart,
      title: { en: 'Compassion First', ps: 'شفقت او مهرباني', dr: 'شفقت و دلسوزی' },
      desc: {
        en: 'Every patient and family member is welcomed with dignity, patience, and genuine empathy.',
        ps: 'هر ناروغ او کورنۍ ته د درناوي، حوصلې او ریښتینې مهربانۍ سره ښه راغلاست وایو.',
        dr: 'با هر بیمار و خانواده با احترام، صبر و همدلی واقعی برخورد می‌کنیم.',
      },
    },
    {
      icon: ShieldCheck,
      title: { en: 'Safety & Hygiene', ps: 'خوندیتوب او پاکوالی', dr: 'ایمنی و بهداشت' },
      desc: {
        en: 'Autoclave sterilization, disposable single-use supplies, and strict infection control protocols.',
        ps: 'د وسایلو اتوکلاو تعقیم، یوځل کارېدونکي توکي او د پاکوالي جدي اصول.',
        dr: 'استریل‌سازی با اتوکلاو، تجهیزات یک‌بار مصرف و کنترل دقیق عفونت.',
      },
    },
    {
      icon: Users,
      title: { en: 'Community Welfare', ps: 'ټولنیز خدمت', dr: 'خدمت به جامعه' },
      desc: {
        en: 'Regular free camps and fair fee reductions so quality care remains reachable for families in Khost.',
        ps: 'وړیا روغتیایي کمپونه او د اړمنو کورنیو لپاره مناسب تخفیفونه.',
        dr: 'برگزاری کمپ‌های رایگان و تخفیف‌های منصفانه برای خانواده‌های نیازمند خوست.',
      },
    },
    {
      icon: Award,
      title: { en: 'Clinical Integrity', ps: 'مسلکي رښتینولي', dr: 'تعهد و صداقت طبی' },
      desc: {
        en: 'Authentic medicines, accurate diagnostic reporting, and transparent treatment guidance.',
        ps: 'اصلي درمل، دقیق معاینات او روښانه طبي مشورې.',
        dr: 'داروهای اصلی، گزارش‌های دقیق آزمایشگاهی و شفافیت در درمان.',
      },
    },
  ];

  return (
    <div className="w-full pb-16">
      {/* Page Hero */}
      <section className="bg-navy-900 bg-medical-pattern text-white py-14 sm:py-16">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isRtl ? 'text-right' : 'text-left'}`}>
          <p className="border-s-2 border-brand-green-500 ps-3 text-brand-green-400 text-xs font-bold uppercase tracking-[0.2em] mb-3">
            {t('brandPriority')}
          </p>
          <h1 className="font-brand text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-wide">
            {t('navAbout')} — {t('hospitalName')}
          </h1>
          <p className="mt-3 text-slate-200 max-w-3xl text-sm sm:text-base leading-relaxed">
            {currentLang === 'en'
              ? 'Serving Near Sarobi Village, Khost, Afghanistan (Postal Code: 2559) with trusted 24/7 emergency readiness, modern diagnostic labs, and dedicated specialists across five core medical departments.'
              : t('hospitalTagline')}
          </p>
        </div>
      </section>

      {/* Story + Official Signboard */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className={`lg:col-span-6 space-y-5 ${isRtl ? 'text-right' : 'text-left'}`}>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-900 dark:text-white">
            {currentLang === 'en'
              ? 'Bringing Reliable Healthcare Closer to Home in Khost'
              : currentLang === 'ps'
                ? 'په خوست کې خلکو ته نږدې باوري روغتیایي خدمات'
                : 'ارائه خدمات صحی مطمئن نزدیک‌تر به مردم خوست'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {currentLang === 'en'
              ? 'Alhayat Medical Complex was established with a clear promise: families in Khost should not have to travel hours away to receive safe surgery, accurate ultrasound diagnostics, private female-led maternity care, attentive pediatric support, or rapid 24/7 emergency response.'
              : t('whyChooseUsSub')}
          </p>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {currentLang === 'en'
              ? 'Located Near Sarobi Village in Khost Province (Postal Code: 2559), our facility combines modern clinical equipment, an authentic 24/7 pharmacy, and compassionate medical staff dedicated to every patient’s dignity and recovery.'
              : t('workingHoursText')}
          </p>
          <div className="flex items-center gap-2 text-xs font-bold text-brand-green-700 dark:text-brand-green-400">
            <MapPin size={15} />
            <span>{t('actualAddress')}</span>
          </div>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('appointment')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white text-sm font-bold transition-colors cursor-pointer"
            >
              <Calendar size={16} />
              <span>{t('bookNowBtn')}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <button
            onClick={() =>
              onOpenLightbox(
                '/images/alhayat-board.jpg',
                'Alhayat Medical Complex — Official Signboard',
                'Near Sarobi Village, Khost, Afghanistan · Postal Code: 2559'
              )
            }
            className="group relative block w-full rounded-2xl overflow-hidden shadow-xl border-2 border-navy-900/15 cursor-zoom-in"
          >
            <img
              src="/images/alhayat-board.jpg"
              alt="Official Alhayat Medical Complex Khost signboard"
              className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
            <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-900/90 text-white text-xs font-semibold">
              <ZoomIn size={14} /> Official Fascia Board
            </span>
          </button>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
        <div className="p-8 rounded-2xl bg-navy-900 text-white shadow-md">
          <div className="w-12 h-12 rounded-xl bg-brand-green-600 flex items-center justify-center mb-4">
            <Target size={24} />
          </div>
          <h3 className="text-xl font-extrabold mb-2">
            {currentLang === 'en' ? 'Our Mission' : currentLang === 'ps' ? 'زموږ ماموریت' : 'رسالت ما'}
          </h3>
          <p className="text-sm text-slate-200 leading-relaxed">
            {currentLang === 'en'
              ? 'To deliver accessible, ethical, and evidence-based medical care 24 hours a day with genuine compassion — protecting mothers, children, and families throughout Khost Province.'
              : t('footerText')}
          </p>
        </div>

        <div className="p-8 rounded-2xl bg-white dark:bg-navy-900/70 border border-slate-200 dark:border-white/10 shadow-xs">
          <div className="w-12 h-12 rounded-xl bg-navy-900 dark:bg-brand-green-600 text-white flex items-center justify-center mb-4">
            <Eye size={24} />
          </div>
          <h3 className="text-xl font-extrabold text-navy-900 dark:text-white mb-2">
            {currentLang === 'en' ? 'Our Vision' : currentLang === 'ps' ? 'زموږ لیدلوری' : 'چشم‌انداز ما'}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {currentLang === 'en'
              ? 'To be the most trusted community medical complex in southeastern Afghanistan, known for skilled doctors, spotless facilities, modern diagnostics, and unwavering respect for every patient.'
              : t('whyChooseUsSub')}
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v) => (
            <div
              key={v.title.en}
              className="p-6 rounded-2xl bg-white dark:bg-navy-900/70 border border-slate-200 dark:border-white/10 shadow-xs"
            >
              <div className="w-11 h-11 rounded-lg bg-brand-green-50 dark:bg-brand-green-700/30 text-brand-green-600 dark:text-brand-green-400 flex items-center justify-center mb-3.5">
                <v.icon size={22} />
              </div>
              <h4 className="text-base font-extrabold text-navy-900 dark:text-white">
                {v.title[currentLang]}
              </h4>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {v.desc[currentLang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Official Letterhead / Brand Profile Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 rounded-2xl bg-navy-50 dark:bg-navy-900 border border-slate-200 dark:border-white/10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5">
            <button
              onClick={() =>
                onOpenLightbox(
                  '/images/alhayat-letterhead.jpg',
                  'Alhayat Medical Complex — Official Contact Letterhead',
                  '0093766864121 · 0093766003480 · Info@alhayatmedicalcomplex.com · Khost Afghanistan'
                )
              }
              className="group relative block w-full rounded-xl overflow-hidden shadow-md border border-slate-200 bg-white cursor-zoom-in"
            >
              <img
                src="/images/alhayat-letterhead.jpg"
                alt="Alhayat Medical Complex official letterhead"
                className="w-full h-auto object-contain"
              />
              <span className="absolute bottom-2 end-2 px-2.5 py-1 rounded bg-navy-900/90 text-white text-[11px] font-semibold inline-flex items-center gap-1">
                <ZoomIn size={12} /> Zoom
              </span>
            </button>
          </div>
          <div className={`md:col-span-7 space-y-3 ${isRtl ? 'text-right' : 'text-left'}`}>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-green-600 dark:text-brand-green-400">
              Official Hospital Identity
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-navy-900 dark:text-white">
              Verified Contact & Official Correspondence
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Always verify hospital contact numbers and official documents against our published details:
              <strong className="text-navy-900 dark:text-white"> 0093766864121</strong>,
              <strong className="text-navy-900 dark:text-white"> 0093766003480</strong>, and
              <strong className="text-navy-900 dark:text-white"> Info@alhayatmedicalcomplex.com</strong>.
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              <span>{t('navContact')}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
