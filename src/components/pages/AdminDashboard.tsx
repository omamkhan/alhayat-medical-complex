import React, { useState } from 'react';
import {
  Shield,
  Calendar,
  Inbox,
  Users,
  Settings,
  Trash2,
  Check,
  Save,
  Key,
  LogOut,
  CheckCircle2,
} from 'lucide-react';
import {
  Appointment,
  ContactMessage,
  Department,
  Doctor,
  HospitalConfig,
  Language,
} from '../../types';

interface AdminDashboardProps {
  currentLang: Language;
  departments: Department[];
  onChangeDepartments: (depts: Department[]) => void;
  doctors: Doctor[];
  onChangeDoctors: (docs: Doctor[]) => void;
  appointments: Appointment[];
  onChangeAppointments: (apps: Appointment[]) => void;
  messages: ContactMessage[];
  onChangeMessages: (msgs: ContactMessage[]) => void;
  config: HospitalConfig;
  onChangeConfig: (cfg: HospitalConfig) => void;
}

export default function AdminDashboard({
  departments,
  doctors,
  appointments,
  onChangeAppointments,
  messages,
  onChangeMessages,
  config,
  onChangeConfig,
}: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [tab, setTab] = useState<'appointments' | 'messages' | 'directory' | 'settings'>('appointments');
  const [toast, setToast] = useState('');

  const [genPhone, setGenPhone] = useState(config.generalPhone);
  const [emergPhone, setEmergPhone] = useState(config.emergencyPhone);
  const [ambPhone, setAmbPhone] = useState(config.ambulancePhone);
  const [email, setEmail] = useState(config.email);
  const [addrEn, setAddrEn] = useState(config.address.en);
  const [hoursEn, setHoursEn] = useState(config.workingHours.en);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1234' || pin.toLowerCase() === 'admin') {
      setAuthenticated(true);
      setError('');
      setPin('');
    } else {
      setError('Invalid PIN. Use the staff PIN to access.');
    }
  };

  const updateAppointmentStatus = (id: string, status: Appointment['status']) => {
    onChangeAppointments(appointments.map((a) => (a.id === id ? { ...a, status } : a)));
    fetch(`/api/appointments/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    }).catch(() => {});
    notify('Appointment status updated.');
  };

  const deleteAppointment = (id: string) => {
    if (!window.confirm('Delete this appointment permanently?')) return;
    onChangeAppointments(appointments.filter((a) => a.id !== id));
    fetch(`/api/appointments/${id}`, { method: 'DELETE' }).catch(() => {});
    notify('Appointment removed.');
  };

  const markMessageRead = (id: string) => {
    onChangeMessages(messages.map((m) => (m.id === id ? { ...m, status: 'Read' } : m)));
    fetch(`/api/messages/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Read' }),
    }).catch(() => {});
    notify('Message marked as read.');
  };

  const deleteMessage = (id: string) => {
    if (!window.confirm('Delete this message?')) return;
    onChangeMessages(messages.filter((m) => m.id !== id));
    fetch(`/api/messages/${id}`, { method: 'DELETE' }).catch(() => {});
    notify('Message deleted.');
  };

  const saveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: HospitalConfig = {
      ...config,
      generalPhone: genPhone.trim(),
      emergencyPhone: emergPhone.trim(),
      ambulancePhone: ambPhone.trim(),
      email: email.trim(),
      address: { ...config.address, en: addrEn.trim() },
      workingHours: { ...config.workingHours, en: hoursEn.trim() },
    };
    onChangeConfig(updated);
    fetch('/api/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    }).catch(() => {});
    notify('Hospital contact settings saved.');
  };

  if (!authenticated) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md bg-white dark:bg-navy-950 rounded-2xl border border-slate-200 dark:border-white/10 shadow-xl p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-xl bg-navy-900 text-brand-green-400 flex items-center justify-center">
              <Shield size={28} />
            </div>
            <h1 className="font-brand text-2xl font-extrabold text-navy-900 dark:text-white">
              Admin Portal
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Alhayat Medical Complex — Staff Dashboard
            </p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-pin" className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                Staff Access PIN
              </label>
              <input
                id="admin-pin"
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter PIN (default: 1234)"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm text-navy-900 dark:text-white"
              />
            </div>
            {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm cursor-pointer"
            >
              <Key size={16} /> Unlock Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-navy-900 text-white rounded-2xl p-6">
        <div>
          <h1 className="font-brand text-2xl font-extrabold">Alhayat Admin Console</h1>
          <p className="text-xs text-slate-300 mt-1">
            {appointments.length} appointments · {messages.filter((m) => m.status === 'Unread').length} unread messages
          </p>
        </div>
        <button
          onClick={() => setAuthenticated(false)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
        >
          <LogOut size={14} /> Sign Out
        </button>
      </div>

      {toast && (
        <div className="p-3 rounded-xl bg-brand-green-50 border border-brand-green-200 text-brand-green-800 text-sm font-semibold flex items-center gap-2">
          <CheckCircle2 size={16} /> {toast}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'appointments', label: 'Appointments', icon: Calendar },
          { id: 'messages', label: 'Messages', icon: Inbox },
          { id: 'directory', label: 'Doctors & Services', icon: Users },
          { id: 'settings', label: 'Contact Settings', icon: Settings },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id as typeof tab)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer ${
              tab === item.id
                ? 'bg-brand-green-600 text-white'
                : 'bg-white dark:bg-navy-950 border border-slate-200 dark:border-white/10 text-navy-900 dark:text-slate-200'
            }`}
          >
            <item.icon size={15} /> {item.label}
          </button>
        ))}
      </div>

      {tab === 'appointments' && (
        <div className="bg-white dark:bg-navy-950 rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
          {appointments.length === 0 ? (
            <p className="p-10 text-center text-sm text-slate-500">No appointment requests yet.</p>
          ) : (
            <table className="w-full text-sm text-left">
              <thead className="bg-navy-50 dark:bg-navy-900 text-xs uppercase text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="p-4">Patient</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Department</th>
                  <th className="p-4">Date & Time</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                {appointments.map((app) => (
                  <tr key={app.id}>
                    <td className="p-4 font-bold text-navy-900 dark:text-white">{app.fullName}</td>
                    <td className="p-4" dir="ltr">{app.phone}</td>
                    <td className="p-4">{departments.find((d) => d.id === app.departmentId)?.name.en || app.departmentId}</td>
                    <td className="p-4">{app.preferredDate} · {app.preferredTime}</td>
                    <td className="p-4">
                      <select
                        value={app.status}
                        onChange={(e) => updateAppointmentStatus(app.id, e.target.value as Appointment['status'])}
                        className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-xs font-bold"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => deleteAppointment(app.id)}
                        aria-label="Delete appointment"
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {tab === 'messages' && (
        <div className="space-y-3">
          {messages.length === 0 ? (
            <div className="p-10 text-center bg-white dark:bg-navy-950 rounded-2xl border border-slate-200 dark:border-white/10 text-sm text-slate-500">
              No contact messages yet.
            </div>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                className={`p-5 rounded-2xl bg-white dark:bg-navy-950 border ${
                  m.status === 'Unread' ? 'border-brand-green-500' : 'border-slate-200 dark:border-white/10'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-extrabold text-navy-900 dark:text-white">{m.fullName}</span>
                    <span className="ms-2 text-xs text-slate-500" dir="ltr">{m.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {m.status === 'Unread' && (
                      <button
                        onClick={() => markMessageRead(m.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-green-600 text-white text-xs font-bold cursor-pointer"
                      >
                        <Check size={13} /> Mark Read
                      </button>
                    )}
                    <button
                      onClick={() => deleteMessage(m.id)}
                      className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                      aria-label="Delete message"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                <p className="text-xs font-bold text-brand-green-600 mt-1">{m.subject}</p>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">{m.message}</p>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'directory' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-navy-950 rounded-2xl border border-slate-200 dark:border-white/10 p-6 space-y-3">
            <h2 className="text-base font-extrabold text-navy-900 dark:text-white">Active Departments ({departments.length})</h2>
            {departments.map((d) => (
              <div key={d.id} className="p-3 rounded-xl bg-slate-50 dark:bg-navy-900 flex items-center justify-between text-sm">
                <span className="font-bold text-navy-900 dark:text-white">{d.name.en}</span>
                <span className="text-xs font-bold text-brand-green-600">{d.code}</span>
              </div>
            ))}
          </div>
          <div className="bg-white dark:bg-navy-950 rounded-2xl border border-slate-200 dark:border-white/10 p-6 space-y-3">
            <h2 className="text-base font-extrabold text-navy-900 dark:text-white">Active Specialists ({doctors.length})</h2>
            {doctors.map((doc) => (
              <div key={doc.id} className="p-3 rounded-xl bg-slate-50 dark:bg-navy-900 flex items-center justify-between text-sm">
                <div>
                  <div className="font-bold text-navy-900 dark:text-white">{doc.name.en}</div>
                  <div className="text-xs text-slate-500">{doc.timing}</div>
                </div>
                <span className="text-xs font-semibold text-navy-900 dark:text-brand-green-400" dir="ltr">{doc.contact}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'settings' && (
        <form onSubmit={saveSettings} className="bg-white dark:bg-navy-950 rounded-2xl border border-slate-200 dark:border-white/10 p-6 space-y-4 max-w-2xl">
          <h2 className="text-base font-extrabold text-navy-900 dark:text-white">Official Contact Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">Primary / Reception Phone</label>
              <input dir="ltr" value={genPhone} onChange={(e) => setGenPhone(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Emergency Phone</label>
              <input dir="ltr" value={emergPhone} onChange={(e) => setEmergPhone(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Ambulance / Secondary Phone</label>
              <input dir="ltr" value={ambPhone} onChange={(e) => setAmbPhone(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Official Email</label>
              <input dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Address (English)</label>
            <input value={addrEn} onChange={(e) => setAddrEn(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Working Hours (English)</label>
            <input value={hoursEn} onChange={(e) => setHoursEn(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm" />
          </div>
          <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-green-600 text-white text-sm font-bold cursor-pointer">
            <Save size={16} /> Save Settings
          </button>
        </form>
      )}
    </div>
  );
}
