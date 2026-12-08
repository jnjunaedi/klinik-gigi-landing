import { useRef, useState } from 'react';
import { CalendarCheck, ChevronLeft, ChevronRight, PhoneCall } from 'lucide-react';

import { CLINIC_INFO } from '../data/clinicData';

interface HeroSlide {
  id: string;
  image: string;
  badge: string;
  headline: string;
  highlight: string;
  description: string;
  doctor: string;
  subtitle: string;
  doctorDescription: string;
  meta: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'dokter-formal',
    image: '/images/hero/d1.png',
    badge: 'Konsultasi & Pemeriksaan',
    headline: 'Senyum Sehat & Percaya Diri Tanpa Rasa Takut ke',
    highlight: 'Dokter Gigi',
    description: 'Dapatkan pemeriksaan gigi secara menyeluruh dengan pendekatan yang ramah, nyaman, dan profesional. Kami membantu menjaga kesehatan gigi dan gusi Anda.',
    doctor: 'drg. Ardi Pratama, Sp.Pros',
    subtitle: 'Dokter Gigi Spesialis',
    doctorDescription: 'Pemeriksaan menyeluruh kondisi gigi dan gusi dengan penjelasan yang mudah dipahami agar pasien merasa aman sejak awal.',
    meta: 'Jadwal Praktik: Senin – Sabtu',
  },
  {
    id: 'dokter-laptop',
    image: '/images/hero/d2.png',
    badge: 'Rencana Perawatan Digital',
    headline: 'Perawatan Gigi Modern dengan',
    highlight: 'Teknologi Digital',
    description: 'Setiap tahapan perawatan disusun sesuai kebutuhan Anda. Dapatkan informasi pemeriksaan, estimasi biaya, dan jadwal kunjungan secara lebih terencana.',
    doctor: 'Layanan Digital Klinik',
    subtitle: 'Praktis, Modern & Terencana',
    doctorDescription: 'Pencatatan riwayat medis dan perencanaan perawatan membantu Anda memahami setiap tahapan sebelum memulai perawatan.',
    meta: 'Reservasi Online Tanpa Antre',
  },
  {
    id: 'perawatan',
    image: '/images/hero/d1.png',
    badge: 'Pelayanan Profesional',
    headline: 'Rawat Kesehatan Gigi Anda dengan',
    highlight: 'Perawatan Terbaik',
    description: 'Nikmati pengalaman perawatan gigi yang lebih nyaman dengan peralatan modern, lingkungan higienis, serta pelayanan yang mengutamakan kenyamanan pasien.',
    doctor: 'Tim Dokter Profesional',
    subtitle: 'Ramah & Berpengalaman',
    doctorDescription: 'Kami mengutamakan kenyamanan pasien melalui pelayanan yang komunikatif dan pemeriksaan sesuai kebutuhan.',
    meta: 'Pelayanan Senin – Sabtu',
  },
];

export default function Hero() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const cleanPhone = String(CLINIC_INFO.whatsappNumber || '').replace(/\D/g, '');

  const quickWaUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Halo ${CLINIC_INFO.name}, saya ingin konsultasi jadwal perawatan gigi.`)}`;

  const handleScroll = () => {
    const el = sliderRef.current;
    if (!el) return;

    const index = Math.round(el.scrollLeft / el.clientWidth);

    setActiveIndex(Math.max(0, Math.min(HERO_SLIDES.length - 1, index)));
  };

  const scrollToSlide = (index: number) => {
    const el = sliderRef.current;
    if (!el) return;

    const target = Math.max(0, Math.min(HERO_SLIDES.length - 1, index));

    el.scrollTo({
      left: target * el.clientWidth,
      behavior: 'smooth',
    });

    setActiveIndex(target);
  };

  return (
    <section className="relative bg-gradient-to-b from-teal-50/70 via-white to-white pt-24 pb-12 sm:pt-40 sm:pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div ref={sliderRef} onScroll={handleScroll} className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-hide">
          {HERO_SLIDES.map((slide) => (
            <article key={slide.id} className="w-full shrink-0 snap-start">
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
                  <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                    {slide.headline} <span className="text-teal-600">{slide.highlight}</span>
                  </h1>

                  <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">{slide.description}</p>

                  <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                    <a href="#reservasi" className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3.5 rounded-xl shadow-sm transition text-sm sm:text-base">
                      <CalendarCheck className="w-5 h-5" />
                      Reservasi Jadwal Cepat
                    </a>

                    <a
                      href={quickWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold px-6 py-3.5 rounded-xl transition text-sm sm:text-base"
                    >
                      <PhoneCall className="w-4 h-4 text-teal-600" />
                      Konsultasi via WhatsApp
                    </a>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-5 border-t border-slate-200/80">
                    <div>
                      <p className="text-xl sm:text-2xl font-bold text-slate-900">100%</p>
                      <p className="text-xs sm:text-sm text-slate-500">Alat Steril & Higienis</p>
                    </div>

                    <div>
                      <p className="text-xl sm:text-2xl font-bold text-slate-900">4.9/5</p>
                      <p className="text-xs sm:text-sm text-slate-500">Rating Kepuasan</p>
                    </div>

                    <div>
                      <p className="text-xl sm:text-2xl font-bold text-slate-900">Tanpa Antre</p>
                      <p className="text-xs sm:text-sm text-slate-500">Booking Jadwal</p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 relative order-1 lg:order-2">
                  <div className="relative min-h-[350px] sm:min-h-[470px] flex items-end justify-center">
                    <div className="absolute bottom-5 w-[85%] h-[85%] rounded-full bg-teal-100/70 blur-2xl" />

                    <img src={slide.image} alt={slide.doctor} draggable={false} className="relative z-10 w-full h-[350px] sm:h-[470px] object-contain object-bottom" />

                    <div className="absolute bottom-4 left-3 right-3 z-20 bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-lg rounded-2xl p-4 sm:p-5">
                      <p className="text-xs font-semibold text-teal-600 mb-1">{slide.subtitle}</p>

                      <h2 className="text-base sm:text-lg font-bold text-slate-900">{slide.doctor}</h2>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1">{slide.doctorDescription}</p>

                      <p className="text-xs font-semibold text-slate-500 mt-3 pt-3 border-t border-slate-100">{slide.meta}</p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex items-center justify-between mt-7 ">
          <div className="flex items-center gap-2 mx-auto">
            {HERO_SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => scrollToSlide(index)}
                aria-label={`Tampilkan slide ${index + 1}`}
                aria-current={activeIndex === index ? 'true' : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${activeIndex === index ? 'w-8 bg-teal-600' : 'w-2 bg-slate-300 hover:bg-teal-400'}`}
              />
            ))}
          </div>

          <div className="flex justify-between items-center gap-2 absolute -top-72 md:top-0 bottom-0 left-0 right-0 z-40 opacity-0 hover:opacity-100 transition-all duration-300">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Slide sebelumnya"
              className="p-5 rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-teal-50 hover:border-teal-200  disabled:cursor-not-allowed transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex === HERO_SLIDES.length - 1}
              aria-label="Slide berikutnya"
              className="p-5 rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-teal-50 hover:border-teal-200 disabled:cursor-not-allowed transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
