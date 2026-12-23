import React, { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LightboxModal from './components/LightboxModal';

import HomePage from './components/pages/HomePage';
import AboutPage from './components/pages/AboutPage';
import DepartmentsPage from './components/pages/DepartmentsPage';
import DoctorsPage from './components/pages/DoctorsPage';
import FacilitiesPage from './components/pages/FacilitiesPage';
import EmergencyPage from './components/pages/EmergencyPage';
import AppointmentPage from './components/pages/AppointmentPage';
import GalleryPage from './components/pages/GalleryPage';
import FaqPage from './components/pages/FaqPage';
import ContactPage from './components/pages/ContactPage';
import AdminDashboard from './components/pages/AdminDashboard';

import {
  Appointment,
  ContactMessage,
  Department,
  Doctor,
  HospitalConfig,
  Language,
  PageId,
} from './types';
import { initialDepartments } from './data/departmentsData';
import { initialDoctors } from './data/doctorsData';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'departments',
  'doctors',
  'facilities',
  'emergency',
  'appointment',
  'gallery',
  'faq',
  'contact',
  'admin',
];

const STALE_PHONES = new Set(['0093788115472', '+93708224110', '+93 70 822 4110', '+93 79 111 2233']);

const defaultConfig: HospitalConfig = {
  announcement: {
    en: '24/7 Care With Compassion — Your Health, Our Priority · Near Sarobi Village, Khost (Postal Code: 2559)',
    ps: '۲۴/۷ د شفقت سره پاملرنه — ستاسو روغتیا زموږ لومړیتوب دی · سروبي کلي ته څېرمه، خوست (2559)',
    dr: 'مراقبت ۲۴/۷ با شفقت — سلامتی شما، اولویت ما · نزدیک قریه سروبی، خوست (2559)',
  },
  emergencyPhone: '0093766864121',
  ambulancePhone: '0093766003480',
  generalPhone: '0093766864121',
  email: 'Info@alhayatmedicalcomplex.com',
  postalCode: '2559',
  address: {
    en: 'Near Sarobi Village, Khost, Afghanistan — Postal Code: 2559',
    ps: 'د سروبي کلي ته څېرمه، خوست، افغانستان — پوسټل کوډ: 2559',
    dr: 'نزدیک قریه سروبی، خوست، افغانستان — کد پستی: 2559',
  },
  workingHours: {
    en: 'Saturday – Thursday: 8:00 AM – 5:00 PM (Emergency & Pharmacy 24/7)',
    ps: 'شنبه تر پنجشنبه: ۸:۰۰ تر ۵:۰۰ (عاجل او درملتون ۲۴/۷)',
    dr: 'شنبه تا پنجشنبه: ۸:۰۰ الی ۵:۰۰ (اورژانس و داروخانه ۲۴/۷)',
  },
};

function sanitizeConfig(cfg: Partial<HospitalConfig> | null): HospitalConfig {
  if (!cfg) return defaultConfig;
  return {
    ...defaultConfig,
    ...cfg,
    emergencyPhone:
      cfg.emergencyPhone && !STALE_PHONES.has(cfg.emergencyPhone)
        ? cfg.emergencyPhone
        : defaultConfig.emergencyPhone,
    ambulancePhone:
      cfg.ambulancePhone && !STALE_PHONES.has(cfg.ambulancePhone)
        ? cfg.ambulancePhone
        : defaultConfig.ambulancePhone,
    generalPhone:
      cfg.generalPhone && !STALE_PHONES.has(cfg.generalPhone)
        ? cfg.generalPhone
        : defaultConfig.generalPhone,
    email: cfg.email || defaultConfig.email,
    postalCode: cfg.postalCode || defaultConfig.postalCode,
  };
}

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  if (VALID_PAGES.includes(hash)) return hash;
  return 'home';
}

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>(() => {
    const saved = localStorage.getItem('alhayat_lang') as Language;
    return saved === 'en' || saved === 'ps' || saved === 'dr' ? saved : 'en';
  });

  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [darkMode, setDarkMode] = useState<boolean>(() => localStorage.getItem('alhayat_dark') === 'true');
  const [showScrollTop, setShowScrollTop] = useState(false);

  const [departments, setDepartments] = useState<Department[]>(initialDepartments);
  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors);
  const [config, setConfig] = useState<HospitalConfig>(() => {
    try {
      const saved = localStorage.getItem('alhayat_config_v2');
      return saved ? sanitizeConfig(JSON.parse(saved)) : defaultConfig;
    } catch {
      return defaultConfig;
    }
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    try {
      const saved = localStorage.getItem('alhayat_appointments_v2');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [messages, setMessages] = useState<ContactMessage[]>(() => {
    try {
      const saved = localStorage.getItem('alhayat_messages_v2');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [selectedDeptId, setSelectedDeptId] = useState<string>('gen-med');
  const [preselectedDept, setPreselectedDept] = useState<string>('gen-med');
  const [preselectedDoc, setPreselectedDoc] = useState<string>('any');

  const [lightbox, setLightbox] = useState<{ open: boolean; url: string; title: string; subtitle?: string }>({
    open: false,
    url: '',
    title: '',
  });

  // Sync RTL & language
  useEffect(() => {
    const isRtl = currentLang === 'ps' || currentLang === 'dr';
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang === 'dr' ? 'fa' : currentLang;
    localStorage.setItem('alhayat_lang', currentLang);
  }, [currentLang]);

  // Sync dark mode class
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('alhayat_dark', String(darkMode));
  }, [darkMode]);

  // Listen to browser back/forward hash changes
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(hash)) {
        setCurrentPage(hash);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Scroll top visibility
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Load persisted data from Express backend (if running)
  useEffect(() => {
    fetch('/api/config')
      .then((r) => r.json())
      .then((data) => {
        if (data && data.generalPhone) setConfig(sanitizeConfig(data));
      })
      .catch(() => {});

    fetch('/api/appointments')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setAppointments(data);
      })
      .catch(() => {});

    fetch('/api/messages')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setMessages(data);
      })
      .catch(() => {});
  }, []);

  // Persist locally
  useEffect(() => {
    localStorage.setItem('alhayat_config_v2', JSON.stringify(config));
  }, [config]);

  useEffect(() => {
    localStorage.setItem('alhayat_appointments_v2', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('alhayat_messages_v2', JSON.stringify(messages));
  }, [messages]);

  const navigate = (page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookDoctor = (departmentId: string, doctorId = 'any') => {
    setPreselectedDept(departmentId);
    setPreselectedDoc(doctorId);
    navigate('appointment');
  };

  const handleSelectDepartment = (departmentId: string) => {
    setSelectedDeptId(departmentId);
    navigate('departments');
  };

  const openLightbox = (url: string, title: string, subtitle?: string) => {
    setLightbox({ open: true, url, title, subtitle });
  };

  const whatsappNumber = config.generalPhone.replace(/^00/, '').replace(/[^0-9]/g, '');

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#040d1d] text-slate-900 dark:text-slate-100 transition-colors">
      <Navbar
        currentLang={currentLang}
        onLangChange={setCurrentLang}
        currentPage={currentPage}
        onNavigate={navigate}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((d) => !d)}
        config={config}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            currentLang={currentLang}
            departments={departments}
            doctors={doctors}
            config={config}
            onNavigate={navigate}
            onBookDoctor={handleBookDoctor}
            onSelectDepartment={handleSelectDepartment}
            onOpenLightbox={openLightbox}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage currentLang={currentLang} onNavigate={navigate} onOpenLightbox={openLightbox} />
        )}
        {currentPage === 'departments' && (
          <DepartmentsPage
            currentLang={currentLang}
            departments={departments}
            doctors={doctors}
            config={config}
            selectedId={selectedDeptId}
            onSelectId={setSelectedDeptId}
            onBookDepartment={handleBookDoctor}
          />
        )}
        {currentPage === 'doctors' && (
          <DoctorsPage
            currentLang={currentLang}
            doctors={doctors}
            departments={departments}
            onBookDoctor={handleBookDoctor}
          />
        )}
        {currentPage === 'facilities' && (
          <FacilitiesPage currentLang={currentLang} config={config} onNavigate={navigate} />
        )}
        {currentPage === 'emergency' && <EmergencyPage currentLang={currentLang} config={config} />}
        {currentPage === 'appointment' && (
          <AppointmentPage
            currentLang={currentLang}
            departments={departments}
            doctors={doctors}
            config={config}
            initialDepartmentId={preselectedDept}
            initialDoctorId={preselectedDoc}
            onAppointmentCreated={(app) => setAppointments((prev) => [app, ...prev])}
          />
        )}
        {currentPage === 'gallery' && (
          <GalleryPage currentLang={currentLang} onOpenLightbox={openLightbox} />
        )}
        {currentPage === 'faq' && <FaqPage currentLang={currentLang} config={config} />}
        {currentPage === 'contact' && (
          <ContactPage
            currentLang={currentLang}
            config={config}
            onMessageCreated={(msg) => setMessages((prev) => [msg, ...prev])}
            onOpenLightbox={openLightbox}
          />
        )}
        {currentPage === 'admin' && (
          <AdminDashboard
            currentLang={currentLang}
            departments={departments}
            onChangeDepartments={setDepartments}
            doctors={doctors}
            onChangeDoctors={setDoctors}
            appointments={appointments}
            onChangeAppointments={setAppointments}
            messages={messages}
            onChangeMessages={setMessages}
            config={config}
            onChangeConfig={setConfig}
          />
        )}
      </main>

      <Footer
        currentLang={currentLang}
        onNavigate={navigate}
        config={config}
        departments={departments}
      />

      {/* Floating WhatsApp & Scroll-to-Top Controls */}
      <div className="fixed bottom-5 end-5 z-40 flex flex-col gap-2.5 items-end">
        {showScrollTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            className="w-11 h-11 rounded-full bg-navy-900 hover:bg-navy-800 text-white shadow-lg border border-white/15 flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
          >
            <ArrowUp size={18} />
          </button>
        )}
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message Alhayat Medical Complex on WhatsApp"
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-brand-green-600 hover:bg-brand-green-500 text-white shadow-xl transition-transform hover:scale-105"
        >
          <MessageCircle size={20} />
          <span className="hidden sm:inline text-xs font-bold">WhatsApp</span>
        </a>
      </div>

      <LightboxModal
        isOpen={lightbox.open}
        imageUrl={lightbox.url}
        title={lightbox.title}
        subtitle={lightbox.subtitle}
        onClose={() => setLightbox((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
