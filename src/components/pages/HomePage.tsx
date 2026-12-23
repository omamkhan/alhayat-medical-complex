import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Calendar,
  ArrowRight,
  ShieldCheck,
  Microscope,
  Users,
  HeartHandshake,
  Clock,
  ZoomIn,
  CheckCircle2,
  Ambulance,
} from 'lucide-react';
import { Department, Doctor, HospitalConfig, Language, PageId } from '../../types';
import { translations } from '../../translations';
import IconHelper from '../IconHelper';
import EcgDivider from '../EcgDivider';

const heroImageUrl = '/images/alhayat-entrance-signboard.jpg';

interface HomePageProps {
  currentLang: Language;
  departments: Department[];
  doctors: Doctor[];
  config: HospitalConfig;
  onNavigate: (page: PageId) => void;
  onBookDoctor: (departmentId: string, doctorId: string) => void;
  onSelectDepartment: (departmentId: string) => void;
  onOpenLightbox: (url: string, title: string, subtitle?: string) => void;
}

export default function HomePage({
  currentLang,
  departments,
  doctors,
  config,
  onNavigate,
  onBookDoctor,
  onSelectDepartment,
  onOpenLightbox,
}: HomePageProps) {
  const t = (key: string) => translations[key]?.[currentLang] || translations[key]?.en || key;
  const isRtl = currentLang === 'ps' || currentLang === 'dr';

  const stats = [
    { value: '15,000+', label: t('patientsServed'), icon: 'HeartHandshake' },
    { value: `${doctors.length}+`, label: t('medicalStaff'), icon: 'Stethoscope' },
    { value: '5', label: t('activeDepts'), icon: 'Activity' },
    { value: '24/7', label: t('emergencyReady'), icon: 'Ambulance' },
  ];

  const pillars = [
    {
      icon: Microscope,
      title: t('qualityEquipment'),
      desc: t('qualityEquipmentDesc'),
    },
    {
      icon: Users,
      title: t('expertDoctors'),
      desc: t('expertDoctorsDesc'),
    },
    {
      icon: ShieldCheck,
      title: t('hygieneStandard'),
      desc: t('hygieneStandardDesc'),
    },
    {
      icon: HeartHandshake,
      title: t('welfareCare'),
      desc: t('welfareCareDesc'),
    },
  ];

  const journey = [
    {
      step: '01',
      title: { en: 'Book or Walk In', ps: 'نوبت یا مستقیم راتګ', dr: 'رزرو یا مراجعه حضوری' },
      desc: {
        en: 'Request an appointment online, call 0093766864121 / 0093766003480, or visit our reception desk.',
        ps: 'آنلاین نوبت واخلئ، 0093766864121 / 0093766003480 ته زنګ ووهئ یا مستقیم راشئ.',
        dr: 'آنلاین نوبت بگیرید، با 0093766864121 / 0093766003480 تماس بگیرید یا حضوری مراجعه کنید.',
      },
    },
    {
      step: '02',
      title: { en: 'Diagnosis & Specialist Care', ps: 'تشخیص او تخصصي درملنه', dr: 'تشخیص و ویزیت تخصصی' },
      desc: {
        en: 'Consult with our dedicated doctors supported by same-day ultrasound and automated lab reports.',
        ps: 'د متخصص ډاکټرانو کتنه د همغه ورځ الټراساؤنډ او اتوماتیک لابراتوار په مرسته.',
        dr: 'ویزیت پزشک متخصص همراه با سونوگرافی و آزمایشگاه سریع در همان روز.',
      },
    },
    {
      step: '03',
      title: { en: 'Pharmacy & Follow-Up', ps: 'درملتون او دوامداره پاملرنه', dr: 'داروخانه و پیگیری درمان' },
      desc: {
        en: 'Collect authentic medications from our 24/7 pharmacy and receive clear recovery guidance.',
        ps: 'له ۲۴ ساعته درملتون اصلي درمل ترلاسه کړئ او د روغتیا روښانه لارښوونه واخلئ.',
        dr: 'دریافت داروهای معتبر از داروخانه شبانه‌روزی و راهنمایی دقیق دوره بهبودی.',
      },
    },
  ];

  return (
    <div className="w-full">
      {/* HERO SECTION — Executive, uncluttered Navy canvas with official signboard */}
      <section className="relative bg-gradient-to-br from-[#00193d] via-navy-900 to-[#06316d] text-white overflow-hidden">
        <div className="absolute inset-y-0 end-0 w-1/3 bg-gradient-to-l from-brand-green-700/12 to-transparent pointer-events-none" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Copy — Focused, crisp, high-impact */}
            <div className={`lg:col-span-6 space-y-6 animate-fade-in-up ${isRtl ? 'text-right' : 'text-left'}`}>
              <p className="border-s-[3px] border-brand-green-500 ps-3.5 text-brand-green-400 text-xs sm:text-[13px] font-bold uppercase tracking-[0.22em]">
                {t('brandPriority')}
              </p>

              <div>
                <h1 className="font-brand text-4xl sm:text-5xl xl:text-[60px] font-extrabold leading-[1.06] tracking-[0.06em] text-white">
                  {currentLang === 'en' ? 'ALHAYAT' : t('hospitalName')}
                </h1>
                {currentLang === 'en' && (
                  <p className="mt-2.5 text-lg sm:text-xl xl:text-2xl font-bold text-brand-green-400 tracking-[0.16em] uppercase">
                    Medical Complex — Khost
                  </p>
                )}
              </div>

              <p className="text-base sm:text-lg text-slate-200/95 leading-relaxed max-w-lg">
                {currentLang === 'en'
                  ? 'Compassionate doctors, modern diagnostics, and round-the-clock care dedicated to every family in Khost.'
                  : t('hospitalTagline')}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  onClick={() => onNavigate('appointment')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-brand-green-600 hover:bg-brand-green-500 text-white font-bold text-sm shadow-lg shadow-navy-950/35 transition-colors cursor-pointer"
                >
                  <Calendar size={17} />
                  <span>{t('bookNowBtn')}</span>
                </button>
                <a
                  href={`tel:${config.emergencyPhone}`}
                  dir="ltr"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white hover:text-navy-900 border border-white/30 text-white font-bold text-sm transition-colors"
                >
                  <Phone size={16} />
                  <span>{config.emergencyPhone}</span>
                </a>
              </div>

              {/* Clean Hero Highlights — strictly relevant, no postal code or clutter */}
              <div className="pt-6 border-t border-white/15 grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-white">24/7</div>
                  <div className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                    {currentLang === 'en' ? 'Emergency Care' : t('navEmergency')}
                  </div>
                </div>
                <div className="border-s border-white/15 ps-4">
                  <div className="text-xl sm:text-2xl font-extrabold text-white">5</div>
                  <div className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                    {currentLang === 'en' ? 'Core Services' : t('activeDepts')}
                  </div>
                </div>
                <div className="border-s border-white/15 ps-4">
                  <div className="text-xl sm:text-2xl font-extrabold text-white">Sat–Thu</div>
                  <div className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                    {currentLang === 'en' ? '8 AM – 5 PM' : t('workingHoursLabel')}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Cleanly Framed Official Signboard */}
            <div className="lg:col-span-6 animate-fade-in-up" style={{ animationDelay: '0.08s' }}>
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    heroImageUrl,
                    'Alhayat Medical Complex — Khost',
                    'Official Hospital Entrance & Signboard'
                  )
                }
                className="group relative block w-full rounded-xl overflow-hidden bg-white p-1.5 shadow-[0_28px_60px_-18px_rgba(0,0,0,0.65)] ring-1 ring-white/25 cursor-zoom-in"
                aria-label="View official hospital entrance and signboard full screen"
              >
                <div className="relative overflow-hidden rounded-lg">
                  <img
                    src={heroImageUrl}
                    width={1280}
                    height={960}
                    alt="Alhayat Medical Complex Khost entrance building and signboard"
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-navy-900/85 text-white text-xs font-semibold opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity">
                    <ZoomIn size={14} />
                    <span>{currentLang === 'en' ? 'Enlarge' : currentLang === 'ps' ? 'لوی انځور' : 'بزرگ‌نمایی'}</span>
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE GREEN ECG DIVIDER (mirroring the board's bottom strip) */}
      <EcgDivider label={t('brandMotto247')} />

      {/* 5 CORE SERVICES BAND — Directly matching the 5 icons on the user's signboard */}
      <section className="bg-white dark:bg-navy-950 py-16 sm:py-20 border-b border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-navy-900 text-white text-xs font-bold uppercase tracking-[0.14em] mb-4">
              {t('servicesHeadline')}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-900 dark:text-white tracking-tight">
              {currentLang === 'en'
                ? 'Comprehensive Care Under One Roof'
                : currentLang === 'ps'
                  ? 'د یوه چت لاندې بشپړ روغتیایي خدمات'
                  : 'مراقبت‌های جامع درمانی زیر یک سقف'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {departments.map((dept) => {
              const isEmergency = dept.id === 'emergency';
              return (
                <button
                  key={dept.id}
                  onClick={() => onSelectDepartment(dept.id)}
                  className={`group flex flex-col items-center text-center p-6 rounded-2xl border transition-all duration-200 cursor-pointer hover:-translate-y-1 hover:shadow-lg ${
                    isEmergency
                      ? 'bg-red-50/70 dark:bg-red-950/25 border-red-200 dark:border-red-900/50 hover:border-red-500'
                      : 'bg-slate-50/80 dark:bg-navy-900/60 border-slate-200 dark:border-white/10 hover:border-brand-green-500 hover:bg-white dark:hover:bg-navy-900'
                  }`}
                >
                  <div
                    className={`w-16 h-16 rounded-full border-2 flex items-center justify-center mb-4 transition-colors ${
                      isEmergency
                        ? 'border-red-600 bg-white dark:bg-navy-950 text-red-600 group-hover:bg-red-600 group-hover:text-white'
                        : 'border-brand-green-600 bg-white dark:bg-navy-950 text-navy-900 dark:text-brand-green-400 group-hover:bg-navy-900 group-hover:border-navy-900 group-hover:text-white'
                    }`}
                  >
                    <IconHelper name={dept.icon} size={28} />
                  </div>
                  <h3 className="text-base font-extrabold text-navy-900 dark:text-white leading-snug">
                    {dept.name[currentLang] || dept.name.en}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {dept.shortDesc[currentLang] || dept.shortDesc.en}
                  </p>
                  <span
                    className={`mt-auto pt-4 inline-flex items-center gap-1 text-xs font-bold ${
                      isEmergency
                        ? 'text-red-700 dark:text-red-400'
                        : 'text-brand-green-600 dark:text-brand-green-400'
                    }`}
                  >
                    <span>{t('learnMore')}</span>
                    <ArrowRight size={13} className={isRtl ? 'rotate-180' : ''} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="bg-navy-50 dark:bg-navy-900 py-12 border-b border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-white dark:bg-navy-950 rounded-xl border border-slate-200/80 dark:border-white/10 p-5 sm:p-6 flex items-center gap-4 shadow-xs"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-green-50 dark:bg-brand-green-700/25 text-brand-green-600 dark:text-brand-green-400 flex items-center justify-center shrink-0">
                <IconHelper name={s.icon} size={24} />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-navy-900 dark:text-white leading-none">
                  {s.value}
                </div>
                <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-1.5">
                  {s.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US — Editorial Split */}
      <section className="py-16 sm:py-20 bg-white dark:bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-white/10">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1000"
                alt="Alhayat Medical Complex modern interior reception"
                className="w-full h-72 sm:h-80 object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-navy-900 text-white p-4">
                <div className="text-brand-green-400 text-xs font-bold uppercase tracking-wider">
                  {t('workingHoursLabel')}
                </div>
                <div className="text-sm font-bold mt-1">{t('workingHoursVal')}</div>
              </div>
              <div className="rounded-xl bg-brand-green-600 text-white p-4">
                <div className="text-brand-green-100 text-xs font-bold uppercase tracking-wider">
                  24/7 Care
                </div>
                <div className="text-sm font-bold mt-1">{t('emergencyOpen24h')}</div>
              </div>
            </div>
          </div>

          <div className={`lg:col-span-7 space-y-7 ${isRtl ? 'text-right' : 'text-left'}`}>
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-green-600 dark:text-brand-green-400">
                {t('brandPriority')}
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-900 dark:text-white tracking-tight">
                {t('whyChooseUsTitle')}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {t('whyChooseUsSub')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((item) => (
                <div
                  key={item.title}
                  className="p-5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-navy-900/60 hover:border-navy-700/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-navy-900 text-white flex items-center justify-center mb-3">
                    <item.icon size={19} />
                  </div>
                  <h3 className="text-sm font-extrabold text-navy-900 dark:text-white">{item.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <span>{t('navAbout')}</span>
                <ArrowRight size={15} className={isRtl ? 'rotate-180' : ''} />
              </button>
              <button
                onClick={() => onNavigate('facilities')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-white/20 text-navy-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 text-sm font-bold transition-colors cursor-pointer"
              >
                <span>{t('navFacilities')}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIALISTS PREVIEW */}
      <section className="py-16 sm:py-20 bg-navy-50/70 dark:bg-navy-900/70 border-y border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-green-600 dark:text-brand-green-400">
                {t('navDoctors')}
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-navy-900 dark:text-white">
                {t('viewDoctorsBtn')}
              </h2>
            </div>
            <button
              onClick={() => onNavigate('doctors')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 dark:text-brand-green-400 hover:text-brand-green-600 transition-colors cursor-pointer"
            >
              <span>{t('viewDeptsBtn')}</span>
              <ArrowRight size={15} className={isRtl ? 'rotate-180' : ''} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.slice(0, 4).map((doc) => {
              const dept = departments.find((d) => d.id === doc.departmentId);
              return (
                <div
                  key={doc.id}
                  className="bg-white dark:bg-navy-950 rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
                >
                  <div className="h-56 overflow-hidden bg-slate-200 dark:bg-navy-900 relative">
                    <img
                      src={doc.image}
                      alt={doc.name[currentLang] || doc.name.en}
                      className="w-full h-full object-cover object-top"
                    />
                    {dept && (
                      <span className="absolute top-3 start-3 px-2.5 py-1 rounded-md bg-navy-900/90 text-white text-[11px] font-bold">
                        {dept.name[currentLang] || dept.name.en}
                      </span>
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="text-base font-extrabold text-navy-900 dark:text-white">
                      {doc.name[currentLang] || doc.name.en}
                    </h3>
                    <p className="text-xs text-brand-green-600 dark:text-brand-green-400 font-semibold mt-1 line-clamp-2">
                      {doc.qualifications[currentLang] || doc.qualifications.en}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                      {doc.experience[currentLang] || doc.experience.en} · {doc.timing}
                    </p>
                    <button
                      onClick={() => onBookDoctor(doc.departmentId, doc.id)}
                      className="mt-auto pt-4 w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-navy-50 dark:bg-navy-900 hover:bg-brand-green-600 text-navy-900 dark:text-white hover:text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Calendar size={14} />
                      <span>{t('bookWithDoctor')}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3-STEP PATIENT CARE JOURNEY */}
      <section className="py-16 bg-white dark:bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {journey.map((item) => (
              <div
                key={item.step}
                className="relative p-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-navy-900/50"
              >
                <span className="font-brand text-3xl font-extrabold text-brand-green-600/25 dark:text-brand-green-400/30">
                  {item.step}
                </span>
                <h3 className="mt-1 text-base font-extrabold text-navy-900 dark:text-white">
                  {item.title[currentLang]}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc[currentLang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFICIAL CONTACT BANNER — Directly echoing the letterhead (Image 2) wave/curved card */}
      <section className="pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-navy-950">
        <div className="max-w-7xl mx-auto rounded-2xl overflow-hidden shadow-xl border border-navy-900/10 bg-navy-900 text-white grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-8 sm:p-10 bg-white text-navy-900 flex flex-col justify-between gap-6 border-b-4 lg:border-b-0 lg:border-e-[6px] border-brand-green-600">
            <div className="flex items-center gap-4">
              <img
                src="/images/alhayat-logo.png"
                alt="Alhayat Medical Complex Emblem"
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0"
              />
              <div>
                <h2 className="font-brand text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-wide">
                  ALHAYAT
                </h2>
                <p className="text-xs sm:text-sm font-bold text-brand-green-600 tracking-[0.16em] uppercase">
                  — MEDICAL COMPLEX —
                </p>
                <p className="text-xs font-bold text-navy-900/80 tracking-[0.28em] uppercase mt-0.5">
                  KHOST
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-700 font-semibold">
              <span className="inline-flex items-center gap-1.5 text-brand-green-700">
                <CheckCircle2 size={14} /> {t('brandPriority')}
              </span>
              <span className="inline-flex items-center gap-1.5 text-navy-900">
                <CheckCircle2 size={14} /> {t('brandMotto247')}
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate('appointment')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <Calendar size={16} />
                <span>{t('bookNowBtn')}</span>
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <span>{t('navContact')}</span>
                <ArrowRight size={15} className={isRtl ? 'rotate-180' : ''} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 p-8 sm:p-10 bg-navy-900 bg-medical-pattern flex flex-col justify-center space-y-4">
            <a
              href={`tel:${config.generalPhone}`}
              dir="ltr"
              className="flex items-center gap-3.5 text-base sm:text-lg font-bold text-white hover:text-brand-green-400 transition-colors"
            >
              <span className="w-10 h-10 rounded-full bg-brand-green-600 flex items-center justify-center shrink-0">
                <Phone size={18} />
              </span>
              <span>{config.generalPhone}</span>
            </a>

            <a
              href={`tel:${config.ambulancePhone}`}
              dir="ltr"
              className="flex items-center gap-3.5 text-base sm:text-lg font-bold text-white hover:text-brand-green-400 transition-colors"
            >
              <span className="w-10 h-10 rounded-full bg-brand-green-600 flex items-center justify-center shrink-0">
                <Phone size={18} />
              </span>
              <span>{config.ambulancePhone}</span>
            </a>

            <a
              href={`mailto:${config.email}`}
              dir="ltr"
              className="flex items-center gap-3.5 text-sm sm:text-base font-semibold text-slate-100 hover:text-brand-green-400 transition-colors break-all"
            >
              <span className="w-10 h-10 rounded-full bg-brand-green-600 flex items-center justify-center shrink-0">
                <Mail size={18} />
              </span>
              <span>{config.email}</span>
            </a>

            <div className="flex items-start gap-3.5 text-sm text-slate-200 pt-1">
              <span className="w-10 h-10 rounded-full bg-brand-green-600 flex items-center justify-center shrink-0">
                <MapPin size={18} />
              </span>
              <div>
                <div className="font-bold text-white">Near Sarobi Village, Khost, Afghanistan</div>
                <div className="text-brand-green-400 font-semibold text-xs mt-0.5">
                  {t('postalCodeLabel')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
