import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Sun,
  Moon,
  Calendar,
  Shield,
  Globe,
} from 'lucide-react';
import { Language, HospitalConfig, PageId } from '../types';
import { translations } from '../translations';

interface NavbarProps {
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  darkMode: boolean;
  onToggleDark: () => void;
  config: HospitalConfig;
}

export default function Navbar({
  currentLang,
  onLangChange,
  currentPage,
  onNavigate,
  darkMode,
  onToggleDark,
  config,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = (key: string) => translations[key]?.[currentLang] || translations[key]?.en || key;
  const isRtl = currentLang === 'ps' || currentLang === 'dr';

  const navItems: { id: PageId; label: string; emergency?: boolean }[] = [
    { id: 'home', label: t('navHome') },
    { id: 'about', label: t('navAbout') },
    { id: 'departments', label: t('navDepartments') },
    { id: 'doctors', label: t('navDoctors') },
    { id: 'facilities', label: t('navFacilities') },
    { id: 'emergency', label: t('navEmergency'), emergency: true },
    { id: 'gallery', label: t('navGallery') },
    { id: 'faq', label: t('navFaq') },
    { id: 'contact', label: t('navContact') },
  ];

  const handleNav = (id: PageId) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm">
      {/* Top Official Utility Bar — Navy matching the right side of the board & letterhead */}
      <div className="bg-navy-900 text-white border-b-2 border-brand-green-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px] sm:text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={`tel:${config.generalPhone}`}
              className="flex items-center gap-1.5 font-semibold text-white hover:text-brand-green-100 transition-colors"
              dir="ltr"
            >
              <span className="w-4 h-4 rounded-full bg-brand-green-500 flex items-center justify-center shrink-0">
                <Phone size={9} className="text-white" />
              </span>
              <span>{config.generalPhone}</span>
            </a>
            <a
              href={`tel:${config.ambulancePhone}`}
              className="hidden sm:flex items-center gap-1.5 font-semibold text-white/95 hover:text-brand-green-100 transition-colors"
              dir="ltr"
            >
              <span className="w-4 h-4 rounded-full bg-brand-green-500 flex items-center justify-center shrink-0">
                <Phone size={9} className="text-white" />
              </span>
              <span>{config.ambulancePhone}</span>
            </a>
            <a
              href={`mailto:${config.email}`}
              className="hidden lg:flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
              dir="ltr"
            >
              <Mail size={12} className="text-brand-green-400" />
              <span>{config.email}</span>
            </a>
            <span className="hidden xl:flex items-center gap-1.5 text-slate-200">
              <MapPin size={12} className="text-brand-green-400" />
              <span>Near Sarobi Village, Khost</span>
            </span>
          </div>

          <div className="flex items-center gap-2 ms-auto">
            <div className="flex items-center bg-navy-950/70 border border-white/15 rounded-md p-0.5">
              <Globe size={11} className="mx-1 text-brand-green-400 shrink-0" aria-hidden="true" />
              {(['en', 'ps', 'dr'] as Language[]).map((lng) => (
                <button
                  key={lng}
                  onClick={() => onLangChange(lng)}
                  aria-label={`Switch language to ${lng === 'en' ? 'English' : lng === 'ps' ? 'Pashto' : 'Dari'}`}
                  className={`px-1.5 py-0.5 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                    currentLang === lng
                      ? 'bg-brand-green-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {lng === 'en' ? 'EN' : lng === 'ps' ? 'پښتو' : 'دری'}
                </button>
              ))}
            </div>

            <button
              onClick={onToggleDark}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-1.5 rounded-md bg-navy-950/70 border border-white/15 text-slate-200 hover:text-white hover:border-brand-green-400 transition-colors cursor-pointer"
            >
              {darkMode ? <Sun size={13} /> : <Moon size={13} />}
            </button>

            <button
              onClick={() => handleNav('admin')}
              aria-label={t('navAdmin')}
              title={t('navAdmin')}
              className={`hidden sm:flex items-center gap-1 px-2 py-1 rounded-md border text-[11px] font-semibold transition-colors cursor-pointer ${
                currentPage === 'admin'
                  ? 'bg-brand-green-600 border-brand-green-500 text-white'
                  : 'bg-navy-950/70 border-white/15 text-slate-200 hover:text-white hover:border-brand-green-400'
              }`}
            >
              <Shield size={11} />
              <span>{t('navAdmin')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main White Sticky Navigation Bar */}
      <div className="bg-white/95 dark:bg-navy-950/95 backdrop-blur-md border-b border-slate-200 dark:border-white/10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4">
          {/* Official Brand Logo + Wordmark */}
          <button
            onClick={() => handleNav('home')}
            className={`flex items-center gap-2.5 shrink-0 cursor-pointer ${isRtl ? 'text-right' : 'text-left'}`}
            aria-label="Alhayat Medical Complex Home"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg bg-white p-0.5 flex items-center justify-center shrink-0 ring-1 ring-slate-200/80 dark:ring-white/20">
              <img
                src="/images/alhayat-logo.png"
                alt="Alhayat Medical Complex Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-none">
              <div className="font-brand text-navy-900 dark:text-white font-extrabold text-base sm:text-lg tracking-wider">
                {currentLang === 'en' ? 'ALHAYAT' : t('hospitalName')}
              </div>
              <div className="text-[10px] sm:text-[11px] font-bold text-brand-green-600 dark:text-brand-green-400 tracking-[0.12em] uppercase mt-0.5">
                {currentLang === 'en' ? 'MEDICAL COMPLEX' : t('brandPriority')}
              </div>
              {currentLang === 'en' && (
                <div className="text-[9px] font-bold text-navy-900/75 dark:text-slate-300 tracking-[0.34em] uppercase mt-0.5">
                  — KHOST —
                </div>
              )}
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Main navigation">
            {navItems.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`px-2.5 xl:px-3 py-2 rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-navy-900 text-white dark:bg-brand-green-600'
                      : item.emergency
                        ? 'text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50'
                        : 'text-slate-700 dark:text-slate-200 hover:text-navy-900 hover:bg-navy-50 dark:hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Primary CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => handleNav('appointment')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-brand-green-600 hover:bg-brand-green-700 text-white text-xs sm:text-[13px] font-bold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <Calendar size={15} />
              <span>{t('bookNowBtn')}</span>
            </button>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-white/15 text-navy-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-white/10 bg-white dark:bg-navy-950 px-4 py-4 space-y-1.5 shadow-lg">
            {navItems.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-navy-900 text-white dark:bg-brand-green-600'
                      : item.emergency
                        ? 'bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.emergency && (
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-red-600 text-white">
                      24/7
                    </span>
                  )}
                </button>
              );
            })}
            <button
              onClick={() => handleNav('admin')}
              className="w-full flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
            >
              <Shield size={16} />
              <span>{t('navAdmin')}</span>
            </button>
            <div className="pt-3 border-t border-slate-200 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={() => handleNav('appointment')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-brand-green-600 text-white text-sm font-bold cursor-pointer"
              >
                <Calendar size={16} />
                <span>{t('bookNowBtn')}</span>
              </button>
              <a
                href={`tel:${config.generalPhone}`}
                dir="ltr"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-bold"
              >
                <Phone size={16} />
                <span>{config.generalPhone}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
