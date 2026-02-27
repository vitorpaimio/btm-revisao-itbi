import React from 'react';

const ProcessSection: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Análise da escritura e do valor efetivo da compra",
      desc: "Análise da escritura e do valor efetivo da compra do imóvel."
    },
    {
      num: "02",
      title: "Comparação com a base utilizada no cálculo do ITBI",
      desc: "Comparação técnica com a base de cálculo utilizada no ITBI."
    },
    {
      num: "03",
      title: "Identificação do valor pago indevidamente",
      desc: "Cálculo exato do valor pago a maior a ser recuperado."
    },
    {
      num: "04",
      title: "Propositura do pedido administrativo ou ação judicial",
      desc: "Propositura do pedido administrativo ou ingresso com ação judicial competente."
    }
  ];

  return (
    <section id="como-funciona" className="py-24 bg-black text-white border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-gray-800 pb-8">
          <div>
             <h2 className="font-serif text-3xl md:text-5xl mb-2">Como funciona a análise do seu caso</h2>
             <p className="text-gray-400 font-light">Passo a passo, do documento à ação.</p>
          </div>
          <div className="hidden md:block text-right max-w-xs">
            <p className="text-xs text-gray-500 uppercase tracking-widest">Sem burocracia</p>
            <p className="text-sm text-gray-300 mt-2">Você não precisa lidar com a burocracia nem discutir com o Município.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              <div className="absolute -top-4 -left-4 text-6xl font-serif font-bold text-gray-900 z-0 group-hover:text-gray-800 transition-colors duration-300 select-none">
                {step.num}
              </div>
              <div className="relative z-10 pt-8 pl-4">
                <h3 className="text-xl font-bold mb-4 border-l-2 border-white pl-4 py-1">
                  {step.title}
                </h3>
                <p className="text-gray-400 font-light leading-relaxed pl-4 border-l border-gray-800 group-hover:border-gray-600 transition-colors duration-300 h-24">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;