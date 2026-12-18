import React from 'react';
import { CheckCircle2, Calendar, Phone } from 'lucide-react';
import { HospitalConfig, Language, PageId } from '../../types';
import { facilitiesData } from '../../data/facilitiesData';
import { translations } from '../../translations';
import IconHelper from '../IconHelper';

interface FacilitiesPageProps {
  currentLang: Language;
  config: HospitalConfig;
  onNavigate: (page: PageId) => void;
}

export default function FacilitiesPage({ currentLang, config, onNavigate }: FacilitiesPageProps) {
  const t = (key: string) => translations[key]?.[currentLang] || translations[key]?.en || key;
  const isRtl = currentLang === 'ps' || currentLang === 'dr';

  return (
    <div className="w-full pb-16">
      <section className="bg-navy-900 bg-medical-pattern text-white py-14">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isRtl ? 'text-right' : 'text-left'}`}>
          <p className="border-s-2 border-brand-green-500 ps-3 text-brand-green-400 text-xs font-bold uppercase tracking-[0.2em] mb-3">
            {t('qualityEquipment')}
          </p>
          <h1 className="font-brand text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            {t('navFacilities')}
          </h1>
          <p className="mt-3 text-slate-200 max-w-2xl text-sm sm:text-base">
            {t('qualityEquipmentDesc')}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilitiesData.map((fac) => (
            <article
              key={fac.id}
              className="bg-white dark:bg-navy-950 rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
            >
              <div className="relative h-52 overflow-hidden bg-slate-200 dark:bg-navy-900">
                <img
                  src={fac.image}
                  alt={fac.name[currentLang] || fac.name.en}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 start-3 w-10 h-10 rounded-xl bg-navy-900/90 text-brand-green-400 flex items-center justify-center shadow-md">
                  <IconHelper name={fac.icon} size={20} />
                </div>
              </div>
              <div className={`p-6 flex-1 flex flex-col ${isRtl ? 'text-right' : 'text-left'}`}>
                <h2 className="text-lg font-extrabold text-navy-900 dark:text-white">
                  {fac.name[currentLang] || fac.name.en}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {fac.desc[currentLang] || fac.desc.en}
                </p>
                {fac.highlights && (
                  <ul className="mt-4 pt-4 border-t border-slate-100 dark:border-white/10 space-y-2">
                    {(fac.highlights[currentLang] || fac.highlights.en).map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs font-semibold text-navy-900 dark:text-slate-200">
                        <CheckCircle2 size={14} className="text-brand-green-600 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="rounded-2xl bg-navy-900 bg-medical-pattern text-white p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold">{t('brandMotto247')}</h3>
            <p className="text-sm text-slate-200 mt-1">{t('actualAddress')}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${config.generalPhone}`}
              dir="ltr"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-navy-900 text-sm font-bold"
            >
              <Phone size={16} />
              <span>{config.generalPhone}</span>
            </a>
            <button
              onClick={() => onNavigate('appointment')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-green-600 hover:bg-brand-green-500 text-white text-sm font-bold cursor-pointer"
            >
              <Calendar size={16} />
              <span>{t('bookNowBtn')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
