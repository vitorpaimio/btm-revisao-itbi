import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black text-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Placeholder for Porto Alegre or Abstract Cityscape - Grayscale */}
        <img
          src="/assets/backgrounds/hero-bg.png"
          alt="Porto Alegre Skyline"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-sm md:text-base uppercase tracking-[0.4em] mb-4 text-gray-300 animate-fade-in-up">
          Direito Tributário | Porto Alegre
        </h2>

        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8">
          Comprou um imóvel e <br />
          <span className="italic font-light">pagou ITBI?</span>
        </h1>

        <div className="w-24 h-[1px] bg-white mx-auto mb-8"></div>

        <p className="text-lg md:text-xl text-gray-200 mb-4 max-w-2xl mx-auto font-light leading-relaxed">
          Você pode ter pago ITBI a mais: decisão recente permite a restituição dos valores pagos nos últimos 5 anos.
        </p>
        <p className="text-base md:text-lg text-gray-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Em milhares de casos, o ITBI foi calculado com base em avaliação própria do Município, ignorando o valor real pago pelo imóvel, o que gera cobrança indevida e ilegal.
        </p>

        <a
          href="#contato"
          className="inline-block border border-white px-10 py-4 text-sm md:text-base uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
        >
          Solicitar Análise do Caso
        </a>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#problema" className="text-white opacity-70 hover:opacity-100">
          <ChevronDown size={32} strokeWidth={1} />
        </a>
      </div>
    </section>
  );
};

export default Hero;