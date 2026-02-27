import React, { useState, useCallback, useRef, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '5551999999999';

function formatarMoedaInput(value: string): string {
  const valor = value.replace(/\D/g, '');
  if (valor === '') return '';
  const num = (parseInt(valor, 10) / 100).toFixed(2);
  const [int, dec] = num.split('.');
  const intFormatted = int.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `R$ ${intFormatted},${dec}`;
}

function converterParaNumero(valor: string): number {
  if (!valor || !valor.trim()) return 0;
  const num = valor
    .replace('R$', '')
    .replace(/\./g, '')
    .replace(',', '.')
    .trim();
  return parseFloat(num) || 0;
}

function numeroParaMoeda(numero: number): string {
  return numero.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export interface ResultadoCalculo {
  valorNegocio: number;
  itbiFinanciado: number;
  itbiRecursoProprio: number;
  itbiCorreto: number;
  valorPago: number;
  valorReceber: number;
}

const CalculadoraITBI: React.FC = () => {
  const [valorNegocio, setValorNegocio] = useState('');
  const [valorFinanciado, setValorFinanciado] = useState('');
  const [valorPago, setValorPago] = useState('');
  const [resultado, setResultado] = useState<ResultadoCalculo | null>(null);
  const [erro, setErro] = useState('');
  const resultadoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (resultado && resultadoRef.current) {
      resultadoRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [resultado]);

  const handleBlurMoeda = useCallback(
    (campo: 'negocio' | 'financiado' | 'pago') => {
      if (campo === 'negocio') setValorNegocio((v) => formatarMoedaInput(v));
      if (campo === 'financiado') setValorFinanciado((v) => formatarMoedaInput(v));
      if (campo === 'pago') setValorPago((v) => formatarMoedaInput(v));
    },
    []
  );

  const calcular = useCallback(() => {
    setErro('');
    const vNegocio = converterParaNumero(valorNegocio);
    const vFinanciado = converterParaNumero(valorFinanciado);
    const vPago = converterParaNumero(valorPago);

    if (vNegocio === 0) {
      setErro('Por favor, preencha o valor do negócio.');
      return;
    }
    if (vPago === 0) {
      setErro('Por favor, preencha o valor do ITBI pago.');
      return;
    }

    const recursoProprio = vNegocio - vFinanciado;
    const itbiFinanciado = vFinanciado * 0.005;
    const itbiRecursoProprio = recursoProprio * 0.03;
    const itbiCorreto = itbiFinanciado + itbiRecursoProprio;
    const valorReceber = vPago - itbiCorreto;

    setResultado({
      valorNegocio: vNegocio,
      itbiFinanciado,
      itbiRecursoProprio,
      itbiCorreto,
      valorPago: vPago,
      valorReceber,
    });
  }, [valorNegocio, valorFinanciado, valorPago]);

  const mensagemWhatsApp = resultado
    ? `Olá! Utilizei a calculadora de ITBI do site. Meu possível valor a receber de restituição é *${numeroParaMoeda(resultado.valorReceber)}*. Gostaria de uma análise do meu caso.`
    : 'Olá! Gostaria de mais informações sobre revisão de ITBI.';

  const urlWhatsApp = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodeURIComponent(mensagemWhatsApp)}`;

  return (
    <div className="bg-white text-black border border-gray-200 shadow-xl p-8 md:p-10">
      <h3 className="text-2xl font-serif mb-2">Calculadora ITBI</h3>
      <p className="text-sm text-gray-500 uppercase tracking-widest mb-8">Porto Alegre — RS</p>

      <div className="space-y-6">
        <div>
          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
            Valor do negócio
          </label>
          <span className="block text-xs text-gray-400 mb-1">Valor total pago pelo imóvel</span>
          <input
            type="text"
            value={valorNegocio}
            onChange={(e) => setValorNegocio(e.target.value)}
            onBlur={() => handleBlurMoeda('negocio')}
            placeholder="R$ 0,00"
            className="w-full bg-gray-50 border border-gray-200 py-3 px-4 text-black focus:outline-none focus:border-black transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
            Valor financiado
          </label>
          <span className="block text-xs text-gray-400 mb-1">Deixe em branco se não houver financiamento</span>
          <input
            type="text"
            value={valorFinanciado}
            onChange={(e) => setValorFinanciado(e.target.value)}
            onBlur={() => handleBlurMoeda('financiado')}
            placeholder="R$ 0,00"
            className="w-full bg-gray-50 border border-gray-200 py-3 px-4 text-black focus:outline-none focus:border-black transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
            ITBI pago
          </label>
          <span className="block text-xs text-gray-400 mb-1">Valor que você pagou de imposto</span>
          <input
            type="text"
            value={valorPago}
            onChange={(e) => setValorPago(e.target.value)}
            onBlur={() => handleBlurMoeda('pago')}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), calcular())}
            placeholder="R$ 0,00"
            className="w-full bg-gray-50 border border-gray-200 py-3 px-4 text-black focus:outline-none focus:border-black transition-colors"
          />
        </div>

        {erro && <p className="text-sm text-red-600">{erro}</p>}

        <button
          type="button"
          onClick={calcular}
          className="w-full bg-black text-white font-bold uppercase tracking-widest py-4 hover:bg-gray-800 transition-colors duration-300"
        >
          Calcular
        </button>
      </div>

      {resultado && (
        <div ref={resultadoRef} className="mt-8 pt-8 border-t border-gray-200">
          <h4 className="text-lg font-serif font-bold mb-6">Resultado do cálculo</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between">
              <span className="text-gray-600">Valor do negócio</span>
              <span className="font-semibold">{numeroParaMoeda(resultado.valorNegocio)}</span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray-600">Financiado (0,5%)</span>
              <span className="font-semibold">{numeroParaMoeda(resultado.itbiFinanciado)}</span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray-600">Recurso próprio (3%)</span>
              <span className="font-semibold">{numeroParaMoeda(resultado.itbiRecursoProprio)}</span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray-600">ITBI correto</span>
              <span className="font-semibold">{numeroParaMoeda(resultado.itbiCorreto)}</span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray-600">ITBI pago</span>
              <span className="font-semibold">{numeroParaMoeda(resultado.valorPago)}</span>
            </li>
          </ul>
          <div className="mt-6 p-4 bg-black text-white text-center">
            <p className="text-xs uppercase tracking-wider opacity-90 mb-1">Possível valor a receber</p>
            <p className="text-2xl md:text-3xl font-bold">{numeroParaMoeda(resultado.valorReceber)}</p>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            Valor financiado: alíquota 0,5%. Recurso próprio: 3%. A diferença entre o pago e o correto é o possível valor a receber.
          </p>

          <a
            href={urlWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 w-full flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold uppercase tracking-widest py-4 hover:bg-[#20BD5A] transition-colors duration-300"
          >
            <MessageCircle size={22} />
            Falar no WhatsApp
          </a>
        </div>
      )}
    </div>
  );
};

export default CalculadoraITBI;
