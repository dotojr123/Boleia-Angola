import React from 'react';
import { Target, Shield, Zap, TrendingUp } from 'lucide-react';

export const ProposalView: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 animate-fade-in">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-12 rounded-3xl mb-12 text-center md:text-left shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
           <div className="relative z-10">
            <span className="inline-block px-3 py-1 bg-amber-400 text-slate-900 text-xs font-bold rounded-full mb-4 tracking-wider uppercase">
                Fase 1: MVP Comercial
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Boleia Angola</h1>
            <p className="text-slate-400 text-xl max-w-2xl">Proposta de Parceria Estratégica para revolucionar a mobilidade interurbana.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-8">
            
            {/* Left Column (Main) */}
            <div className="md:col-span-8 space-y-12">
                
                {/* The Problem & Solution */}
                <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                    <Target className="mr-3 text-blue-600" size={28} /> O Desafio & Solução
                </h2>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 text-slate-600 leading-relaxed space-y-6">
                    <div>
                        <h3 className="text-slate-900 font-bold text-lg mb-2">O Problema</h3>
                        <p>Viajar entre cidades em Angola é frequentemente caro, desconfortável ou inseguro. Motoristas viajam com bancos vazios, desperdiçando combustível, enquanto passageiros enfrentam dificuldades para encontrar transporte confiável.</p>
                    </div>
                    <hr className="border-slate-100" />
                    <div>
                        <h3 className="text-slate-900 font-bold text-lg mb-2">A Solução</h3>
                        <p>Uma plataforma web leve e otimizada que conecta motoristas e passageiros para dividir custos. Foco inicial em rotas de alta demanda (ex: Luanda-Benguela) com uma abordagem comunitária.</p>
                    </div>
                </div>
                </section>

                {/* MVP Scope */}
                <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                    <Zap className="mr-3 text-amber-500" size={28} /> Escopo do MVP (Fase 1)
                </h2>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                    <ul className="grid md:grid-cols-2 gap-4">
                    {[
                        "Web App Responsivo (Mobile First)",
                        "Busca inteligente de rotas e filtros",
                        "Cadastro simplificado (Motorista/Passageiro)",
                        "Sistema de Reserva via WhatsApp (Low-code)",
                        "Perfis com avaliação e verificação",
                        "Cálculo automático de preço sugerido"
                    ].map((item, i) => (
                        <li key={i} className="flex items-start text-slate-700 bg-slate-50 p-3 rounded-lg">
                        <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 shrink-0"></span>
                        {item}
                        </li>
                    ))}
                    </ul>
                </div>
                </section>

                {/* Roadmap */}
                <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                    <TrendingUp className="mr-3 text-purple-600" size={28} /> Roadmap de Evolução
                </h2>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                    <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                        
                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-blue-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 text-white font-bold text-xs">01</div>
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-blue-50 p-4 rounded-xl border border-blue-100">
                                <div className="font-bold text-blue-900">Fase 1 (Atual)</div>
                                <div className="text-sm text-blue-700">Validação de Comunidade e Web App Simples.</div>
                            </div>
                        </div>

                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 text-slate-500 font-bold text-xs">02</div>
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-100">
                                <div className="font-bold text-slate-900">Fase 2 (Escala)</div>
                                <div className="text-sm text-slate-500">App Nativo (iOS/Android) e Pagamentos Digitais integrados.</div>
                            </div>
                        </div>

                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 text-slate-500 font-bold text-xs">03</div>
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-100">
                                <div className="font-bold text-slate-900">Fase 3 (Expansão)</div>
                                <div className="text-sm text-slate-500">GPS Tempo Real, Boleia Corporativa e Entregas.</div>
                            </div>
                        </div>

                    </div>
                </div>
                </section>
            </div>

            {/* Right Column (CTA) */}
            <div className="md:col-span-4">
                <div className="sticky top-24">
                    <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-3xl text-white shadow-xl text-center">
                        <Shield className="w-12 h-12 text-blue-200 mx-auto mb-6" />
                        <h3 className="text-2xl font-bold mb-4">Pronto para investir?</h3>
                        <p className="text-blue-100 mb-8 leading-relaxed">
                            Modelo de negócio validado com baixo custo inicial de implementação e alto potencial de viralização em Angola.
                        </p>
                        <button className="w-full bg-white text-blue-800 font-bold py-4 px-6 rounded-xl hover:bg-blue-50 transition-colors shadow-lg">
                            Agendar Reunião
                        </button>
                        <p className="mt-4 text-xs text-blue-200 opacity-80">Disponibilidade para início imediato.</p>
                    </div>

                    <div className="mt-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <h4 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wide">Destaques Técnicos</h4>
                        <ul className="space-y-3 text-sm text-slate-600">
                            <li className="flex items-center"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>Stack Moderna (React/Node)</li>
                            <li className="flex items-center"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>Hospedagem em Nuvem</li>
                            <li className="flex items-center"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>Design System Escalável</li>
                            <li className="flex items-center"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>SEO Otimizado</li>
                        </ul>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};
