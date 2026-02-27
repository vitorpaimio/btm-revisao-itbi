import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-16 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">

        <div className="text-center md:text-left">
          <img src="/assets/logos/logo-btm-branco.png" alt="BTM Advogados" className="h-10 mb-4 mx-auto md:mx-0" />
          <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Especialistas em Revisão de ITBI em Porto Alegre</p>
          <p className="text-sm text-gray-600 font-serif italic">Pagar imposto além do que a lei permite não é obrigação. É prejuízo.</p>
        </div>

        <div className="text-center md:text-right">
          <p className="text-xs text-gray-600 mb-2">
            &copy; {new Date().getFullYear()} BTM Advogados. <br />Todos os direitos reservados.
          </p>
          <a
            href="https://vitorpaim.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] text-gray-700 hover:text-white transition-colors uppercase tracking-wider block"
          >
            Desenvolvido por vitorpaim.io
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;