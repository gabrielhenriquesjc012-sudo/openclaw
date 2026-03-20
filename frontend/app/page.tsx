'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Integração futura: stripe checkout + webhook
    alert('Check seu email para confirmar o trial!');
  };

  return (
    <main className="max-w-6xl mx-auto px-6 py-24 grid gap-16">
      {/* Hero */}
      <section className="text-center space-y-6">
        <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-500">
          Link-in-bio que converte
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Analytics em tempo real, upsell 1‑click e automação de conteúdo para escalar seu MRR.
          <strong> Teste 7 dias grátis.</strong>
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
          <input
            type="email"
            placeholder="seu@email.com"
            required
            className="w-full px-4 py-3 rounded-lg bg-gray-800/80 border border-gray-600 focus:border-cyan-400 focus:outline-none"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <button
            type="submit"
            className="px-8 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 transition"
          >
            Iniciar Trial
          </button>
        </form>
        <p className="text-sm text-gray-500">❤️ Crédito ou débito. Cancele quando quiser.</p>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-8">
        {[
          ['📈', 'Analytics em tempo real', 'Veja conversões, receita e LTV no dashboard instantaneamente.'],
          ['⚡', 'Upsell 1‑click', 'Aumente o valor médio do pedido com order bumps e Downsell inteligente.'],
          ['🤖', 'Automação de conteúdo', 'Gere criativos para TikTok/Reels com IA, baseado em tendências reais.']
        ].map(([icon, title, desc], i) => (
          <div key={i} className="p-6 rounded-2xl bg-gray-800/50 border border-gray-700 backdrop-blur">
            <div className="text-4xl mb-4">{icon}</div>
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-gray-400">{desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-center">Preços</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            ['Básico', 'R$ 29/mês', 'Suporte por email', '1 funil', '500 visitas/mês'],
            ['Pro', 'R$ 79/mês', 'Suporte prioritário', '5 funis', 'Ilimitado'],
            ['Empresa', 'R$ 199/mês', 'Customer success', 'Funis ilimitados', 'API dedicada']
          ].map(([plan, price, support, funnels, visits], i) => (
            <div key={i} className={`p-8 rounded-2xl border ${i===1 ? 'border-cyan-500 bg-gray-800/70' : 'border-gray-700 bg-gray-800/40'}`}>
              <h3 className="text-2xl font-bold mb-2">{plan}</h3>
              <p className="text-3xl font-bold mb-4">{price}</p>
              <ul className="space-y-2 text-gray-300 mb-6">
                <li>✅ {support}</li>
                <li>✅ {funnels}</li>
                <li>✅ {visitas}</li>
              </ul>
              <button className={`w-full py-3 rounded-lg ${i===1 ? 'bg-cyan-600 hover:bg-cyan-500' : 'bg-gray-700 hover:bg-gray-600'}`}>
                Começar agora
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-500 text-sm pt-12">
        <p>© 2025 OpenClaw. Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}
