import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  MessageCircle, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  ShoppingBag, 
  FileText, 
  TrendingUp, 
  Laptop, 
  Sparkles,
  Lock,
  Send,
  Paperclip,
  Flame,
  Bot,
  User,
  Check
} from 'lucide-react';
import { getWhatsAppLink, samplePrescriptions } from '../data/content';

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'catalogo' | 'receitas' | 'whatsapp' | 'agente' | 'ia'>('catalogo');
  const [timerSeconds, setTimerSeconds] = useState(942); // 15:42

  // Live countdown timer simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setTimerSeconds((prev) => (prev > 0 ? prev - 1 : 1800));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `00:${m}:${s}`;
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-cyan-600/15 via-teal-500/10 to-emerald-500/15 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute top-1/3 -right-20 w-[450px] h-[450px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute top-2/3 -left-20 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>

      {/* Cyber Grid Overlay */}
      <div className="absolute inset-0 cyber-grid opacity-50 pointer-events-none -z-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Discreet Launch Badge + Positioning */}
        <div className="flex flex-col items-center gap-3 mb-8">
          <a
            href="#central-e-redes"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/35 text-[11px] sm:text-xs font-mono text-cyan-200 backdrop-blur-md shadow-lg shadow-cyan-500/10 hover:border-cyan-400/70 hover:bg-cyan-950/80 transition-all"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping shrink-0"></span>
            <span className="font-semibold tracking-wide">
              Novo: Indicadores do Chat, CSAT Automático, Alertas de SLA e Visão de Redes
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-cyan-400 shrink-0 hidden sm:inline-block" />
          </a>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1] max-w-5xl mx-auto font-heading text-white">
          Seu WhatsApp Não Precisa Ser <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent drop-shadow-sm">
            Um Balcão Lotado.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
          O FarmaFlow une <strong className="text-white font-semibold">Catálogo Digital</strong>, <strong className="text-white font-semibold">Central de Atendimento no WhatsApp com IA e Equipe</strong>, <strong className="text-white font-semibold">Indicadores Gerenciais com Pesquisa CSAT</strong> e <strong className="text-white font-semibold">Gestão Multi-Loja (Matriz e Filiais)</strong> em uma única plataforma feita para drogarias.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
          <a
            id="hero-primary-whatsapp-btn"
            href={getWhatsAppLink('Olá! Quero conhecer o FarmaFlow e aproveitar a oferta de todos os recursos por R$ 197,00/mês até 31/12/2026.')}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto relative group overflow-hidden rounded-full p-px font-bold text-base sm:text-lg transition-all duration-300 shadow-2xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-105"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 rounded-full animate-pulse"></span>
            <span className="relative block px-8 py-4 bg-slate-950 rounded-full text-white font-heading font-bold flex items-center justify-center gap-3 transition-colors group-hover:bg-transparent">
              <MessageCircle className="w-6 h-6 text-emerald-400 group-hover:text-white transition-colors" />
              <span>Quero Vender com Mais Organização</span>
              <ArrowRight className="w-5 h-5 text-cyan-400 group-hover:translate-x-1 transition-transform" />
            </span>
          </a>

          <a
            href="#demonstracao"
            className="w-full sm:w-auto px-7 py-4 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 hover:border-cyan-500/50 text-slate-200 hover:text-white font-semibold text-sm sm:text-base transition-all duration-200 flex items-center justify-center gap-2 backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Veja na Prática ↓</span>
          </a>
        </div>

        {/* Limited-Time Promo Offer Callout (until 31/12/2026) */}
        <div className="mb-10 flex justify-center">
          <a
            href="#planos"
            className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-amber-950/50 border border-amber-400/45 text-xs sm:text-sm text-amber-200 hover:border-amber-300 hover:bg-amber-950/70 transition-all shadow-lg shadow-amber-950/30"
          >
            <Flame className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong className="text-white">Oferta até 31/12/2026:</strong> Todos os recursos liberados por apenas{' '}
              <strong className="text-emerald-300 font-mono">R$ 197,00/mês</strong> — somente para quem assinar até 31/12/2026
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          </a>
        </div>

        {/* Hero Trust Points */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-12 text-xs sm:text-sm text-slate-300 font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Catálogo com a sua marca</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Central de Chat Anti-Colisão</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Indicadores, SLA &amp; CSAT</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Gestão de Redes (Matriz e Filiais)</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Validação de receitas SNGPC</span>
          </div>
        </div>

        {/* INTERACTIVE PRODUCT SIMULATOR */}
        <div id="demonstracao" className="relative max-w-5xl mx-auto scroll-mt-28">
          {/* Subtle Outer Glow */}
          <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500/25 via-emerald-500/20 to-teal-500/25 rounded-3xl blur-2xl opacity-75 pointer-events-none"></div>

          <div className="relative rounded-2xl sm:rounded-3xl bg-slate-950/90 border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-2xl text-left">
            
            {/* Top Window Bar */}
            <div className="h-12 bg-slate-900/90 border-b border-slate-800/90 px-4 sm:px-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
              </div>

              {/* URL simulator */}
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300 bg-slate-950/80 px-4 py-1.5 rounded-full border border-slate-800 max-w-xs sm:max-w-md truncate">
                <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                <span className="truncate">farmaflow.site/drogaria-saolucas</span>
              </div>

              <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2.5 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>AO VIVO</span>
              </div>
            </div>

            {/* Interactive Feature Tabs Switcher */}
            <div className="bg-slate-950/80 border-b border-slate-800/80 px-4 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto scrollbar-none">
              <button
                onClick={() => setActiveTab('catalogo')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'catalogo'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Flame className="w-4 h-4 text-orange-400" />
                <span>1. Catálogo & Ofertas Relâmpago</span>
              </button>

              <button
                onClick={() => setActiveTab('receitas')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'receitas'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm shadow-emerald-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <FileText className="w-4 h-4 text-emerald-400" />
                <span>2. Validador de Receitas (SNGPC)</span>
              </button>

              <button
                onClick={() => setActiveTab('whatsapp')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'whatsapp'
                    ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 shadow-sm shadow-teal-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <MessageCircle className="w-4 h-4 text-teal-400" />
                <span>3. Pedido WhatsApp 1-Click</span>
              </button>

              <button
                onClick={() => setActiveTab('agente')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'agente'
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm shadow-purple-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Laptop className="w-4 h-4 text-purple-400" />
                <span>4. Agente Desktop Sync</span>
              </button>

              <button
                onClick={() => setActiveTab('ia')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'ia'
                    ? 'bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-purple-200 border border-purple-500/60 shadow-md shadow-purple-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Bot className="w-4 h-4 text-pink-400" />
                <span>5. Chat & Agente de IA</span>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-purple-900/80 text-purple-300 border border-purple-600/60">
                  PREMIUM
                </span>
              </button>
            </div>

            {/* TAB CONTENT 1: CATALOGO & OFERTAS (TELA REAL) */}
            {activeTab === 'catalogo' && (
              <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-slate-950">
                {/* Left: Real Catalog Screenshot focused on top */}
                <div className="lg:col-span-7 space-y-3">
                  <figure className="rounded-2xl border border-slate-800 bg-slate-900/90 overflow-hidden shadow-2xl">
                    <div className="relative h-[360px] sm:h-[430px] bg-slate-950 overflow-hidden">
                      <img
                        src="/telas/catalogo-digital-real.jpg"
                        alt="Tela real do catálogo digital FarmaFlow"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <figcaption className="px-4 py-2.5 bg-slate-900/95 border-t border-slate-800 flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-cyan-300">
                        Tela real do catálogo digital FarmaFlow
                      </span>
                      <a
                        href="#telas-app"
                        className="text-[11px] font-mono text-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap"
                      >
                        Ver todas as telas →
                      </a>
                    </figcaption>
                  </figure>
                </div>

                {/* Right: Catalog Highlights & Flash Offer Timer */}
                <div className="lg:col-span-5 bg-slate-900/90 rounded-2xl border border-slate-800 p-4 sm:p-5 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    {/* Realtime Flash Offer Header */}
                    <div className="p-3.5 bg-gradient-to-r from-red-950/80 via-slate-900 to-slate-900 border border-red-500/40 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-lg shadow-red-950/30">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-3 w-3 rounded-full bg-red-500 animate-ping"></span>
                        <div>
                          <span className="text-red-300 text-xs font-bold uppercase tracking-wider block">
                            Ofertas Relâmpago de Hoje
                          </span>
                          <span className="text-[11px] text-slate-400">Preços voltam ao normal ao zerar</span>
                        </div>
                      </div>
                      <div className="bg-slate-950 border border-red-500/40 text-red-400 font-mono font-extrabold text-sm px-3 py-1 rounded-xl flex items-center gap-1.5 shadow-inner">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{formatTimer(timerSeconds)}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
                        O cliente busca, vê preço e monta o carrinho sozinho
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        Catálogo digital com a marca da sua farmácia, busca instantânea por produto ou princípio ativo, ofertas relâmpago com cronômetro e sugestões de equivalentes para elevar o ticket médio.
                      </p>
                    </div>

                    <div className="space-y-2 text-xs text-slate-300">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Sem precisar baixar aplicativo nem fazer cadastro prévio</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>Cupons de desconto e ofertas relâmpago em tempo real</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                        <span>Equivalentes de mesma fórmula e cross-sell automático</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800 space-y-2.5">
                    <button
                      onClick={() => setActiveTab('whatsapp')}
                      className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Ver Finalização do Pedido no WhatsApp</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 2: RECEITAS CONTROLADAS & SNGPC */}
            {activeTab === 'receitas' && (
              <div className="p-4 sm:p-6 lg:p-8 bg-slate-950 space-y-6">
                <div className="grid lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-xs font-mono text-emerald-300">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>CONFORMIDADE LEGAL & RETENÇÃO DE RECEITAS</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
                      Módulo de Receitas para Medicamentos Tarja Preta e Controlados
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      O cliente adiciona remédios sob controle especial (SNGPC) e o FarmaFlow bloqueia o envio até que o paciente faça o upload legível da receita. No WhatsApp do balcão, o farmacêutico visualiza a foto e o CRM do médico na mesma hora.
                    </p>
                  </div>

                  <div className="lg:col-span-5 bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                      <span className="text-xs font-bold text-slate-200">Painel do Farmacêutico</span>
                      <span className="text-[10px] font-mono text-cyan-400">Tempo Real</span>
                    </div>

                    {samplePrescriptions.map((rec) => (
                      <div key={rec.id} className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-white">{rec.id} - {rec.patientName}</span>
                          {rec.status === 'approved' && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-800 flex items-center gap-1">
                              <CheckCircle2 className="w-2.5 h-2.5" /> Aprovada
                            </span>
                          )}
                          {rec.status === 'pending' && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-950 text-amber-300 border border-amber-800 flex items-center gap-1">
                              <Clock className="w-2.5 h-2.5 animate-pulse" /> Pendente
                            </span>
                          )}
                          {rec.status === 'rejected' && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-red-950 text-red-300 border border-red-800">
                              Reprovada
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                          <span>{rec.medication}</span>
                          <span className="font-mono text-emerald-400 font-semibold">R$ {rec.total.toFixed(2).replace('.', ',')}</span>
                        </div>

                        <div className="p-2 bg-slate-900 rounded border border-dashed border-cyan-500/30 flex items-center justify-between text-[11px] text-slate-300">
                          <div className="flex items-center gap-1.5 truncate">
                            <Paperclip className="w-3 h-3 text-cyan-400" />
                            <span className="truncate">{rec.recipeFile}</span>
                          </div>
                          <span className="text-[10px] text-cyan-300 font-mono">Ver PDF</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 3: PEDIDO WHATSAPP 1-CLICK (TELA REAL DE CHECKOUT) */}
            {activeTab === 'whatsapp' && (
              <div className="p-4 sm:p-6 lg:p-8 bg-slate-950">
                <div className="grid lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-5 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-teal-950/80 border border-teal-500/40 text-xs font-mono text-teal-300">
                      <MessageCircle className="w-3.5 h-3.5 text-teal-400" />
                      <span>PEDIDO PRONTO NO WHATSAPP</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
                      Finalização em 1 Clique Direto para o WhatsApp da Farmácia
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      O cliente escolhe os itens no catálogo, informa o endereço de entrega e a forma de pagamento, e conclui o pedido já formatado e calculado no WhatsApp da sua drogaria — sem retrabalho no balcão.
                    </p>
                    <div className="space-y-2 text-xs text-slate-300">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Resumo organizado com itens, quantidades e valores exatos</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                        <span>Endereço de entrega, pagamento e receita anexada quando exigida</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>Zero digitação manual de preços pela equipe</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <figure className="rounded-2xl border border-slate-800 bg-slate-900/90 overflow-hidden shadow-2xl">
                      <div className="bg-slate-950 flex items-center justify-center max-h-[430px] overflow-hidden">
                        <img
                          src="/telas/checkout-catalogo-real.jpg"
                          alt="Tela real de finalização de pedido no catálogo FarmaFlow com conclusão no WhatsApp"
                          className="w-full h-full max-h-[430px] object-contain"
                        />
                      </div>
                      <figcaption className="px-4 py-2.5 bg-slate-900/95 border-t border-slate-800 flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-teal-300">
                          Tela real de finalização do pedido no catálogo FarmaFlow
                        </span>
                        <span className="text-[11px] font-mono text-emerald-400">0 retrabalho</span>
                      </figcaption>
                    </figure>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 4: AGENTE DESKTOP */}
            {activeTab === 'agente' && (
              <div className="p-4 sm:p-6 lg:p-8 bg-slate-950">
                <div className="grid md:grid-cols-2 gap-6 items-center">
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-purple-950/80 border border-purple-500/40 text-xs font-mono text-purple-300">
                      <Laptop className="w-3.5 h-3.5 text-purple-400" />
                      <span>ALTA DISPONIBILIDADE & ESTABILIDADE</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
                      Agente Desktop no Computador do Balcão
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Uma aplicação leve que roda em segundo plano na bandeja do Windows (System Tray). Mantém os estoques, preços e promoções 100% atualizados sem consumir memória da máquina do atendente.
                    </p>
                  </div>

                  <div className="p-5 bg-slate-900 rounded-2xl border border-slate-800 font-mono text-xs space-y-3">
                    <div className="flex items-center justify-between text-purple-300 border-b border-slate-800 pb-2">
                      <span className="font-bold">FarmaFlow Desktop Agent v2.4</span>
                      <span className="text-[10px] text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">ONLINE</span>
                    </div>
                    <div className="space-y-1.5 text-slate-300 text-[11px]">
                      <div className="flex justify-between">
                        <span>Latência de Sincronização:</span>
                        <span className="text-emerald-400 font-bold">18ms</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Itens no Catálogo Ativo:</span>
                        <span className="text-white font-bold">4.820 produtos</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Status das Ofertas:</span>
                        <span className="text-cyan-400">Realtime Sincronizado</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Uso de CPU / RAM:</span>
                        <span className="text-slate-400">0.4% / 18MB</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 5: CENTRAL DE CHAT FARMAFLOW & AGENTE DE IA (TELA REAL) */}
            {activeTab === 'ia' && (
              <div className="p-4 sm:p-6 lg:p-8 bg-slate-950">
                <div className="grid lg:grid-cols-12 gap-6 items-center">
                  {/* Left explanation */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-gradient-to-r from-purple-950/80 to-pink-950/80 border border-purple-500/40 text-xs font-mono text-purple-300">
                      <Bot className="w-3.5 h-3.5 text-pink-400" />
                      <span>EXCLUSIVO NO PLANO PREMIUM</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
                      Central de Chat FarmaFlow — atendimento e venda parecida com WhatsApp, não é WhatsApp Web
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Sua equipe e o Agente de IA atendem na mesma tela: consultam preço e estoque na hora, enviam a foto real do produto na conversa e fecham o pedido sem sair do FarmaFlow.
                    </p>

                    <div className="space-y-2 text-xs text-slate-300 pt-1">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Respostas em menos de 1 segundo com Agente de IA 24/7</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                        <span>Consulta de estoque, envio de foto do produto e venda na mesma tela</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>Trava anti-colisão e transbordo inteligente para atendente humano</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Real Central de Chat Screenshot */}
                  <div className="lg:col-span-7">
                    <figure className="rounded-2xl border border-purple-900/50 bg-slate-900/90 overflow-hidden shadow-2xl">
                      <div className="bg-slate-950 flex items-center justify-center max-h-[440px] overflow-hidden">
                        <img
                          src="/telas/central-chat-real.jpg"
                          alt="Central de Chat FarmaFlow — atendimento e venda parecida com WhatsApp, não é WhatsApp Web"
                          className="w-full h-full max-h-[440px] object-contain"
                        />
                      </div>
                      <figcaption className="px-4 py-2.5 bg-slate-900/95 border-t border-slate-800 text-xs text-purple-200 font-semibold">
                        Central de Chat FarmaFlow — atendimento e venda parecida com WhatsApp, não é WhatsApp Web
                      </figcaption>
                    </figure>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Hero Footer Strip */}
        <div className="mt-14 pt-6 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <span className="text-emerald-400 font-bold uppercase tracking-wider text-center md:text-left">
            FEITO PARA A ROTINA REAL DE DROGARIAS E REDES
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-slate-300">
            <span>Catálogo digital</span>
            <span className="text-emerald-400">✦</span>
            <span>Chat Anti-Colisão</span>
            <span className="text-emerald-400">✦</span>
            <span>Indicadores &amp; CSAT</span>
            <span className="text-emerald-400">✦</span>
            <span>Gestão Matriz &amp; Filiais</span>
          </div>
        </div>

      </div>
    </section>
  );
};
