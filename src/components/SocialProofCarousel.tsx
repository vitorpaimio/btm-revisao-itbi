import React from 'react';

// Define the structure for a testimonial
interface Testimonial {
    id: number;
    name: string;
    role: string;
    content: string;
    image?: string;
}

const testimonials: Testimonial[] = [
    {
        id: 1,
        name: "Carlos Eduardo",
        role: "Investidor Imobiliário",
        content: "A recuperação do ITBI foi essencial para o fluxo de caixa dos meus novos investimentos. Processo transparente e ágil.",
    },
    {
        id: 2,
        name: "Fernanda Oliveira",
        role: "Médica",
        content: "Não sabia que tinha pago valores indevidos. A equipe foi excelente em explicar e buscar meu direito.",
    },
    {
        id: 3,
        name: "Roberto Martins",
        role: "Empresário",
        content: "Profissionalismo ímpar. O retorno financeiro superou minhas expectativas.",
    }
];

const SocialProofCarousel: React.FC = () => {
    return (
        <section className="py-20 bg-gray-50 text-black">
            <div className="max-w-6xl mx-auto px-6">
                <h2 className="text-3xl font-serif font-bold text-center mb-12">
                    O que dizem nossos clientes
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((item) => (
                        <div key={item.id} className="bg-white p-8 rounded-sm shadow-sm border border-gray-100 flex flex-col items-center text-center">
                            {/* Placeholder for avatar if we had images */}
                            {/* <img src={item.image || `/assets/social-proof/avatar-${item.id}.webp`} alt={item.name} className="w-16 h-16 rounded-full mb-4 object-cover bg-gray-200" loading="lazy" /> */}
                            <div className="w-12 h-12 bg-gray-200 rounded-full mb-4 flex items-center justify-center text-gray-500 font-serif text-xl">
                                {item.name.charAt(0)}
                            </div>
                            <p className="text-gray-600 italic mb-6">"{item.content}"</p>
                            <h3 className="font-bold text-lg font-serif">{item.name}</h3>
                            <span className="text-xs uppercase tracking-widest text-gray-400">{item.role}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SocialProofCarousel;
