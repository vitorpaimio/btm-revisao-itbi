import React from 'react';
import { Clock } from 'lucide-react';
import CalculadoraITBI from './CalculadoraITBI';

const ContactSection: React.FC = () => {
  return (
    <section id="contato" className="bg-white text-black">
      {/* Urgency Strip */}
      <div className="bg-gray-100 border-y border-gray-200 py-12">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          <Clock className="w-12 h-12 text-black flex-shrink-0" strokeWidth={1} />
          <div>
            <h3 className="text-2xl font-serif font-bold mb-1">Atenção ao prazo: 5 anos</h3>
            <p className="text-gray-600">
              O direito à restituição do ITBI prescreve em 5 anos. <br className="hidden md:inline"/>
              <span className="text-black font-semibold">Cada dia de espera pode significar perda definitiva do seu direito.</span>
            </p>
          </div>
        </div>
      </div>

      {/* Calculator + CTA */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="font-serif text-4xl md:text-6xl mb-8 leading-none">
              Calcule seu <br />
              <span className="italic">possível ganho</span>
            </h2>
            <p className="text-lg text-gray-600 mb-10 max-w-md">
              Informe os valores do seu imóvel e do ITBI pago. Ao final, você pode falar conosco pelo WhatsApp para uma análise especializada.
            </p>
            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-black" />
                <p className="text-lg font-light">Atendimento sigiloso</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-black" />
                <p className="text-lg font-light">Avaliação clara e objetiva</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-black" />
                <p className="text-lg font-light">Atuação focada em resultado</p>
              </div>
            </div>
            <p className="text-xl font-serif italic text-gray-800">
              Pagar imposto além do que a lei permite não é obrigação. É prejuízo.
            </p>
          </div>
          <div className="lg:sticky lg:top-28">
            <CalculadoraITBI />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;