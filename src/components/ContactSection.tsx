import React from 'react';
import { Clock, ArrowRight } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <section id="contato" className="bg-white text-black">
      {/* Urgency Strip */}
      <div className="bg-gray-100 border-y border-gray-200 py-12">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          <Clock className="w-12 h-12 text-black flex-shrink-0" strokeWidth={1} />
          <div>
            <h3 className="text-2xl font-serif font-bold mb-1">Atenção ao Prazo: 5 Anos</h3>
            <p className="text-gray-600">
              O direito à restituição do ITBI prescreve em 5 anos. <br className="hidden md:inline"/>
              <span className="text-black font-semibold">Cada dia de espera pode significar perda definitiva do seu direito.</span>
            </p>
          </div>
        </div>
      </div>

      {/* Main CTA Area */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="font-serif text-4xl md:text-6xl mb-8 leading-none">
              Solicite sua <br/> 
              <span className="italic">análise especializada</span>
            </h2>
            
            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-black"></div>
                <p className="text-lg font-light">Atendimento sigiloso</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-black"></div>
                <p className="text-lg font-light">Avaliação clara e objetiva</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-black"></div>
                <p className="text-lg font-light">Atuação focada em resultado</p>
              </div>
            </div>

            <p className="text-xl font-serif italic text-gray-800">
              "Pagar imposto além do que a lei permite não é obrigação. É prejuízo."
            </p>
          </div>

          <div className="bg-black text-white p-10 md:p-14 shadow-2xl">
            <h3 className="text-2xl font-serif mb-8 border-b border-gray-800 pb-4">Entre em contato</h3>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Nome Completo</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-gray-600 py-3 text-white focus:outline-none focus:border-white transition-colors"
                  placeholder="Seu nome"
                />
              </div>
              
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-transparent border-b border-gray-600 py-3 text-white focus:outline-none focus:border-white transition-colors"
                  placeholder="Seu email"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Telefone / WhatsApp</label>
                <input 
                  type="tel" 
                  className="w-full bg-transparent border-b border-gray-600 py-3 text-white focus:outline-none focus:border-white transition-colors"
                  placeholder="(XX) XXXXX-XXXX"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Mensagem (Opcional)</label>
                <textarea 
                  rows={3}
                  className="w-full bg-transparent border-b border-gray-600 py-3 text-white focus:outline-none focus:border-white transition-colors resize-none"
                  placeholder="Descreva brevemente seu caso"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-white text-black font-bold uppercase tracking-widest py-4 mt-4 hover:bg-gray-200 transition-colors duration-300 flex justify-center items-center gap-2 group"
              >
                Enviar Solicitação
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;