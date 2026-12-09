import { Doctor } from '../types';

export const initialDoctors: Doctor[] = [
  {
    id: 'dr-naeem',
    name: {
      en: 'Dr. Mohammad Naeem',
      ps: 'ډاکټر محمد نعیم',
      dr: 'دکتر محمد نعیم',
    },
    qualifications: {
      en: 'MD, Internal Medicine Specialist — Kabul Medical University',
      ps: 'ایم ډي، د داخله ناروغیو متخصص — کابل طبي پوهنتون',
      dr: 'MD، متخصص بیماری‌های داخلی — دانشگاه طبی کابل',
    },
    departmentId: 'gen-med',
    experience: {
      en: '15 Years Clinical Practice',
      ps: '۱۵ کاله کلینیکي تجربه',
      dr: '۱۵ سال تجربه بالینی',
    },
    contact: '0093766864121',
    email: 'Info@alhayatmedicalcomplex.com',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600',
    days: {
      en: 'Saturday – Thursday',
      ps: 'شنبه تر پنجشنبه',
      dr: 'شنبه تا پنجشنبه',
    },
    timing: '08:00 AM – 04:00 PM',
  },
  {
    id: 'dr-haq',
    name: {
      en: 'Dr. Abdul Haq Sabari',
      ps: 'ډاکټر عبدالحق صبري',
      dr: 'دکتر عبدالحق صبری',
    },
    qualifications: {
      en: 'MS, General & Laparoscopic Surgery Specialist',
      ps: 'ایم ایس، د عمومي جراحۍ متخصص',
      dr: 'MS، متخصص جراحی عمومی و لاپاراسکوپی',
    },
    departmentId: 'gen-surg',
    experience: {
      en: '12 Years Operative Experience',
      ps: '۱۲ کاله د جراحۍ تجربه',
      dr: '۱۲ سال تجربه جراحی',
    },
    contact: '0093766003480',
    email: 'Info@alhayatmedicalcomplex.com',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600',
    days: {
      en: 'Saturday – Thursday',
      ps: 'شنبه تر پنجشنبه',
      dr: 'شنبه تا پنجشنبه',
    },
    timing: '09:00 AM – 05:00 PM',
  },
  {
    id: 'dr-zainab',
    name: {
      en: 'Dr. Zainab Al-Alimi',
      ps: 'ډاکټره زینب العلیمي',
      dr: 'دکتره زینب العلیمی',
    },
    qualifications: {
      en: 'MD, Pediatrician — Child & Newborn Health Fellowship',
      ps: 'ایم ډي، د ماشومانو روغتیا متخصصه',
      dr: 'MD، متخصص کودکان و نوزادان',
    },
    departmentId: 'pediatrics',
    experience: {
      en: '10 Years in Pediatric Care',
      ps: '۱۰ کاله د اطفالو درملنې تجربه',
      dr: '۱۰ سال تجربه مراقبت اطفال',
    },
    contact: '0093766864121',
    email: 'Info@alhayatmedicalcomplex.com',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=600',
    days: {
      en: 'Sat, Mon, Wed, Thu',
      ps: 'شنبه، دوشنبه، چهارشنبه، پنجشنبه',
      dr: 'شنبه، دوشنبه، چهارشنبه، پنجشنبه',
    },
    timing: '08:30 AM – 03:30 PM',
  },
  {
    id: 'dr-fatima',
    name: {
      en: 'Dr. Fatima Noori',
      ps: 'ډاکټره فاطمه نوري',
      dr: 'دکتره فاطمه نوری',
    },
    qualifications: {
      en: 'MD, Obstetrics & Gynecology Consultant',
      ps: 'ایم ډي، د نسایي ولادي متخصصه',
      dr: 'MD، مشاور و متخصص زنان و زایمان',
    },
    departmentId: 'obstetric-gyn',
    experience: {
      en: '11 Years Maternity & OB/GYN Care',
      ps: '۱۱ کاله د نسایي ولادي تجربه',
      dr: '۱۱ سال تجربه زنان و مامایی',
    },
    contact: '0093766003480',
    email: 'Info@alhayatmedicalcomplex.com',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600',
    days: {
      en: 'Saturday – Wednesday',
      ps: 'شنبه تر چهارشنبه',
      dr: 'شنبه تا چهارشنبه',
    },
    timing: '08:00 AM – 03:00 PM',
  },
  {
    id: 'dr-rahman',
    name: {
      en: 'Dr. Khalid Rahman',
      ps: 'ډاکټر خالد رحمان',
      dr: 'دکتر خالد رحمان',
    },
    qualifications: {
      en: 'MD, Emergency Medicine & Trauma Lead',
      ps: 'ایم ډي، د عاجلې څانګې او تروما مسؤل',
      dr: 'MD، مسئول بخش اورژانس و تروما',
    },
    departmentId: 'emergency',
    experience: {
      en: '9 Years Emergency & Critical Care',
      ps: '۹ کاله د بېړنۍ پاملرنې تجربه',
      dr: '۹ سال تجربه مراقبت‌های عاجل',
    },
    contact: '0093766864121',
    email: 'Info@alhayatmedicalcomplex.com',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600',
    days: {
      en: '24/7 On-Call Rotation',
      ps: '۲۴/۷ په نوبت کې موجود',
      dr: '۲۴/۷ به‌صورت نوبتی فعال',
    },
    timing: '24 Hours / 7 Days',
  },
];
