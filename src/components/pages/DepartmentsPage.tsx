import React from 'react';
import { CheckCircle2, Calendar, Clock, Phone, Stethoscope } from 'lucide-react';
import { Department, Doctor, HospitalConfig, Language } from '../../types';
import { translations } from '../../translations';
import IconHelper from '../IconHelper';

interface DepartmentsPageProps {
  currentLang: Language;
  departments: Department[];
  doctors: Doctor[];
  config: HospitalConfig;
  selectedId: string;
  onSelectId: (id: string) => void;
  onBookDepartment: (departmentId: string, doctorId?: string) => void;
}

export default function DepartmentsPage({
  currentLang,
  departments,
  doctors,
  config,
  selectedId,
  onSelectId,
  onBookDepartment,
}: DepartmentsPageProps) {
  const t = (key: string) => translations[key]?.[currentLang] || translations[key]?.en || key;
  const isRtl = currentLang === 'ps' || currentLang === 'dr';
  const activeDept = departments.find((d) => d.id === selectedId) || departments[0];
  const deptDoctors = doctors.filter((doc) => doc.departmentId === activeDept?.id);

  if (!activeDept) return null;

  const isEmergency = activeDept.id === 'emergency';

  return (
    <div className="w-full pb-16">
      {/* Header */}
      <section className="bg-navy-900 bg-medical-pattern text-white py-14">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isRtl ? 'text-right' : 'text-left'}`}>
          <p className="border-s-2 border-brand-green-500 ps-3 text-brand-green-400 text-xs font-bold uppercase tracking-[0.2em] mb-3">
            {t('servicesHeadline')}
          </p>
          <h1 className="font-brand text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            {t('navDepartments')}
          </h1>
          <p className="mt-3 text-slate-200 max-w-2xl text-sm sm:text-base">
            {currentLang === 'en'
              ? 'Explore all five core medical services featured at Alhayat Medical Complex, Khost — from routine consultations to 24/7 emergency intervention.'
              : t('hospitalTagline')}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        {/* Service Selector Tabs */}
        <div className="bg-white dark:bg-navy-950 rounded-2xl shadow-lg border border-slate-200 dark:border-white/10 p-2.5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {departments.map((dept) => {
            const active = dept.id === activeDept.id;
            const em = dept.id === 'emergency';
            return (
              <button
                key={dept.id}
                onClick={() => onSelectId(dept.id)}
                className={`flex items-center justify-center gap-2 px-3 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? em
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'bg-navy-900 dark:bg-brand-green-600 text-white shadow-sm'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-navy-50 dark:hover:bg-white/10'
                }`}
              >
                <IconHelper name={dept.icon} size={17} />
                <span className="truncate">{dept.name[currentLang] || dept.name.en}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Department Detail View */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white dark:bg-navy-950 rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden shadow-sm">
            <div className="relative h-64 sm:h-80 overflow-hidden">
              <img
                src={activeDept.image}
                alt={activeDept.name[currentLang] || activeDept.name.en}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent flex items-end p-6 sm:p-8">
                <div className="text-white">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold mb-2 ${
                      isEmergency ? 'bg-red-600' : 'bg-brand-green-600'
                    }`}
                  >
                    {activeDept.code} · {activeDept.availability?.[currentLang] || t('workingHoursVal')}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold">
                    {activeDept.name[currentLang] || activeDept.name.en}
                  </h2>
                </div>
              </div>
            </div>

            <div className={`p-6 sm:p-8 space-y-8 ${isRtl ? 'text-right' : 'text-left'}`}>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeDept.longDesc[currentLang] || activeDept.longDesc.en}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-5 rounded-xl bg-navy-50/70 dark:bg-navy-900 border border-slate-200/80 dark:border-white/10">
                  <h3 className="text-sm font-extrabold text-navy-900 dark:text-white uppercase tracking-wider mb-3.5">
                    {currentLang === 'en' ? 'Key Services' : currentLang === 'ps' ? 'مهم خدمات' : 'خدمات کلیدی'}
                  </h3>
                  <ul className="space-y-2.5">
                    {(activeDept.services[currentLang] || activeDept.services.en).map((s) => (
                      <li key={s} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                        <CheckCircle2 size={16} className="text-brand-green-600 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-brand-green-50/70 dark:bg-brand-green-700/15 border border-brand-green-100 dark:border-brand-green-700/40">
                  <h3 className="text-sm font-extrabold text-navy-900 dark:text-white uppercase tracking-wider mb-3.5">
                    {currentLang === 'en' ? 'Treatments & Care' : currentLang === 'ps' ? 'درملنې او پروتوکولونه' : 'درمان‌ها و مراقبت‌ها'}
                  </h3>
                  <ul className="space-y-2.5">
                    {(activeDept.treatments[currentLang] || activeDept.treatments.en).map((tr) => (
                      <li key={tr} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                        <CheckCircle2 size={16} className="text-navy-900 dark:text-brand-green-400 shrink-0 mt-0.5" />
                        <span>{tr}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-5">
            <div className={`p-6 rounded-2xl text-white shadow-md ${isEmergency ? 'bg-red-700' : 'bg-navy-900'}`}>
              <h3 className="text-lg font-extrabold">
                {isEmergency
                  ? currentLang === 'en'
                    ? 'Need Urgent Emergency Care?'
                    : 'عاجله مرسته پکار ده؟'
                  : currentLang === 'en'
                    ? 'Schedule a Visit'
                    : t('bookNowBtn')}
              </h3>
              <p className="mt-2 text-xs text-white/85 leading-relaxed">
                {isEmergency
                  ? currentLang === 'en'
                    ? 'Our emergency & ambulance lines operate 24/7 across Khost.'
                    : t('emergencyOpen24h')
                  : t('appointmentSectionSub')}
              </p>

              <div className="mt-5 space-y-2.5">
                <a
                  href={`tel:${isEmergency ? config.emergencyPhone : config.generalPhone}`}
                  dir="ltr"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-white text-navy-900 font-bold text-sm"
                >
                  <Phone size={16} />
                  <span>{isEmergency ? config.emergencyPhone : config.generalPhone}</span>
                </a>
                <button
                  onClick={() => onBookDepartment(activeDept.id)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-green-600 hover:bg-brand-green-500 text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  <Calendar size={16} />
                  <span>{t('bookNowBtn')}</span>
                </button>
              </div>
            </div>

            {deptDoctors.length > 0 && (
              <div className="p-6 rounded-2xl bg-white dark:bg-navy-950 border border-slate-200 dark:border-white/10 space-y-4">
                <h3 className="text-sm font-extrabold text-navy-900 dark:text-white flex items-center gap-2">
                  <Stethoscope size={17} className="text-brand-green-600" />
                  <span>{t('navDoctors')}</span>
                </h3>
                {deptDoctors.map((doc) => (
                  <div key={doc.id} className="flex items-center gap-3.5 p-3 rounded-xl bg-slate-50 dark:bg-navy-900">
                    <img
                      src={doc.image}
                      alt={doc.name[currentLang] || doc.name.en}
                      className="w-14 h-14 rounded-xl object-cover object-top shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-extrabold text-navy-900 dark:text-white truncate">
                        {doc.name[currentLang] || doc.name.en}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                        <Clock size={11} /> {doc.timing}
                      </div>
                      <button
                        onClick={() => onBookDepartment(activeDept.id, doc.id)}
                        className="mt-1.5 text-xs font-bold text-brand-green-600 hover:underline cursor-pointer"
                      >
                        {t('bookWithDoctor')}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
