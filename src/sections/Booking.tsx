import { useState, useEffect } from 'react';
import { CalendarCheck, Send, CheckCircle2, Info } from 'lucide-react';
import { CLINIC_INFO, SERVICES_DATA, DOCTORS_SCHEDULE } from '../data/clinicData';

interface BookingSectionProps {
  selectedService?: string;
  selectedDoctor?: string;
}

export default function Booking({ selectedService = '', selectedDoctor = '' }: BookingSectionProps) {
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [service, setService] = useState(SERVICES_DATA[0]?.title || 'Konsultasi & Pemeriksaan Umum');
  const [doctor, setDoctor] = useState('Dokter Mana Saja (Jadwal Terdekat)');
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('Pagi (09.00 – 12.00 WIB)');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (selectedService) setService(selectedService);
  }, [selectedService]);

  useEffect(() => {
    if (selectedDoctor) setDoctor(selectedDoctor);
  }, [selectedDoctor]);

  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formattedDate = visitDate
      ? new Date(`${visitDate}T00:00:00`).toLocaleDateString('id-ID', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })
      : '-';

    const message = [
      `Halo Admin *${CLINIC_INFO.name}*, saya ingin membuat janji reservasi:`,
      ``,
      `• *Nama Pasien:* ${patientName.trim()}`,
      `• *No. HP / WA:* ${patientPhone.trim()}`,
      `• *Layanan:* ${service}`,
      `• *Dokter:* ${doctor}`,
      `• *Tanggal Kunjungan:* ${formattedDate}`,
      `• *Sesi Waktu:* ${visitTime}`,
      notes.trim() ? `• *Keluhan / Catatan:* ${notes.trim()}` : '',
      ``,
      `Mohon konfirmasi ketersediaan jadwalnya. Terima kasih!`,
    ]
      .filter(Boolean)
      .join('\n');

    const cleanPhone = String(CLINIC_INFO.whatsappNumber || '').replace(/\D/g, '');
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="reservasi" className="py-16 sm:py-24 bg-teal-900 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-200 bg-teal-800/80 px-3 py-1 rounded-full">
              <CalendarCheck className="w-3.5 h-3.5" />
              Reservasi Online
            </span>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">Booking Jadwal Kunjungan Tanpa Antre Lama</h2>

            <p className="text-teal-100/90 text-sm sm:text-base leading-relaxed">Isi formulir di samping dalam 30 detik. Data pesanan Anda otomatis tersusun rapi dan langsung terhubung ke WhatsApp admin klinik kami.</p>

            <div className="space-y-3.5 pt-2">
              {['Konfirmasi jadwal cepat oleh admin maksimal 10 menit', 'Bisa reschedule jadwal gratis H-1 sebelum kunjungan', 'Tanpa biaya pendaftaran online di muka'].map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-300 shrink-0 mt-0.5" />
                  <span className="text-sm text-teal-50">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="bg-teal-800/60 border border-teal-700/70 rounded-2xl p-4 flex items-start gap-3 text-xs text-teal-100">
              <Info className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
              <p>Untuk kasus darurat sakit gigi akut, Anda dapat langsung datang ke klinik pada jam operasional ({CLINIC_INFO.openHours}).</p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white text-slate-900 rounded-3xl p-6 sm:p-8 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Nama Lengkap Pasien *</label>
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Nomor WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="Contoh: 08123456789"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Pilih Layanan Perawatan *</label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  >
                    {SERVICES_DATA.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                    <option value="Konsultasi & Pemeriksaan Umum">Konsultasi & Pemeriksaan Umum</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Pilih Dokter Gigi</label>
                  <select
                    value={doctor}
                    onChange={(e) => setDoctor(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  >
                    <option value="Dokter Mana Saja (Jadwal Terdekat)">Dokter Mana Saja (Jadwal Terdekat)</option>
                    {DOCTORS_SCHEDULE.map((doc) => (
                      <option key={doc.id} value={doc.name}>
                        {doc.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Tanggal Kunjungan *</label>
                  <input
                    type="date"
                    required
                    min={today}
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Preferensi Waktu *</label>
                  <select
                    value={visitTime}
                    onChange={(e) => setVisitTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  >
                    <option value="Pagi (09.00 – 12.00 WIB)">Pagi (09.00 – 12.00 WIB)</option>
                    <option value="Siang (13.00 – 16.00 WIB)">Siang (13.00 – 16.00 WIB)</option>
                    <option value="Sore / Malam (16.00 – 20.00 WIB)">Sore / Malam (16.00 – 20.00 WIB)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Keluhan Singkat (Opsional)</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Gigi geraham bawah kanan ngilu saat minum dingin"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                />
              </div>

              <button type="submit" className="w-full py-3.5 px-5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow-md transition inline-flex items-center justify-center gap-2 cursor-pointer">
                <Send className="w-4 h-4" />
                <span>Kirim Reservasi via WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
