import React from 'react';
import { Phone, Ambulance, MapPin, Clock, ShieldAlert, CheckCircle2, HeartPulse } from 'lucide-react';
import { HospitalConfig, Language } from '../../types';
import { translations } from '../../translations';

interface EmergencyPageProps {
  currentLang: Language;
  config: HospitalConfig;
}

export default function EmergencyPage({ currentLang, config }: EmergencyPageProps) {
  const t = (key: string) => translations[key]?.[currentLang] || translations[key]?.en || key;
  const isRtl = currentLang === 'ps' || currentLang === 'dr';

  const emergencyServices = [
    {
      en: '24/7 Trauma & Accident Stabilization',
      ps: '۲۴/۷ د حادثو او ټپونو عاجل ثبات',
      dr: 'تثبیت فوری تصادفات و تروما ۲۴/۷',
    },
    {
      en: 'Emergency Cardiac & Respiratory Care',
      ps: 'د زړه او تنفسي ستونزو بېړنۍ درملنه',
      dr: 'مراقبت اورژانسی قلبی و تنفسی',
    },
    {
      en: 'On-Call Emergency General & C-Section Surgery',
      ps: 'چمتو عاجله جراحي او سیزارین',
      dr: 'جراحی عمومی و سزارین اورژانسی',
    },
    {
      en: 'Pediatric Acute Fever & Dehydration Bay',
      ps: 'د ماشومانو د تبې او اوبو کموالي عاجله درملنه',
      dr: 'مراقبت فوری تب و کم‌آبی کودکان',
    },
    {
      en: 'Rapid Blood Lab & Ultrasound Access',
      ps: 'چټک لابراتوار او عاجل الټراساؤنډ',
      dr: 'آزمایشگاه سریع و سونوگرافی فوری',
    },
    {
      en: '24/7 Oxygen Therapy & Authentic Pharmacy',
      ps: '۲۴/۷ اکسیجن او رښتینی درملتون',
      dr: 'اکسیژن‌درمانی و داروخانه ۲۴/۷',
    },
  ];

  return (
    <div className="w-full pb-16">
      <section className="bg-gradient-to-br from-red-800 via-red-700 to-navy-900 text-white py-14 sm:py-18">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isRtl ? 'text-right' : 'text-left'}`}>
          <p className="border-s-2 border-white/80 ps-3 text-red-100 text-xs font-bold uppercase tracking-[0.2em] mb-4">
            {t('emergencyOpen24h')}
          </p>
          <h1 className="font-brand text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            {t('navEmergency')}
          </h1>
          <p className="mt-3 text-red-100 max-w-2xl text-sm sm:text-base leading-relaxed">
            {currentLang === 'en'
              ? 'Immediate life-saving response, trauma care, ambulance dispatch, and on-call specialists available every hour of the day near Sarobi Village, Khost.'
              : t('brandMotto247')}
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
            <a
              href={`tel:${config.emergencyPhone}`}
              dir="ltr"
              className="flex items-center gap-4 p-5 rounded-2xl bg-white text-navy-900 shadow-xl hover:scale-[1.01] transition-transform"
            >
              <span className="w-12 h-12 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0">
                <Phone size={24} />
              </span>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-red-700">
                  Primary Emergency Line
                </div>
                <div className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  {config.emergencyPhone}
                </div>
              </div>
            </a>

            <a
              href={`tel:${config.ambulancePhone}`}
              dir="ltr"
              className="flex items-center gap-4 p-5 rounded-2xl bg-navy-900 text-white border border-white/20 shadow-xl hover:scale-[1.01] transition-transform"
            >
              <span className="w-12 h-12 rounded-xl bg-brand-green-600 text-white flex items-center justify-center shrink-0">
                <Ambulance size={24} />
              </span>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-brand-green-400">
                  Ambulance & Dispatch Line
                </div>
                <div className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  {config.ambulancePhone}
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white dark:bg-navy-950 rounded-2xl border border-slate-200 dark:border-white/10 p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 flex items-center justify-center">
              <HeartPulse size={24} />
            </div>
            <h2 className="text-xl font-extrabold text-navy-900 dark:text-white">
              {currentLang === 'en' ? 'Active 24/7 Emergency Capabilities' : t('navEmergency')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {emergencyServices.map((item) => (
              <div
                key={item.en}
                className="flex items-start gap-2.5 p-4 rounded-xl bg-slate-50 dark:bg-navy-900 border border-slate-200/70 dark:border-white/10 text-sm font-semibold text-navy-900 dark:text-slate-100"
              >
                <CheckCircle2 size={17} className="text-brand-green-600 shrink-0 mt-0.5" />
                <span>{item[currentLang]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-2xl bg-navy-900 text-white space-y-4">
            <h3 className="text-lg font-extrabold flex items-center gap-2">
              <MapPin size={20} className="text-brand-green-400" />
              <span>{t('aboutOurAddress')}</span>
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed">{t('actualAddress')}</p>
            <div className="flex items-center gap-2 text-xs text-brand-green-300 font-semibold">
              <Clock size={14} />
              <span>Emergency Gate Open 24 Hours / 7 Days</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 space-y-3">
            <h3 className="text-sm font-extrabold text-amber-900 dark:text-amber-200 flex items-center gap-2">
              <ShieldAlert size={18} className="text-amber-600" />
              <span>When Calling for an Ambulance</span>
            </h3>
            <ul className="text-xs text-amber-900/90 dark:text-amber-100/85 space-y-2 list-disc list-inside leading-relaxed">
              <li>Share the patient’s exact village or landmark near Khost/Sabari.</li>
              <li>Describe the main emergency (injury, bleeding, chest pain, delivery).</li>
              <li>Keep your phone line free so our ambulance driver can reach you.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
