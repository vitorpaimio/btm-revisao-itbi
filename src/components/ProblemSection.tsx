import React from 'react';
import { AlertTriangle, TrendingUp } from 'lucide-react';

const ProblemSection: React.FC = () => {
  return (
    <section id="problema" className="py-24 bg-white text-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-start">
          
          <div className="md:w-1/2">
             <div className="flex items-center mb-6">
                <AlertTriangle className="w-6 h-6 mr-3 text-black" strokeWidth={1.5} />
                <span className="text-sm uppercase tracking-widest font-bold">O Problema</span>
             </div>
             <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">
               ITBI calculado com valor superestimado.
             </h2>
             <p className="text-gray-600 leading-relaxed text-lg mb-6">
               Em milhares de casos, o ITBI foi calculado com base em avaliação própria do Município, ignorando o valor real pago pelo imóvel, o que gera cobrança indevida e ilegal.
             </p>
             <div className="border-l-2 border-black pl-6 py-2 my-8">
                <p className="italic text-xl text-black font-serif">
                  "Na prática, as Prefeituras vêm utilizando um valor de referência próprio, superior ao preço efetivo da compra e venda."
                </p>
             </div>
          </div>

          <div className="md:w-1/2 bg-gray-50 p-10 border border-gray-200">
            <h3 className="font-serif text-2xl mb-6">Resultado direto</h3>
            <ul className="space-y-6">
              <li className="flex items-start">
                <div className="mt-1 mr-4 w-2 h-2 bg-black rounded-full flex-shrink-0"></div>
                <div>
                  <strong className="block text-lg mb-1">Imposto maior do que o devido</strong>
                  <p className="text-gray-500 font-light">Você paga imposto sobre um valor que não reflete a realidade do negócio.</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="mt-1 mr-4 w-2 h-2 bg-black rounded-full flex-shrink-0"></div>
                <div>
                  <strong className="block text-lg mb-1">Prejuízo imediato ao comprador</strong>
                  <p className="text-gray-500 font-light">Dinheiro que sai do seu bolso injustamente no momento da compra.</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="mt-1 mr-4 w-2 h-2 bg-black rounded-full flex-shrink-0"></div>
                <div>
                  <strong className="block text-lg mb-1">Pagamento feito sem questionamento, por falta de informação</strong>
                  <p className="text-gray-500 font-light">Muitos pagam por desconhecimento técnico ou falta de informação jurídica.</p>
                </div>
              </li>
            </ul>
            
            <div className="mt-10 pt-8 border-t border-gray-200">
              <div className="flex items-center gap-4">
                 <TrendingUp className="w-8 h-8 text-black" strokeWidth={1} />
                 <div>
                    <p className="text-sm text-gray-500 uppercase tracking-wider">A boa notícia?</p>
                    <p className="font-bold text-lg">Esse valor pode ser recuperado judicialmente.</p>
                 </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProblemSection;