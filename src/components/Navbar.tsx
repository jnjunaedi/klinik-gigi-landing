import { useState } from 'react';
import { Menu, X, CalendarCheck, LogIn } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import logo from '../assets/logo.png'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Layanan', href: '#layanan' },
    { label: 'Jadwal Dokter', href: '#jadwal' },
    { label: 'Reservasi', href: '#reservasi' },
    { label: 'Testimoni', href: '#testimoni' },
    { label: 'Lokasi', href: '#lokasi' },
  ];

  return (
    <header className="fixed left-0 right-0 top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-sm group-hover:bg-teal-700 transition">
            <img src={logo} alt="logo" className='h-full' />
          </div>
          <div>
            <span className="font-bold text-slate-900 text-base sm:text-lg tracking-tight block leading-none">{CLINIC_INFO.name}</span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-slate-600 hover:text-teal-600 transition">
              {link.label}
            </a>
          ))}
          <a href="" className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition shadow-sm">
            <LogIn className="w-4 h-4" />
            Masuk
          </a>
        </nav>

        <button type="button" onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100" aria-label="Toggle Menu">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="block py-2 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-700">
              {link.label}
            </a>
          ))}
          <a href="#reservasi" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-2 w-full bg-teal-600 text-white text-sm font-semibold py-2.5 rounded-xl mt-2">
            <CalendarCheck className="w-4 h-4" />
            Reservasi Sekarang
          </a>
        </div>
      )}
    </header>
  );
}
