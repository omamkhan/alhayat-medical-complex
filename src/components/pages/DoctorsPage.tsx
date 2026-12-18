import React, { useState } from 'react';
import { Calendar, Clock, Phone, Mail, Search } from 'lucide-react';
import { Department, Doctor, Language } from '../../types';
import { translations } from '../../translations';

interface DoctorsPageProps {
  currentLang: Language;
  doctors: Doctor[];
  departments: Department[];
  onBookDoctor: (departmentId: string, doctorId: string) => void;
}

export default function DoctorsPage({ currentLang, doctors, departments, onBookDoctor }: DoctorsPageProps) {
  const t = (key: string) => translations[key]?.[currentLang] || translations[key]?.en || key;
  const isRtl = currentLang === 'ps' || currentLang === 'dr';
  const [filterDept, setFilterDept] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = doctors.filter((doc) => {
    const matchesDept = filterDept === 'all' || doc.departmentId === filterDept;
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q ||
      doc.name.en.toLowerCase().includes(q) ||
      doc.name.ps.toLowerCase().includes(q) ||
      doc.name.dr.toLowerCase().includes(q) ||
      doc.qualifications.en.toLowerCase().includes(q);
    return matchesDept && matchesQ;
  });

  return (
    <div className="w-full pb-16">
      <section className="bg-navy-900 bg-medical-pattern text-white py-14">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isRtl ? 'text-right' : 'text-left'}`}>
          <p className="border-s-2 border-brand-green-500 ps-3 text-brand-green-400 text-xs font-bold uppercase tracking-[0.2em] mb-3">
            {t('expertDoctors')}
          </p>
          <h1 className="font-brand text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            {t('navDoctors')}
          </h1>
          <p className="mt-3 text-slate-200 max-w-2xl text-sm sm:text-base">
            {t('expertDoctorsDesc')}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Filters */}
        <div className="bg-white dark:bg-navy-950 rounded-2xl border border-slate-200 dark:border-white/10 p-4 flex flex-col lg:flex-row gap-4 lg:items-center justify-between shadow-xs">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilterDept('all')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                filterDept === 'all'
                  ? 'bg-navy-900 text-white dark:bg-brand-green-600'
                  : 'bg-slate-100 dark:bg-navy-900 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-navy-800'
              }`}
            >
              {currentLang === 'en' ? 'All Specialists' : currentLang === 'ps' ? 'ټول ډاکټران' : 'همه پزشکان'}
            </button>
            {departments.map((d) => (
              <button
                key={d.id}
                onClick={() => setFilterDept(d.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  filterDept === d.id
                    ? 'bg-navy-900 text-white dark:bg-brand-green-600'
                    : 'bg-slate-100 dark:bg-navy-900 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-navy-800'
                }`}
              >
                {d.name[currentLang] || d.name.en}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64 shrink-0">
            <Search size={15} className="absolute start-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={currentLang === 'en' ? 'Search doctor...' : 'لټون...'}
              aria-label="Search doctors"
              className="w-full ps-9 pe-3 py-2 rounded-lg border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm text-navy-900 dark:text-white"
            />
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-14 bg-white dark:bg-navy-950 rounded-2xl border border-slate-200 dark:border-white/10">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No doctors matched your filter. Try clearing the search.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((doc) => {
              const dept = departments.find((d) => d.id === doc.departmentId);
              return (
                <article
                  key={doc.id}
                  className="bg-white dark:bg-navy-950 rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
                >
                  <div className="relative h-64 bg-slate-200 dark:bg-navy-900 overflow-hidden">
                    <img
                      src={doc.image}
                      alt={doc.name[currentLang] || doc.name.en}
                      className="w-full h-full object-cover object-top"
                    />
                    {dept && (
                      <span className="absolute top-3 start-3 px-3 py-1 rounded-md bg-navy-900/90 text-white text-xs font-bold">
                        {dept.name[currentLang] || dept.name.en}
                      </span>
                    )}
                  </div>
                  <div className={`p-6 flex-1 flex flex-col ${isRtl ? 'text-right' : 'text-left'}`}>
                    <h2 className="text-lg font-extrabold text-navy-900 dark:text-white">
                      {doc.name[currentLang] || doc.name.en}
                    </h2>
                    <p className="mt-1 text-xs font-semibold text-brand-green-600 dark:text-brand-green-400">
                      {doc.qualifications[currentLang] || doc.qualifications.en}
                    </p>
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {doc.experience[currentLang] || doc.experience.en}
                    </p>

                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/10 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                      <div className="flex items-center gap-2">
                        <Clock size={14} className="text-brand-green-600 shrink-0" />
                        <span>
                          {doc.days[currentLang] || doc.days.en} · {doc.timing}
                        </span>
                      </div>
                      <a
                        href={`tel:${doc.contact}`}
                        dir="ltr"
                        className="flex items-center gap-2 hover:text-navy-900 dark:hover:text-white font-semibold"
                      >
                        <Phone size={14} className="text-navy-900 dark:text-brand-green-400 shrink-0" />
                        <span>{doc.contact}</span>
                      </a>
                      <a
                        href={`mailto:${doc.email}`}
                        dir="ltr"
                        className="flex items-center gap-2 hover:text-navy-900 dark:hover:text-white truncate"
                      >
                        <Mail size={14} className="text-navy-900 dark:text-brand-green-400 shrink-0" />
                        <span className="truncate">{doc.email}</span>
                      </a>
                    </div>

                    <button
                      onClick={() => onBookDoctor(doc.departmentId, doc.id)}
                      className="mt-5 w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                    >
                      <Calendar size={15} />
                      <span>{t('bookWithDoctor')}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
