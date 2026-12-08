import React from 'react';
import { FileText, Receipt, ClipboardCheck, Smartphone } from 'lucide-react';

const features = [
  { icon: <Receipt className="w-6 h-6" />, title: 'Expensas online', text: 'Cada propietario ve su liquidación y su estado de cuenta, sin esperar el papel.' },
  { icon: <FileText className="w-6 h-6" />, title: 'Documentación siempre a mano', text: 'Actas, comprobantes y gastos del consorcio ordenados y disponibles.' },
  { icon: <ClipboardCheck className="w-6 h-6" />, title: 'Todo queda registrado', text: 'Cada gasto y movimiento del consorcio queda asentado y se puede consultar.' },
  { icon: <Smartphone className="w-6 h-6" />, title: 'Desde el celular', text: 'Funciona en cualquier dispositivo, a cualquier hora.' },
];

const Sistema: React.FC = () => {
  return (
    <section id="sistema" className="py-24 bg-brand-gray relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-brand-red font-bold tracking-widest uppercase text-sm mb-4">Plataforma propia</h2>
            <p className="text-4xl md:text-5xl font-black text-white mb-6">
              Tu consorcio, <br /><span className="text-gray-500">en tiempo real.</span>
            </p>
            <p className="text-lg text-gray-300 mb-8">
              Desarrollamos nuestro propio sistema de gestión para que la transparencia no sea una promesa:
              cada propietario puede entrar y ver qué se paga, cuánto y por qué.
            </p>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 bg-white text-brand-dark px-8 py-4 rounded-full font-bold hover:bg-gray-200 transition-all uppercase"
            >
              Quiero una demo
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-brand-dark p-6 rounded-2xl border border-white/5 hover:border-brand-red/40 transition-all">
                <div className="text-brand-red mb-4">{f.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sistema;
