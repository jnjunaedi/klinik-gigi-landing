import { Clock, ArrowRight, Stethoscope } from 'lucide-react';
import { SERVICES_DATA } from '../data/clinicData';

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export default function Services({ onSelectService }: ServicesSectionProps) {
  const handleSelect = (title: string) => {
    if (onSelectService) {
      onSelectService(title);
    }
    const element = document.getElementById('reservasi');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="layanan" className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-100/80 px-3 py-1 rounded-full">
            <Stethoscope className="w-3.5 h-3.5" />
            Layanan Perawatan
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Solusi Lengkap Kesehatan & Estetika Gigi</h2>
          <p className="text-slate-600 text-sm sm:text-base">Setiap tindakan diawali pemeriksaan menyeluruh dan penjelasan biaya yang transparan sebelum perawatan dimulai.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service) => (
            <div key={service.id} className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:border-teal-400 hover:shadow-md transition group">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                    <Clock className="w-3.5 h-3.5 text-teal-600" />
                    {service.duration}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-700 transition">{service.title}</h3>

                <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 space-y-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Estimasi Biaya</p>
                  <p className="text-base font-bold text-teal-700">{service.priceStart}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelect(service.title)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-teal-50 hover:bg-teal-600 text-teal-700 hover:text-white font-semibold text-sm py-2.5 px-4 rounded-xl transition cursor-pointer"
                >
                  Booking Layanan
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
