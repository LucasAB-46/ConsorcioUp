import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

// Se exporta para reutilizar en los datos estructurados (JSON-LD) de index.astro
export const faqs = [
  {
    q: '¿Cuánto cuesta la administración?',
    a: 'Depende de la cantidad de unidades y de los servicios que necesite el edificio. Hacemos un relevamiento sin cargo y te pasamos un presupuesto por escrito, sin compromiso.',
  },
  {
    q: '¿Cómo es el proceso para cambiar de administrador?',
    a: 'Se designa a la nueva administración en asamblea, según lo que establezca el reglamento de copropiedad. Te asesoramos en la convocatoria y nos encargamos del traspaso de la documentación.',
  },
  {
    q: '¿Cómo consulto mis expensas?',
    a: 'Cada propietario tiene acceso a nuestra plataforma online, donde puede ver la liquidación, su estado de cuenta y la documentación del consorcio desde el celular o la computadora.',
  },
  {
    q: '¿Qué zonas cubren?',
    a: 'Trabajamos en toda la Ciudad Autónoma de Buenos Aires (CABA).',
  },
  {
    q: '¿Cómo me comunico con la administración?',
    a: 'Por WhatsApp, email o el formulario de esta página. El trato es directo con Aldana y Lucas, sin intermediarios.',
  },
];

const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-brand-dark mb-4 uppercase italic">Preguntas frecuentes</h2>
          <div className="w-24 h-2 bg-brand-red mx-auto"></div>
        </div>

        <div className="space-y-4">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border border-gray-200 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 font-bold text-brand-dark hover:bg-gray-50"
                >
                  {f.q}
                  <ChevronDown className={`w-5 h-5 shrink-0 text-brand-red transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <p id={`faq-${i}`} className="px-6 pb-5 text-gray-600 leading-relaxed">{f.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
