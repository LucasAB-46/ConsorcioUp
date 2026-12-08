import React, { useState } from 'react';
import { Menu, X, LogIn } from 'lucide-react';

export const SISTEMA_URL = 'https://sistema.consorcioup.com.ar/';

const links = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#sistema', label: 'Plataforma' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#faq', label: 'Preguntas' },
];

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="fixed w-full z-50 bg-brand-dark/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo real de la marca */}
          <a href="#" className="flex items-center gap-2" aria-label="Consorcio Up - Inicio">
            <img src="/logo-icon.png" alt="" width={40} height={40} className="w-10 h-10 rounded" />
            <span className="text-white font-bold text-xl tracking-tight uppercase">
              Consorcio <span className="text-brand-red">Up</span>
            </span>
          </a>

          {/* Links escritorio */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-gray-300 hover:text-brand-red transition-colors font-medium">
                {l.label}
              </a>
            ))}
            <a
              href={SISTEMA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white border border-white/20 px-4 py-2 rounded-lg font-medium hover:bg-white/10 transition-all"
            >
              <LogIn className="w-4 h-4" /> Acceso Propietarios
            </a>
            <a
              href="#contacto"
              className="bg-brand-red text-white px-5 py-2 rounded-lg font-bold hover:bg-red-700 transition-all shadow-lg shadow-brand-red/20"
            >
              Contacto
            </a>
          </div>

          {/* Botón hamburguesa (mobile) */}
          <button
            type="button"
            className="md:hidden text-white p-2"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            {open ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Menú mobile */}
      {open && (
        <div id="menu-mobile" className="md:hidden border-t border-white/10 bg-brand-dark px-4 pb-6 pt-2 space-y-1">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={close} className="block py-3 text-lg text-gray-200 hover:text-brand-red border-b border-white/5">
              {l.label}
            </a>
          ))}
          <a
            href={SISTEMA_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="flex items-center justify-center gap-2 mt-4 text-white border border-white/20 py-3 rounded-lg font-medium"
          >
            <LogIn className="w-5 h-5" /> Acceso Propietarios
          </a>
          <a href="#contacto" onClick={close} className="block text-center bg-brand-red text-white py-3 rounded-lg font-bold mt-3">
            Pedir Presupuesto
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
