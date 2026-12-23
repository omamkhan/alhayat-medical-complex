export interface GalleryItem {
  id: number;
  category: { en: string; ps: string; dr: string };
  categoryKey: string;
  title: { en: string; ps: string; dr: string };
  image: string;
  featured?: boolean;
}

export const galleryData: GalleryItem[] = [
  {
    id: 1,
    categoryKey: 'infra',
    category: { en: 'Hospital & Signboard', ps: 'روغتون او لوحه', dr: 'شفاخانه و تابلو' },
    title: {
      en: 'Alhayat Medical Complex Entrance — Khost',
      ps: 'د الحیات طبي مجتمع دروازه او لوحه — خوست',
      dr: 'ورودی و تابلوی مجتمع طبی الحیات — خوست',
    },
    image: '/images/alhayat-hero-board.jpg',
    featured: true,
  },
  {
    id: 9,
    categoryKey: 'infra',
    category: { en: 'Hospital & Signboard', ps: 'روغتون او لوحه', dr: 'شفاخانه و تابلو' },
    title: {
      en: 'Official Alhayat Medical Complex Board — Khost',
      ps: 'د الحیات طبي مجتمع رسمي لوحه — خوست',
      dr: 'تابلوی رسمی مجتمع طبی الحیات — خوست',
    },
    image: '/images/alhayat-board.jpg',
  },
  {
    id: 2,
    categoryKey: 'infra',
    category: { en: 'Hospital & Signboard', ps: 'روغتون او لوحه', dr: 'شفاخانه و تابلو' },
    title: {
      en: 'Modern Reception & Main Corridor',
      ps: 'عصري استقبال او اصلي دهلیز',
      dr: 'پذیرش مدرن و راهروی اصلی',
    },
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=900',
  },
  {
    id: 3,
    categoryKey: 'diagnostics',
    category: { en: 'Diagnostics & Lab', ps: 'تشخیص او لابراتوار', dr: 'تشخیص و آزمایشگاه' },
    title: {
      en: 'Ultrasound & Diagnostic Imaging Desk',
      ps: 'د الټراساؤنډ او تصویري تشخیص خونه',
      dr: 'بخش سونوگرافی و تصویربرداری',
    },
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=900',
  },
  {
    id: 4,
    categoryKey: 'diagnostics',
    category: { en: 'Diagnostics & Lab', ps: 'تشخیص او لابراتوار', dr: 'تشخیص و آزمایشگاه' },
    title: {
      en: 'Automated Clinical Pathology Lab',
      ps: 'اتوماتیک طبي لابراتوار',
      dr: 'آزمایشگاه اتوماتیک تشخیص طبی',
    },
    image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&q=80&w=900',
  },
  {
    id: 5,
    categoryKey: 'surgery',
    category: { en: 'Surgical Unit', ps: 'جراحي خونه', dr: 'اتاق عمل' },
    title: {
      en: 'Sterilized Operating Theater',
      ps: 'تعقیم شوې جراحي خونه',
      dr: 'اتاق عمل استریل',
    },
    image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=900',
  },
  {
    id: 6,
    categoryKey: 'rooms',
    category: { en: 'Inpatient Wards', ps: 'بستري خونې', dr: 'بخش بستری' },
    title: {
      en: 'Hygienic Patient Recovery Suite',
      ps: 'د ناروغانو پاکه بستر خونه',
      dr: 'اتاق آرام و بهداشتی بستری',
    },
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=900',
  },
  {
    id: 7,
    categoryKey: 'pediatric',
    category: { en: 'Pediatrics & Care', ps: 'اطفال او پاملرنه', dr: 'اطفال و مراقبت' },
    title: {
      en: 'Compassionate Pediatric First Care Clinic',
      ps: 'د ماشومانو د لومړنۍ پاملرنې کلینیک',
      dr: 'کلینیک مراقبت اولیه اطفال',
    },
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=900',
  },
  {
    id: 8,
    categoryKey: 'infra',
    category: { en: 'Hospital & Signboard', ps: 'روغتون او لوحه', dr: 'شفاخانه و تابلو' },
    title: {
      en: '24/7 Pharmacy & Medicine Supply',
      ps: '۲۴/۷ رښتینی درملتون',
      dr: 'داروخانه شبانه‌روزی مجهز',
    },
    image: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=900',
  },
];
