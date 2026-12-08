import { MapPin, Clock, Phone, Star, ExternalLink } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import logo from '../assets/logo.png';


const TESTIMONIALS = [
  {
    name: 'Rina Marlina',
    treatment: 'Scaling & Tambal Gigi',
    comment: 'Awalnya takut banget ke dokter gigi, tapi drg. Amanda sabar banget dan pengerjaannya lembut. Ruangan bersih dan tidak perlu antre lama.',
  },
  {
    name: 'Dedi Kurniawan',
    treatment: 'Perawatan Gigi Anak',
    comment: 'Anak saya biasanya rewel kalau diperiksa, di sini malah betah karena dokternya ramah. Booking lewat WA juga langsung dibalas cepat.',
  },
  {
    name: 'Siti Nurhaliza',
    treatment: 'Pemasangan Behel',
    comment: 'Penjelasan biaya dari awal sangat transparan dan bisa dicicil. Lokasi kliniknya strategis di pusat kota Cianjur dan parkirannya nyaman.',
  },
];

export default function LocationFooterSection() {
  const mapsUrl = `https://www.google.com/maps?ll=-6.770245,107.085185&z=12&t=m&hl=en-US&gl=US&mapclient=embed&q=Jl.+Raya+Cipanas+No.+88,+Cianjur,+Jawa+Barat`;
  const waUrl = `https://wa.me{CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(`Halo ${CLINIC_INFO.name}, saya ingin menanyakan informasi lokasi dan jadwal klinik.`)}`;

  return (
    <>
      <section id='testimoni' className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-100/80 px-3 py-1 rounded-full">
              <Star className="w-3.5 h-3.5 fill-teal-600 text-teal-600" />
              Testimoni Pasien
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Apa Kata Mereka yang Sudah Berkunjung?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-teal-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-teal-500" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">"{item.comment}"</p>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <p className="font-bold text-slate-900 text-sm">{item.name}</p>
                  <p className="text-xs text-teal-700 font-medium">{item.treatment}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="lokasi" className="py-16 bg-white border-t border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-teal-50/70 border border-teal-200/80 rounded-3xl p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Kunjungi Klinik Kami</h2>
              <p className="text-slate-600 text-sm sm:text-base">Lokasi mudah dijangkau dengan area parkir luas dan ruang tunggu nyaman ber-AC untuk keluarga.</p>

              <div className="space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">Alamat Klinik</p>
                    <p className="text-slate-600">{CLINIC_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">Jam Operasional</p>
                    <p className="text-slate-600">{CLINIC_INFO.openHours} (Minggu & Hari Libur Tutup)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">WhatsApp & Telepon</p>
                    <p className="text-slate-600">+62 812-3456-7890</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm px-5 py-3 rounded-xl transition">
                  Buka di Google Maps
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-sm px-5 py-3 rounded-xl transition">
                  Chat Admin Klinik
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
                <iframe
                  title="Lokasi Klinik Gigi Sehat Bersama"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(CLINIC_INFO.address)}&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2 text-white font-bold">
            <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-sm group-hover:bg-teal-700 transition">
              <img src={logo} alt="logo" className="h-full" />
            </div>
            <span>{CLINIC_INFO.name}</span>
          </div>
          <p className="text-xs text-slate-400 text-center sm:text-right">
            © {new Date().getFullYear()} {CLINIC_INFO.name}. Hak Cipta Dilindungi.
          </p>
        </div>
      </footer>
    </>
  );
}
