import React from 'react';

const pasos = [
  { n: '01', title: 'Nos contactás', text: 'Nos contás cómo está el edificio y qué no te está funcionando con la administración actual.' },
  { n: '02', title: 'Relevamiento y propuesta', text: 'Visitamos el consorcio sin cargo y te presentamos una propuesta clara, por escrito.' },
  { n: '03', title: 'Asamblea', text: 'Te asesoramos para convocar la asamblea y designar a la nueva administración según el reglamento.' },
  { n: '04', title: 'Traspaso', text: 'Nos ocupamos de recibir la documentación y los fondos de la administración saliente.' },
  { n: '05', title: 'Arrancamos', text: 'Cada propietario recibe su acceso a la plataforma y empieza la gestión transparente.' },
];

const Proceso: React.FC = () => {
  return (
    <section id="proceso" className="py-24 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-red font-bold tracking-widest uppercase text-sm mb-4">Cambiar de administración</h2>
          <p className="text-4xl md:text-5xl font-black text-white">
            Más simple <span className="text-gray-500">de lo que parece.</span>
          </p>
        </div>

        <ol className="grid md:grid-cols-5 gap-6">
          {pasos.map((p) => (
            <li key={p.n} className="bg-brand-gray/50 p-6 rounded-2xl border border-white/5">
              <span className="block text-4xl font-black text-brand-red mb-4">{p.n}</span>
              <h3 className="text-lg font-bold text-white mb-2">{p.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{p.text}</p>
            </li>
          ))}
        </ol>

        <div className="text-center mt-12">
          <a
            href="#contacto"
            className="inline-block bg-brand-red text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-red-700 transition-all uppercase"
          >
            Quiero cambiar de administración
          </a>
        </div>
      </div>
    </section>
  );
};

export default Proceso;
