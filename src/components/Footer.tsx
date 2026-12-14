import React from 'react';
import { Phone, Mail, MapPin, Clock, ChevronRight, HeartPulse } from 'lucide-react';
import { Department, HospitalConfig, Language, PageId } from '../types';
import { translations } from '../translations';

interface FooterProps {
  currentLang: Language;
  onNavigate: (page: PageId) => void;
  config: HospitalConfig;
  departments: Department[];
}

export default function Footer({ currentLang, onNavigate, config, departments }: FooterProps) {
  const t = (key: string) => translations[key]?.[currentLang] || translations[key]?.en || key;
  const year = new Date().getFullYear();

  const quickLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: t('navHome') },
    { id: 'about', label: t('navAbout') },
    { id: 'doctors', label: t('navDoctors') },
    { id: 'facilities', label: t('navFacilities') },
    { id: 'emergency', label: t('navEmergency') },
    { id: 'appointment', label: t('navAppointment') },
    { id: 'gallery', label: t('navGallery') },
    { id: 'faq', label: t('navFaq') },
    { id: 'contact', label: t('navContact') },
  ];

  return (
    <footer className="mt-auto bg-navy-950 text-slate-200 border-t-4 border-brand-green-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0 shadow-md">
                <img
                  src="/images/alhayat-logo.png"
                  alt="Alhayat Medical Complex Emblem"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <h2 className="font-brand text-white font-bold text-lg tracking-wider">
                  {currentLang === 'en' ? 'ALHAYAT' : t('hospitalName')}
                </h2>
                <p className="text-[11px] font-bold text-brand-green-400 uppercase tracking-widest">
                  {currentLang === 'en' ? 'MEDICAL COMPLEX' : t('brandPriority')}
                </p>
                <p className="text-[10px] text-slate-300 tracking-[0.2em] uppercase mt-0.5">
                  KHOST · AFGHANISTAN
                </p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-300/90">{t('footerText')}</p>

            <p className="inline-flex items-center gap-2 text-brand-green-400 text-xs font-bold uppercase tracking-[0.14em] pt-1">
              <HeartPulse size={14} className="shrink-0" />
              <span>{t('brandMotto247')}</span>
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white border-s-2 border-brand-green-500 ps-2.5">
              {t('quickLinks')}
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-2 text-xs">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="flex items-center gap-1 text-slate-300 hover:text-brand-green-400 transition-colors cursor-pointer"
                  >
                    <ChevronRight size={12} className="text-brand-green-500 shrink-0" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 5 Core Services */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white border-s-2 border-brand-green-500 ps-2.5">
              {t('patientSupport')}
            </h3>
            <ul className="space-y-2.5 text-xs">
              {departments.map((dept) => (
                <li key={dept.id}>
                  <button
                    onClick={() => onNavigate('departments')}
                    className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight size={12} className="text-brand-green-500 shrink-0" />
                    <span>{dept.name[currentLang] || dept.name.en}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex items-center gap-2 text-xs text-slate-300">
              <Clock size={14} className="text-brand-green-400 shrink-0" />
              <span>{t('workingHoursVal')}</span>
            </div>
          </div>

          {/* Official Contact Data (matching both uploaded images) */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white border-s-2 border-brand-green-500 ps-2.5">
              {t('navContact')}
            </h3>
            <div className="space-y-3 text-xs">
              <a
                href={`tel:${config.generalPhone}`}
                dir="ltr"
                className="flex items-center gap-2.5 text-white font-semibold hover:text-brand-green-400 transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-brand-green-600 text-white flex items-center justify-center shrink-0">
                  <Phone size={13} />
                </span>
                <span>{config.generalPhone}</span>
              </a>

              <a
                href={`tel:${config.ambulancePhone}`}
                dir="ltr"
                className="flex items-center gap-2.5 text-white font-semibold hover:text-brand-green-400 transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-brand-green-600 text-white flex items-center justify-center shrink-0">
                  <Phone size={13} />
                </span>
                <span>{config.ambulancePhone}</span>
              </a>

              <a
                href={`mailto:${config.email}`}
                dir="ltr"
                className="flex items-center gap-2.5 text-slate-200 hover:text-brand-green-400 transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-brand-green-600 text-white flex items-center justify-center shrink-0">
                  <Mail size={13} />
                </span>
                <span className="break-all">{config.email}</span>
              </a>

              <div className="flex items-start gap-2.5 text-slate-300 pt-1">
                <span className="w-7 h-7 rounded-full bg-brand-green-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={13} />
                </span>
                <div className="leading-relaxed">
                  <div className="text-white font-medium">
                    Near Sarobi Village, Khost, Afghanistan
                  </div>
                  <div className="text-brand-green-400 font-semibold">
                    {t('postalCodeLabel')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {year} {t('copyRightText')}
          </p>
          <div className="flex items-center gap-3">
            <span>alhayatmedicalcomplex.com</span>
            <span>•</span>
            <span className="text-brand-green-400 font-semibold">{t('brandPriority')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
