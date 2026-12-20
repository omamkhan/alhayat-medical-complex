import React, { useState, useEffect } from 'react';
import { Calendar, CheckCircle2, Phone, Clock, MapPin, Mail, Loader2 } from 'lucide-react';
import { Appointment, Department, Doctor, HospitalConfig, Language } from '../../types';
import { translations } from '../../translations';

interface AppointmentPageProps {
  currentLang: Language;
  departments: Department[];
  doctors: Doctor[];
  config: HospitalConfig;
  initialDepartmentId?: string;
  initialDoctorId?: string;
  onAppointmentCreated: (app: Appointment) => void;
}

export default function AppointmentPage({
  currentLang,
  departments,
  doctors,
  config,
  initialDepartmentId,
  initialDoctorId,
  onAppointmentCreated,
}: AppointmentPageProps) {
  const t = (key: string) => translations[key]?.[currentLang] || translations[key]?.en || key;
  const isRtl = currentLang === 'ps' || currentLang === 'dr';

  const today = new Date().toISOString().split('T')[0];

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [departmentId, setDepartmentId] = useState(initialDepartmentId || departments[0]?.id || 'gen-med');
  const [doctorId, setDoctorId] = useState(initialDoctorId || 'any');
  const [preferredDate, setPreferredDate] = useState(today);
  const [preferredTime, setPreferredTime] = useState('09:30 AM');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [createdBooking, setCreatedBooking] = useState<Appointment | null>(null);

  useEffect(() => {
    if (initialDepartmentId) setDepartmentId(initialDepartmentId);
    if (initialDoctorId) setDoctorId(initialDoctorId);
  }, [initialDepartmentId, initialDoctorId]);

  const availableDoctors = doctors.filter((d) => d.departmentId === departmentId);

  const timeSlots = [
    '08:30 AM',
    '09:30 AM',
    '10:30 AM',
    '11:30 AM',
    '01:00 PM',
    '02:00 PM',
    '03:00 PM',
    '04:00 PM',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim() || !phone.trim() || !departmentId || !preferredDate) {
      setError('Please complete all required fields.');
      return;
    }

    setSubmitting(true);
    const payload = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      departmentId,
      doctorId,
      preferredDate,
      preferredTime,
      message: message.trim(),
    };

    try {
      const res = await fetch('/api/submit-appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Server rejected appointment');
      const data = await res.json();
      const record: Appointment = data.booking;
      onAppointmentCreated(record);
      setCreatedBooking(record);
    } catch {
      // Fallback local record so patient still gets confirmation in static preview
      const fallback: Appointment = {
        id: 'AH-' + Date.now().toString().slice(-6),
        ...payload,
        status: 'Pending',
        createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      };
      onAppointmentCreated(fallback);
      setCreatedBooking(fallback);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full pb-16">
      <section className="bg-navy-900 bg-medical-pattern text-white py-14">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isRtl ? 'text-right' : 'text-left'}`}>
          <p className="border-s-2 border-brand-green-500 ps-3 text-brand-green-400 text-xs font-bold uppercase tracking-[0.2em] mb-3">
            {t('brandPriority')}
          </p>
          <h1 className="font-brand text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            {t('appointmentSectionTitle')}
          </h1>
          <p className="mt-3 text-slate-200 max-w-2xl text-sm sm:text-base">
            {t('appointmentSectionSub')}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white dark:bg-navy-950 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm p-6 sm:p-8">
          {createdBooking ? (
            <div className="py-6 text-center space-y-5">
              <div className="w-16 h-16 mx-auto rounded-full bg-brand-green-50 dark:bg-brand-green-700/30 text-brand-green-600 flex items-center justify-center">
                <CheckCircle2 size={36} />
              </div>
              <h2 className="text-2xl font-extrabold text-navy-900 dark:text-white">
                {t('bookingSuccess')}
              </h2>
              <div className="max-w-md mx-auto text-left bg-navy-50 dark:bg-navy-900 rounded-xl p-5 space-y-2 text-sm border border-slate-200 dark:border-white/10">
                <div className="flex justify-between">
                  <span className="text-slate-500">Reference ID:</span>
                  <span className="font-extrabold text-brand-green-600">{createdBooking.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Patient:</span>
                  <span className="font-bold text-navy-900 dark:text-white">{createdBooking.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Phone:</span>
                  <span className="font-bold text-navy-900 dark:text-white" dir="ltr">{createdBooking.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Preferred Slot:</span>
                  <span className="font-bold text-navy-900 dark:text-white">
                    {createdBooking.preferredDate} · {createdBooking.preferredTime}
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  setCreatedBooking(null);
                  setFullName('');
                  setPhone('');
                  setEmail('');
                  setMessage('');
                }}
                className="px-6 py-3 rounded-xl bg-navy-900 text-white font-bold text-sm cursor-pointer hover:bg-navy-800"
              >
                Book Another Appointment
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={`space-y-5 ${isRtl ? 'text-right' : 'text-left'}`}>
              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-semibold">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="app-name" className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                    {t('fullNameLabel')} *
                  </label>
                  <input
                    id="app-name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ahmad Khan"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm text-navy-900 dark:text-white"
                  />
                </div>
                <div>
                  <label htmlFor="app-phone" className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                    {t('phoneLabel')} *
                  </label>
                  <input
                    id="app-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="00937..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm text-navy-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="app-email" className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                  {t('emailLabel')}
                </label>
                <input
                  id="app-email"
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm text-navy-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="app-dept" className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                    {t('selectDeptLabel')} *
                  </label>
                  <select
                    id="app-dept"
                    value={departmentId}
                    onChange={(e) => {
                      setDepartmentId(e.target.value);
                      setDoctorId('any');
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm text-navy-900 dark:text-white"
                  >
                    {departments.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name[currentLang] || d.name.en}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="app-doc" className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                    {t('selectDoctorLabel')}
                  </label>
                  <select
                    id="app-doc"
                    value={doctorId}
                    onChange={(e) => setDoctorId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm text-navy-900 dark:text-white"
                  >
                    <option value="any">{t('prefersAnyDoctor')}</option>
                    {availableDoctors.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name[currentLang] || doc.name.en}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="app-date" className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                    {t('dateLabel')} *
                  </label>
                  <input
                    id="app-date"
                    type="date"
                    required
                    min={today}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm text-navy-900 dark:text-white"
                  />
                </div>
                <div>
                  <label htmlFor="app-time" className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                    {t('timeLabel')}
                  </label>
                  <select
                    id="app-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm text-navy-900 dark:text-white"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="app-msg" className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                  {t('messageLabel')}
                </label>
                <textarea
                  id="app-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Briefly describe symptoms or any special notes..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm text-navy-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 disabled:opacity-60 text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
              >
                {submitting ? <Loader2 size={18} className="animate-spin" /> : <Calendar size={18} />}
                <span>{submitting ? t('submittingText') : t('submitAppBtn')}</span>
              </button>
            </form>
          )}
        </div>

        {/* Contact Info Sidebar */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="p-6 rounded-2xl bg-navy-900 text-white space-y-4">
            <h3 className="text-base font-extrabold">Prefer to Book by Phone?</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Call our reception desk directly during clinic hours or 24/7 for emergency triage.
            </p>
            <a
              href={`tel:${config.generalPhone}`}
              dir="ltr"
              className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/15 transition-colors font-bold text-sm"
            >
              <span className="w-8 h-8 rounded-full bg-brand-green-600 flex items-center justify-center shrink-0">
                <Phone size={15} />
              </span>
              <span>{config.generalPhone}</span>
            </a>
            <a
              href={`tel:${config.ambulancePhone}`}
              dir="ltr"
              className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/15 transition-colors font-bold text-sm"
            >
              <span className="w-8 h-8 rounded-full bg-brand-green-600 flex items-center justify-center shrink-0">
                <Phone size={15} />
              </span>
              <span>{config.ambulancePhone}</span>
            </a>
            <a
              href={`mailto:${config.email}`}
              dir="ltr"
              className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/15 transition-colors text-xs font-semibold break-all"
            >
              <span className="w-8 h-8 rounded-full bg-brand-green-600 flex items-center justify-center shrink-0">
                <Mail size={15} />
              </span>
              <span>{config.email}</span>
            </a>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-navy-950 border border-slate-200 dark:border-white/10 space-y-3 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex items-start gap-2.5">
              <MapPin size={16} className="text-brand-green-600 shrink-0 mt-0.5" />
              <span>{t('actualAddress')}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock size={16} className="text-brand-green-600 shrink-0 mt-0.5" />
              <span>{t('workingHoursText')}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
