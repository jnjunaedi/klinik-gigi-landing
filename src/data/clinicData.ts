export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  priceStart: string;
  duration: string;
}

export interface DoctorSchedule {
  id: string;
  name: string;
  specialty: string;
  days: string;
  hours: string;
}

export const CLINIC_INFO = {
  name: 'Klinik Gigi Sehat Bersama',
  tagline: 'Perawatan Gigi Nyaman, Ramah Keluarga & Tanpa Rasa Cemas',
  whatsappNumber: '6281234567890',
  address: 'Jl. Raya Cipanas No. 88, Cianjur, Jawa Barat',
  openHours: 'Senin – Sabtu: 09.00 – 20.00 WIB',
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'scaling',
    title: 'Scaling & Pembersihan Karang Gigi',
    description: 'Membersihkan karang gigi dan noda membandel menggunakan alat ultrasonik modern agar gusi tetap sehat.',
    priceStart: 'Mulai Rp 250.000',
    duration: '30 – 45 Menit',
  },
  {
    id: 'tambal',
    title: 'Tambal Gigi Estetik (Laser)',
    description: 'Menambal gigi berlubang dengan bahan komposit sewarna gigi asli sehingga tampak alami dan kuat.',
    priceStart: 'Mulai Rp 300.000',
    duration: '45 Menit',
  },
  {
    id: 'bleaching',
    title: 'Bleaching / Pemutihan Gigi',
    description: 'Mencerahkan warna gigi hingga beberapa tingkat lebih putih secara aman dalam satu kali kunjungan.',
    priceStart: 'Mulai Rp 1.200.000',
    duration: '60 Menit',
  },
  {
    id: 'behel',
    title: 'Pemasangan Behel / Ortodonti',
    description: 'Merapikan susunan gigi dan rahang dengan konsultasi berkala bersama dokter berpengalaman.',
    priceStart: 'Mulai Rp 3.500.000',
    duration: '60 Menit',
  },
];

export const DOCTORS_SCHEDULE: DoctorSchedule[] = [
  {
    id: 'drg-amanda',
    name: 'drg. Amanda Putri, Sp.KG',
    specialty: 'Konservasi & Estetika Gigi',
    days: 'Senin, Rabu, Jumat',
    hours: '09.00 – 15.00 WIB',
  },
  {
    id: 'drg-reza',
    name: 'drg. Reza Pratama',
    specialty: 'Dokter Gigi Umum & Anak',
    days: 'Selasa, Kamis, Sabtu',
    hours: '10.00 – 18.00 WIB',
  },
  {
    id: 'drg-nadia',
    name: 'drg. Nadia Kusuma, Sp.Ort',
    specialty: 'Spesialis Ortodonti (Behel)',
    days: 'Rabu & Sabtu',
    hours: '14.00 – 20.00 WIB',
  },
];
