import React from 'react';
import { Check, Scale, DollarSign } from 'lucide-react';

const RightsSection: React.FC = () => {
  return (
    <section id="direitos" className="py-24 bg-black text-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-20">
          <Scale className="w-12 h-12 mx-auto mb-6 text-white opacity-80" strokeWidth={1} />
          <h2 className="font-serif text-3xl md:text-5xl mb-4">Quem tem direito à revisão do ITBI?</h2>
          <div className="w-16 h-[1px] bg-white mx-auto opacity-50"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Column 1: Checklist */}
          <div>
            <h3 className="text-xl uppercase tracking-widest mb-8 border-b border-gray-800 pb-4">Requisitos</h3>
            <p className="text-gray-400 mb-8">Você pode ter direito à restituição se:</p>
            <ul className="space-y-6">
              {[
                "Comprou um imóvel nos últimos 5 anos",
                "O ITBI foi calculado com base em valor diferente do preço pago",
                "Houve avaliação unilateral do Município",
                "O imposto já foi pago integralmente"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start group">
                  <div className="mr-4 mt-1 w-6 h-6 border border-gray-600 rounded-full flex items-center justify-center group-hover:border-white group-hover:bg-white transition-all duration-300">
                    <Check size={14} className="text-transparent group-hover:text-black transition-colors duration-300" />
                  </div>
                  <span className="text-lg font-light text-gray-200">{item}</span>
                </li>
              ))}
            </ul>
            
            <div className="mt-10 p-6 bg-gray-900 border border-gray-800 rounded-sm">
              <p className="text-sm text-gray-400 leading-relaxed font-serif italic">
                "O entendimento dos tribunais é claro: o ITBI deve incidir sobre o valor real da transação, salvo prova de fraude."
              </p>
            </div>
          </div>

          {/* Column 2: Recovery */}
          <div>
             <h3 className="text-xl uppercase tracking-widest mb-8 border-b border-gray-800 pb-4">O que pode ser recuperado</h3>
             <div className="grid gap-6">
                <div className="bg-white text-black p-8 hover:transform hover:-translate-y-1 transition-transform duration-300">
                    <DollarSign className="w-8 h-8 mb-4" strokeWidth={1} />
                    <h4 className="font-bold text-lg mb-2">Restituição do ITBI pago a maior, com correção monetária</h4>
                    <p className="text-gray-600 font-light">Devolução do valor pago a maior, devidamente corrigido pela inflação.</p>
                </div>
                <div className="bg-transparent border border-gray-700 p-8 hover:border-white transition-colors duration-300">
                    <h4 className="font-bold text-lg mb-2 text-white">Valores que podem chegar a dezenas de milhares de reais</h4>
                    <p className="text-gray-400 font-light">Dependendo do imóvel, o valor a restituir pode ser muito significativo.</p>
                </div>
                <div className="bg-transparent border border-gray-700 p-8 hover:border-white transition-colors duration-300">
                    <h4 className="font-bold text-lg mb-2 text-white">Reconhecimento formal do seu direito perante o Município</h4>
                    <p className="text-gray-400 font-light">Confirmação do seu direito, evitando problemas futuros.</p>
                </div>
             </div>
             <p className="mt-6 text-gray-400 text-sm italic">
               👉 Quanto maior a diferença entre o valor pago e o valor arbitrado, maior o valor a ser restituído.
             </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default RightsSection;