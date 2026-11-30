export type Language = 'en' | 'ps' | 'dr';

export type PageId =
  | 'home'
  | 'about'
  | 'departments'
  | 'doctors'
  | 'facilities'
  | 'emergency'
  | 'appointment'
  | 'gallery'
  | 'faq'
  | 'contact'
  | 'admin';

export interface LocalizedText {
  en: string;
  ps: string;
  dr: string;
}

export interface TranslationSet {
  [key: string]: LocalizedText;
}

export interface Department {
  id: string;
  name: LocalizedText;
  code: string;
  icon: string;
  shortDesc: LocalizedText;
  longDesc: LocalizedText;
  treatments: { en: string[]; ps: string[]; dr: string[] };
  services: { en: string[]; ps: string[]; dr: string[] };
  image: string;
  availability?: LocalizedText;
}

export interface Doctor {
  id: string;
  name: LocalizedText;
  qualifications: LocalizedText;
  departmentId: string;
  experience: LocalizedText;
  contact: string;
  email: string;
  image: string;
  days: LocalizedText;
  timing: string;
}

export interface Facility {
  id: string;
  name: LocalizedText;
  icon: string;
  desc: LocalizedText;
  highlights?: { en: string[]; ps: string[]; dr: string[] };
  image: string;
}

export interface Appointment {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  departmentId: string;
  doctorId: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'Unread' | 'Read';
}

export interface HospitalConfig {
  announcement: LocalizedText;
  emergencyPhone: string;
  ambulancePhone: string;
  generalPhone: string;
  email: string;
  postalCode?: string;
  address: LocalizedText;
  workingHours: LocalizedText;
}
