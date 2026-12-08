import { Calendar, Clock, UserCheck, Award } from 'lucide-react';
import { DOCTORS_SCHEDULE } from '../data/clinicData';

interface DoctorsSectionProps {
  onSelectDoctor?: (doctorName: string) => void;
}

export default function Doctors({ onSelectDoctor }: DoctorsSectionProps) {
  const handleBookDoctor = (doctorName: string) => {
    if (onSelectDoctor) {
      onSelectDoctor(doctorName);
    }
    const element = document.getElementById('reservasi');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="jadwal" className="py-16 sm:py-24 bg-white border-t border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-100/80 px-3 py-1 rounded-full">
            <Award className="w-3.5 h-3.5" />
            Tim Dokter Kami
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Jadwal Praktik Dokter Gigi</h2>
          <p className="text-slate-600 text-sm sm:text-base">Pilih dokter dan jadwal kunjungan yang paling sesuai dengan waktu luang Anda.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {DOCTORS_SCHEDULE.map((doctor) => (
            <div key={doctor.id} className="bg-slate-50/70 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:bg-white hover:border-teal-400 hover:shadow-md transition">
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <UserCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base sm:text-lg leading-snug">{doctor.name}</h3>
                    <p className="text-xs sm:text-sm font-medium text-teal-700 mt-0.5">{doctor.specialty}</p>
                  </div>
                </div>

                <div className="bg-white border border-slate-200/80 rounded-xl p-4 space-y-2.5 text-sm">
                  <div className="flex items-center gap-2.5 text-slate-700">
                    <Calendar className="w-4 h-4 text-teal-600 shrink-0" />
                    <span className="font-medium">{doctor.days}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-600">
                    <Clock className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>{doctor.hours}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleBookDoctor(doctor.name)}
                className="mt-6 w-full py-2.5 px-4 rounded-xl border border-teal-600 text-teal-700 hover:bg-teal-600 hover:text-white font-semibold text-sm transition cursor-pointer"
              >
                Buat Janji dengan Dokter Ini
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
