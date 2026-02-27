import React from 'react';
import { Award, Briefcase, FileText, Gavel } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50 text-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-bold tracking-[0.3em] uppercase mb-4 text-gray-500">Especialistas em Revisão de ITBI</span>
          <h2 className="font-serif text-4xl md:text-5xl mb-6">BTM Advogados</h2>
          <p className="max-w-2xl text-gray-600 text-lg font-light">
            O BTM Advogados atua de forma especializada em Direito Tributário, com foco específico em revisão de ITBI em Porto Alegre.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <FileText size={32} strokeWidth={1} />,
              title: "Diversos processos com resultado positivo",
              desc: "Histórico de processos com êxito em revisão de ITBI."
            },
            {
              icon: <Award size={32} strokeWidth={1} />,
              title: "Clientes contemplados com restituição",
              desc: "Clientes que receberam de volta o valor pago a mais."
            },
            {
              icon: <Gavel size={32} strokeWidth={1} />,
              title: "Atuação estratégica administrativa e judicial",
              desc: "Atuação firme tanto na esfera administrativa quanto na judicial."
            },
            {
              icon: <Briefcase size={32} strokeWidth={1} />,
              title: "Conhecimento técnico e prático da jurisprudência atual",
              desc: "Domínio da jurisprudência atual sobre ITBI."
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center text-center">
              <div className="mb-6 text-black">{item.icon}</div>
              <h3 className="font-serif text-lg font-bold mb-3">{item.title}</h3>
              <p className="text-sm text-gray-500 font-light leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
            <p className="text-lg font-serif italic text-gray-700">"Cada caso é analisado individualmente, com estratégia própria."</p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;