import React, { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { Language } from '../../types';
import { galleryData } from '../../data/galleryData';
import { translations } from '../../translations';

interface GalleryPageProps {
  currentLang: Language;
  onOpenLightbox: (url: string, title: string, subtitle?: string) => void;
}

export default function GalleryPage({ currentLang, onOpenLightbox }: GalleryPageProps) {
  const t = (key: string) => translations[key]?.[currentLang] || translations[key]?.en || key;
  const isRtl = currentLang === 'ps' || currentLang === 'dr';
  const [filter, setFilter] = useState('all');

  const categories = [
    { key: 'all', label: { en: 'All Photos', ps: 'ټول انځورونه', dr: 'همه تصاویر' } },
    { key: 'infra', label: { en: 'Hospital & Signboard', ps: 'روغتون او لوحه', dr: 'شفاخانه و تابلو' } },
    { key: 'diagnostics', label: { en: 'Diagnostics & Lab', ps: 'تشخیص او لابراتوار', dr: 'تشخیص و آزمایشگاه' } },
    { key: 'surgery', label: { en: 'Surgical Unit', ps: 'جراحي خونه', dr: 'اتاق عمل' } },
    { key: 'rooms', label: { en: 'Inpatient Wards', ps: 'بستري خونې', dr: 'بخش بستری' } },
    { key: 'pediatric', label: { en: 'Pediatrics', ps: 'اطفال', dr: 'اطفال' } },
  ];

  const items = filter === 'all' ? galleryData : galleryData.filter((i) => i.categoryKey === filter);

  return (
    <div className="w-full pb-16">
      <section className="bg-navy-900 bg-medical-pattern text-white py-14">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isRtl ? 'text-right' : 'text-left'}`}>
          <p className="border-s-2 border-brand-green-500 ps-3 text-brand-green-400 text-xs font-bold uppercase tracking-[0.2em] mb-3">
            {t('hospitalName')}
          </p>
          <h1 className="font-brand text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            {t('navGallery')}
          </h1>
          <p className="mt-3 text-slate-200 max-w-2xl text-sm sm:text-base">
            Take a closer look at our official entrance board, diagnostic departments, surgical theater, and clean patient wards.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setFilter(cat.key)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                filter === cat.key
                  ? 'bg-navy-900 text-white dark:bg-brand-green-600'
                  : 'bg-white dark:bg-navy-950 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:border-brand-green-500'
              }`}
            >
              {cat.label[currentLang]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() =>
                onOpenLightbox(
                  item.image,
                  item.title[currentLang] || item.title.en,
                  item.category[currentLang] || item.category.en
                )
              }
              className={`group relative rounded-2xl overflow-hidden bg-slate-200 dark:bg-navy-900 border border-slate-200 dark:border-white/10 shadow-xs hover:shadow-xl transition-all text-left cursor-zoom-in ${
                item.featured && filter === 'all' ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
              }`}
            >
              <img
                src={item.image}
                alt={item.title[currentLang] || item.title.en}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent flex items-end justify-between p-5">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded bg-brand-green-600 text-white text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    {item.category[currentLang] || item.category.en}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold text-white">
                    {item.title[currentLang] || item.title.en}
                  </h3>
                </div>
                <span className="w-9 h-9 rounded-lg bg-white/15 text-white flex items-center justify-center shrink-0 group-hover:bg-brand-green-600 transition-colors">
                  <ZoomIn size={16} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
