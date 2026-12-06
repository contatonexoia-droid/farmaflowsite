import React, { useState, useEffect } from 'react';
import { Check, MessageCircle, Sparkles, Shield, ArrowRight, Star, Bot, Flame, Clock, CalendarClock } from 'lucide-react';
import { pricingPlans, getWhatsAppLink } from '../data/content';

const OFFER_DEADLINE = new Date('2026-12-31T23:59:59-03:00').getTime();

const getRemainingTime = () => {
  const diff = Math.max(0, OFFER_DEADLINE - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
};

export const PricingSection: React.FC = () => {
  const [countdown, setCountdown] = useState(getRemainingTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getRemainingTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  const allFeaturesList = [
    'Catálogo Digital ilimitado com sua marca',
    'Central de Chat Anti-Colisão + Agente de IA 24/7',
    'Alertas de SLA e Recuperação de Abandonados',
    'Indicadores do Chat + Pesquisa CSAT (1 a 5)',
    'Validação de Receitas Controladas (SNGPC)',
    'Gestor de Entregas, Push Gratuito, Radar e Artes'
  ];

  return (
    <section id="planos" className="py-24 relative overflow-hidden scroll-mt-24">
      
      {/* Background glow orbs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-emerald-600/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-emerald-400 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>INVESTIMENTO TRANSPARENTE &amp; SEM SURPRESAS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight mb-4">
            Escolha o Plano Ideal
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Planos transparentes e acessíveis para acelerar as vendas da sua farmácia. Sem taxas ocultas e sem cobrança de comissão sobre suas vendas.
          </p>
        </div>

        {/* FEATURED DEADLINE OFFER BANNER: ALL FEATURES FOR R$ 197,00/MÊS UNTIL 31/12/2026 */}
        <div className="max-w-6xl mx-auto mb-16 relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/35 via-emerald-500/35 to-purple-500/35 rounded-3xl blur-xl opacity-75 pointer-events-none"></div>

          <div className="relative rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900/95 to-slate-950 border-2 border-amber-400/60 p-6 sm:p-8 lg:p-10 shadow-2xl overflow-hidden">
            {/* Top Offer Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-6 border-b border-slate-800/90">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/50 text-amber-300 text-xs font-mono font-bold tracking-wide">
                <Flame className="w-4 h-4 text-amber-400 animate-pulse shrink-0" />
                <span>OFERTA EXCLUSIVA · SOMENTE ATÉ 31/12/2026</span>
              </div>

              {/* Live Countdown to 31/12/2026 */}
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-slate-400 hidden sm:inline flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-400 inline mr-1" />
                  Encerra em:
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-amber-500/40 text-amber-300 font-bold">
                    {pad(countdown.days)}d
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-amber-500/40 text-amber-300 font-bold">
                    {pad(countdown.hours)}h
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-amber-500/40 text-amber-300 font-bold">
                    {pad(countdown.minutes)}m
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-amber-500/40 text-amber-300 font-bold">
                    {pad(countdown.seconds)}s
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left: Offer Details & Features */}
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading leading-tight">
                    Todos os Recursos do FarmaFlow por Apenas{' '}
                    <span className="bg-gradient-to-r from-amber-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                      R$ 197,00/mês
                    </span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
                    Condição especial de fim de ano: tenha acesso completo a <strong className="text-white">todas as funcionalidades</strong> (inclusive Central de Chat com IA 24/7, Pesquisa CSAT, Alertas de SLA e Gestão Completa) pagando apenas <strong className="text-emerald-300">R$ 197,00 por mês</strong>. <strong className="text-amber-300">Válido exclusivamente para quem assinar até o dia 31/12/2026.</strong>
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {allFeaturesList.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                      <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Price Box + CTA */}
              <div className="lg:col-span-5 bg-slate-950/90 rounded-2xl border border-amber-500/35 p-6 space-y-5 shadow-xl">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400 line-through">De R$ 297,00/mês</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                      Economize R$ 100/mês
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1.5 pt-1">
                    <span className="text-sm text-slate-400 font-mono">R$</span>
                    <span className="text-5xl font-extrabold font-mono text-white tracking-tight">
                      197<span className="text-2xl text-emerald-300">,00</span>
                    </span>
                    <span className="text-xs text-slate-400 font-mono">/mês</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-amber-300 pt-1">
                    <CalendarClock className="w-3.5 h-3.5 shrink-0" />
                    <span>Válido somente para assinaturas até 31/12/2026</span>
                  </div>
                </div>

                <a
                  id="offer-2026-cta-btn"
                  href={getWhatsAppLink(
                    'Olá Evandro! Quero garantir a oferta até 31/12/2026 com TODOS os recursos do FarmaFlow por apenas R$ 197,00/mês!'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-amber-400 via-emerald-400 to-cyan-400 hover:from-amber-300 hover:to-cyan-300 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 hover:scale-[1.02] transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-slate-950 shrink-0" />
                  <span>Garantir R$ 197,00/mês Agora</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>

                <p className="text-[11px] text-center text-slate-400 font-mono">
                  0% de comissão sobre vendas · Todos os recursos liberados
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid (4 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch max-w-7xl mx-auto">
          {pricingPlans.map((plan) => {
            const isPopular = plan.popular;
            const isAi = plan.isAiPlan;

            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative transition-all duration-300 ${
                  isAi
                    ? 'glass-card bg-slate-950/95 border-2 border-amber-400/80 shadow-2xl shadow-amber-500/15 lg:-translate-y-3 z-20 hover:border-amber-300'
                    : isPopular
                    ? 'glass-card bg-slate-950/95 border-2 border-emerald-500/70 shadow-2xl shadow-emerald-500/15 lg:-translate-y-2 z-10 hover:border-emerald-400'
                    : 'glass-card bg-slate-950/70 border border-slate-800/90 hover:border-slate-700'
                }`}
              >
                {/* Popular / Recommended Pill Floating Above */}
                {plan.badge && (
                  <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full font-mono font-extrabold text-[10px] sm:text-[11px] tracking-wide shadow-md flex items-center gap-1.5 whitespace-nowrap ${
                    isAi
                      ? 'bg-gradient-to-r from-amber-400 via-emerald-400 to-cyan-400 text-slate-950 shadow-amber-500/30'
                      : isPopular
                      ? 'bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 text-slate-950 shadow-emerald-500/30'
                      : 'bg-slate-800 text-slate-200 border border-slate-700'
                  }`}>
                    {isAi && <Flame className="w-3.5 h-3.5 fill-slate-950" />}
                    {isPopular && !isAi && <Star className="w-3.5 h-3.5 fill-slate-950" />}
                    <span>{plan.badge}</span>
                  </div>
                )}

                <div>
                  {/* Plan Title & Tag */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-white font-heading">{plan.name}</h3>
                      
                      {plan.highlightTag && (
                        <span className={`px-2.5 py-0.5 rounded-lg text-[10px] sm:text-[11px] font-mono font-bold tracking-wide border whitespace-nowrap ${
                          isAi
                            ? 'bg-amber-950/80 text-amber-300 border-amber-500/60'
                            : 'bg-emerald-950/80 text-emerald-300 border-emerald-600/60'
                        }`}>
                          {plan.highlightTag}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-400 mt-2 leading-relaxed min-h-[38px]">
                      {plan.description}
                    </p>
                  </div>

                  {/* Price Block */}
                  <div className={`mb-6 p-4 rounded-2xl border ${
                    isAi 
                      ? 'bg-amber-950/25 border-amber-500/45' 
                      : isPopular
                      ? 'bg-emerald-950/20 border-emerald-800/40'
                      : 'bg-slate-900/80 border-slate-800/80'
                  }`}>
                    {plan.originalPrice && (
                      <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                        <span className="text-slate-400 line-through">
                          De R$ {plan.originalPrice},00/mês
                        </span>
                        <span className="text-amber-300 font-bold">ATÉ 31/12/2026</span>
                      </div>
                    )}

                    <div className="flex items-baseline gap-1.5">
                      <span className="text-sm text-slate-400 font-mono">R$</span>
                      <span className={`text-4xl font-extrabold font-mono font-heading ${
                        isAi 
                          ? 'text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-emerald-300 to-cyan-300' 
                          : isPopular
                          ? 'text-emerald-300'
                          : 'text-white'
                      }`}>
                        {plan.price}{isAi ? ',00' : ''}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">{plan.period}</span>
                    </div>

                    {plan.promoDeadline ? (
                      <span className="text-[11px] text-amber-300 block mt-1.5 font-mono font-semibold">
                        {plan.promoDeadline}
                      </span>
                    ) : plan.billingNote ? (
                      <span className="text-[11px] text-slate-400 block mt-1.5 font-mono">
                        {plan.billingNote}
                      </span>
                    ) : null}
                  </div>

                  {/* Features List */}
                  <div className="space-y-2.5 mb-6">
                    <span className="text-[11px] font-mono uppercase text-slate-400 block mb-2 font-bold">
                      Recursos Inclusos:
                    </span>
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          isAi
                            ? 'bg-amber-500/20 text-amber-300'
                            : isPopular
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-cyan-500/20 text-cyan-300'
                        }`}>
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="leading-snug text-slate-300">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button & Bottom details */}
                <div className="pt-3 border-t border-slate-800/60">
                  <a
                    href={getWhatsAppLink(plan.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3.5 px-4 rounded-2xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-300 text-center ${
                      isAi
                        ? 'bg-gradient-to-r from-amber-400 via-emerald-400 to-cyan-400 hover:from-amber-300 hover:to-cyan-300 text-slate-950 shadow-lg shadow-amber-500/30 hover:scale-[1.02]'
                        : isPopular
                        ? 'bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 shadow-lg shadow-emerald-500/30 hover:scale-[1.02]'
                        : 'bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700 hover:border-cyan-500/40 hover:scale-[1.02]'
                    }`}
                  >
                    {isAi ? <Bot className="w-4 h-4 shrink-0" /> : <MessageCircle className="w-4 h-4 shrink-0" />}
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>

                  {plan.billingNote && (
                    <p className={`text-[10px] text-center mt-2.5 font-mono ${isAi ? 'text-amber-300/90 font-semibold' : 'text-slate-500'}`}>
                      {plan.billingNote}
                    </p>
                  )}
                </div>

              </div>
            );
          })}
        </div>

        {/* Security & Guarantee Strip */}
        <div className="mt-16 max-w-4xl mx-auto p-6 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row items-center justify-around gap-6 text-center sm:text-left text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>0% de comissão sobre suas vendas</span>
          </div>
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-cyan-400 shrink-0" />
            <span>Ativação rápida no mesmo dia</span>
          </div>
          <div className="flex items-center gap-3">
            <Bot className="w-5 h-5 text-amber-400 shrink-0" />
            <span>Oferta de R$ 197,00/mês válida até 31/12/2026</span>
          </div>
        </div>

      </div>
    </section>
  );
};
