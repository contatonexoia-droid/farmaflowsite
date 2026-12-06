import React, { useState } from 'react';
import {
  Users,
  BellRing,
  BarChart3,
  Building2,
  Lock,
  ArrowLeftRight,
  Clock,
  RotateCcw,
  Star,
  ShieldCheck,
  Eye,
  Trophy,
  SlidersHorizontal,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  MessageCircle,
  ArrowRight,
  Sparkles,
  ShoppingBag,
  Send,
  UserCheck
} from 'lucide-react';
import { getWhatsAppLink } from '../data/content';

type ShowcaseTab = 'anticolisao' | 'alertas' | 'csat' | 'redes';

export const ChatAndNetworkShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('anticolisao');
  const [recoveryPreviewOpen, setRecoveryPreviewOpen] = useState(false);
  const [recoverySent, setRecoverySent] = useState(false);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [selectedStoreFilter, setSelectedStoreFilter] = useState<'todas' | 'centro' | 'praia'>('todas');

  const tabs: {
    id: ShowcaseTab;
    badge: string;
    title: string;
    shortTitle: string;
    icon: React.ComponentType<{ className?: string }>;
    accent: string;
  }[] = [
    {
      id: 'anticolisao',
      badge: '01 · EQUIPE SINCRONIZADA',
      title: 'Central de Chat Anti-Colisão',
      shortTitle: 'Chat Anti-Colisão',
      icon: Users,
      accent: 'cyan'
    },
    {
      id: 'alertas',
      badge: '02 · SLA & RETOMADA',
      title: 'Alertas de Demora & Abandono',
      shortTitle: 'Alertas SLA & Abandono',
      icon: BellRing,
      accent: 'amber'
    },
    {
      id: 'csat',
      badge: '03 · RAIO-X & AVALIAÇÃO',
      title: 'Indicadores & Pesquisa CSAT',
      shortTitle: 'Indicadores & CSAT 1–5',
      icon: BarChart3,
      accent: 'emerald'
    },
    {
      id: 'redes',
      badge: '04 · MATRIZ & FILIAIS',
      title: 'Portal Master & Escala Inteligente',
      shortTitle: 'Redes & Escala',
      icon: Building2,
      accent: 'purple'
    }
  ];

  const storeRanking = [
    {
      id: 'centro',
      name: 'Unidade Centro (Matriz)',
      sales: 'R$ 48.920',
      goalPercent: 112,
      conversion: '44%',
      firstReply: '1m 18s',
      csat: '4.9',
      attendant: 'Carla Mendes',
      channel: 'WhatsApp + Catálogo'
    },
    {
      id: 'praia',
      name: 'Filial Praia dos Cavaleiros',
      sales: 'R$ 36.450',
      goalPercent: 96,
      conversion: '39%',
      firstReply: '1m 52s',
      csat: '4.8',
      attendant: 'Lucas Ferreira',
      channel: 'WhatsApp + IA'
    },
    {
      id: 'parque',
      name: 'Filial Parque Aeroporto',
      sales: 'R$ 27.180',
      goalPercent: 81,
      conversion: '31%',
      firstReply: '3m 40s',
      csat: '4.3',
      attendant: 'Juliana Costa',
      channel: 'WhatsApp Balcão'
    }
  ];

  const visibleStores =
    selectedStoreFilter === 'todas'
      ? storeRanking
      : storeRanking.filter((s) => s.id === selectedStoreFilter);

  const peakHours = [
    { label: '08h–10h', volume: 42, staff: '2 atend.' },
    { label: '10h–12h', volume: 78, staff: '3 atend.' },
    { label: '12h–14h', volume: 65, staff: '3 atend.' },
    { label: '14h–17h', volume: 58, staff: '2 atend.' },
    { label: '17h–20h', volume: 96, staff: '4 atend. (Pico)', isPeak: true }
  ];

  return (
    <section
      id="central-e-redes"
      className="py-24 relative overflow-hidden scroll-mt-24 border-y border-slate-900/80"
    >
      {/* Subtle Ambient Glows */}
      <div className="absolute top-1/4 -left-24 w-[480px] h-[480px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-1/4 -right-24 w-[480px] h-[480px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-cyan-500/35 text-xs font-mono text-cyan-300 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>NOVIDADES EM PRODUÇÃO · CENTRAL DE CHAT, GESTÃO &amp; REDES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight mb-5 leading-tight">
            Controle Total do WhatsApp <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              Da Loja Única à Rede de Farmácias
            </span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Chega de dois balconistas responderem o mesmo cliente, vendas perdidas por demora ou falta de visibilidade entre filiais. Veja na prática os 4 novos pilares gerenciais do FarmaFlow.
          </p>
        </div>

        {/* Interactive Tab Switcher */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const activeClasses =
              tab.accent === 'cyan'
                ? 'bg-cyan-500/15 border-cyan-500/60 text-white shadow-lg shadow-cyan-950/40'
                : tab.accent === 'amber'
                ? 'bg-amber-500/15 border-amber-500/60 text-white shadow-lg shadow-amber-950/40'
                : tab.accent === 'emerald'
                ? 'bg-emerald-500/15 border-emerald-500/60 text-white shadow-lg shadow-emerald-950/40'
                : 'bg-purple-500/15 border-purple-500/60 text-white shadow-lg shadow-purple-950/40';

            const iconColor =
              tab.accent === 'cyan'
                ? 'text-cyan-400'
                : tab.accent === 'amber'
                ? 'text-amber-400'
                : tab.accent === 'emerald'
                ? 'text-emerald-400'
                : 'text-purple-400';

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`p-4 rounded-2xl border text-left transition-all duration-200 flex flex-col gap-1.5 ${
                  isActive
                    ? activeClasses
                    : 'bg-slate-950/70 border-slate-800/90 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider opacity-80 truncate">
                    {tab.badge}
                  </span>
                  <Icon className={`w-4 h-4 shrink-0 ${iconColor}`} />
                </div>
                <span className="text-xs sm:text-sm font-bold font-heading leading-snug">
                  {tab.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Feature Stage */}
        <div className="rounded-3xl bg-slate-950/90 border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-2xl">
          {/* PANEL 1: CENTRAL DE CHAT ANTI-COLISÃO */}
          {activeTab === 'anticolisao' && (
            <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-950/80 border border-cyan-500/40 text-xs font-mono text-cyan-300">
                  <Lock className="w-3.5 h-3.5" />
                  <span>EQUIPE SINCRONIZADA EM TEMPO REAL</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading leading-tight">
                  Central de Chat Anti-Colisão no Balcão
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed">
                  Sua equipe inteira atende no mesmo número de WhatsApp sem bagunça e sem passar constrangimento com mensagens duplicadas para o cliente.
                </p>

                <div className="space-y-3.5 text-xs sm:text-sm text-slate-300">
                  <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800/90 flex items-start gap-3">
                    <UserCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block mb-0.5">Trava Visual de Atendimento</strong>
                      Mostra claramente o nome real de quem está atendendo cada cliente (na lista, no cabeçalho e no rodapé), evitando que dois balconistas respondam a mesma pessoa ao mesmo tempo.
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800/90 flex items-start gap-3">
                    <ArrowLeftRight className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block mb-0.5">Fluxo Completo + Histórico de Pedidos</strong>
                      Assuma, puxe com aviso ou transfira conversas entre atendentes em 1 clique, com histórico ultrarrápido e pedidos anteriores do cliente visíveis ao lado da conversa para facilitar a recompra.
                    </div>
                  </div>
                </div>
              </div>

              {/* Visual Interactive Mockup: Anti-Collision Desk */}
              <div className="lg:col-span-7 bg-slate-900/90 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
                {/* Top bar */}
                <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                    <span className="font-bold text-white">Central de Chat · Equipe Balcão</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-cyan-300 bg-cyan-950/70 border border-cyan-500/40 px-2.5 py-1 rounded-lg">
                    <Lock className="w-3 h-3" />
                    <span>Atendido por: Carla Mendes</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-slate-800">
                  {/* Queue Column */}
                  <div className="sm:col-span-4 p-3 space-y-2 bg-slate-950/60">
                    <span className="text-[10px] font-mono uppercase text-slate-400 px-1">Fila Ativa</span>

                    <div className="p-2.5 rounded-xl bg-cyan-950/40 border border-cyan-500/40 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-white truncate">Dona Tereza Lima</span>
                        <span className="text-[10px] text-slate-400 font-mono">14:12</span>
                      </div>
                      <p className="text-[11px] text-slate-300 truncate">Quero repetir o Losartana...</p>
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-cyan-300">
                        <Lock className="w-2.5 h-2.5" /> Carla Mendes
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-200 truncate">Roberto Almeida</span>
                        <span className="text-[10px] text-slate-400 font-mono">14:09</span>
                      </div>
                      <p className="text-[11px] text-slate-400 truncate">Tem fralda G em promoção?</p>
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400">
                        <Lock className="w-2.5 h-2.5" /> Lucas Ferreira
                      </span>
                    </div>
                  </div>

                  {/* Active Chat + Lock Footer */}
                  <div className="sm:col-span-5 p-3.5 flex flex-col justify-between space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <div>
                        <span className="text-xs font-bold text-white block">Dona Tereza Lima</span>
                        <span className="text-[10px] font-mono text-cyan-400">Em atendimento por Carla Mendes</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-300 bg-slate-800 px-2 py-1 rounded-lg border border-slate-700">
                        Transferir / Puxar
                      </span>
                    </div>

                    <div className="space-y-2 text-[11px]">
                      <div className="p-2.5 rounded-xl rounded-tl-sm bg-slate-800/90 text-slate-200 max-w-[92%]">
                        Oi Carla! Quero pedir novamente o remédio de pressão do mês passado e a vitamina D.
                      </div>
                      <div className="p-2.5 rounded-xl rounded-tr-sm bg-emerald-950/80 border border-emerald-700/50 text-emerald-100 ml-auto max-w-[92%]">
                        Oi Dona Tereza! Já vi seu pedido anterior aqui do lado. Posso mandar o mesmo combo para entrega?
                      </div>
                    </div>

                    {/* Visual Lock Footer */}
                    <div className="p-2 rounded-xl bg-amber-950/40 border border-amber-500/40 flex items-center justify-between gap-2 text-[10px] font-mono text-amber-200">
                      <span className="flex items-center gap-1.5">
                        <Lock className="w-3 h-3 text-amber-400 shrink-0" />
                        <span>Trava ativa: Carla Mendes está digitando</span>
                      </span>
                    </div>
                  </div>

                  {/* Side Order History for Recompra */}
                  <div className="sm:col-span-3 p-3 bg-slate-950/60 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-emerald-400 font-bold">
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Pedidos Anteriores</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1 text-[11px]">
                      <div className="flex justify-between font-mono text-[10px] text-slate-400">
                        <span>#7910</span>
                        <span>Há 28 dias</span>
                      </div>
                      <div className="text-slate-200 font-semibold">Losartana 50mg (2x)</div>
                      <div className="text-slate-400">Vitamina D 2000UI</div>
                      <div className="text-emerald-400 font-mono font-bold pt-1">R$ 68,40 · Delivery</div>
                    </div>

                    <div className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-[10px] text-emerald-300 font-mono text-center font-semibold">
                      Recompra facilitada em segundos
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PANEL 2: ALERTAS EM TEMPO REAL (SLA & ABANDONO) */}
          {activeTab === 'alertas' && (
            <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-950/80 border border-amber-500/40 text-xs font-mono text-amber-300">
                  <BellRing className="w-3.5 h-3.5" />
                  <span>ZERO VENDA PERDIDA POR DEMORA OU ABANDONO</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading leading-tight">
                  Alertas de SLA e Recuperação de Clientes em 1 Clique
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed">
                  Quando o cliente demora para ser respondido ou esfria no meio do orçamento, o FarmaFlow sinaliza na hora e já deixa o resgate pronto para sua equipe agir.
                </p>

                <div className="space-y-3.5 text-xs sm:text-sm text-slate-300">
                  <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800/90 flex items-start gap-3">
                    <Clock className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block mb-0.5">Alerta de 1ª Resposta Lenta (SLA)</strong>
                      Avisa visualmente quando um cliente passa do tempo limite definido pela loja sem resposta humana, destacando as conversas urgentes no topo da fila.
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800/90 flex items-start gap-3">
                    <RotateCcw className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block mb-0.5">Recuperação de Clientes Abandonados</strong>
                      Identifica automaticamente atendimentos em aberto sem retorno do cliente após o prazo configurado e oferece o botão <strong className="text-amber-300">“Retomar conversa”</strong> com mensagem personalizada pronta para o balconista revisar e enviar em 1 clique.
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Mockup: SLA + Abandoned Recovery */}
              <div className="lg:col-span-7 space-y-4">
                {/* Urgent SLA Card */}
                <div className="p-4 sm:p-5 rounded-2xl bg-rose-950/25 border border-rose-500/45 shadow-lg space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-rose-300">
                      <AlertTriangle className="w-4 h-4 text-rose-400 animate-pulse" />
                      <span>ALERTA DE 1ª RESPOSTA LENTA · TOPO DA FILA</span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-rose-500/20 text-rose-200 border border-rose-500/50">
                      Sem resposta humana há 4m 22s (Limite: 3m)
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-sm font-bold text-white block">Marcelo Tavares</span>
                      <span className="text-xs text-slate-300">“Boa tarde, vocês entregam Amoxicilina 500mg hoje no bairro Centro?”</span>
                    </div>
                    <span className="px-3.5 py-2 rounded-xl bg-rose-500/20 text-rose-200 border border-rose-500/40 font-mono text-xs font-bold whitespace-nowrap text-center">
                      Prioridade Máxima
                    </span>
                  </div>
                </div>

                {/* Abandoned Customer Recovery Card (Interactive) */}
                <div className="p-4 sm:p-5 rounded-2xl bg-amber-950/20 border border-amber-500/40 shadow-lg space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-300">
                      <RotateCcw className="w-4 h-4 text-amber-400" />
                      <span>CLIENTE SEM RETORNO · RECUPERAÇÃO AUTOMÁTICA</span>
                    </div>
                    <span className="text-[11px] font-mono text-amber-200/90">
                      Em aberto há 35 min após orçamento
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-sm font-bold text-white block">Patrícia Nogueira</span>
                      <span className="text-xs text-slate-400">
                        Orçamento enviado: Protetor Solar FPS 70 + Vitamina C (R$ 94,80)
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setRecoveryPreviewOpen(true);
                        setRecoverySent(false);
                      }}
                      className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20 transition-all whitespace-nowrap cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Retomar conversa</span>
                    </button>
                  </div>

                  {recoveryPreviewOpen && (
                    <div className="p-3.5 rounded-xl bg-slate-900 border border-emerald-500/40 space-y-2.5">
                      <div className="flex items-center justify-between text-[11px] font-mono text-emerald-300">
                        <span>Mensagem pronta para revisar e enviar em 1 clique:</span>
                        {recoverySent && (
                          <span className="text-emerald-400 font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Enviada!
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-200 bg-slate-950 p-3 rounded-lg border border-slate-800 leading-relaxed">
                        “Olá Patrícia! 😊 Separei aqui o seu Protetor Solar FPS 70 e a Vitamina C com o desconto de hoje. Quer que eu já confirme a entrega no seu endereço?”
                      </p>
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => setRecoverySent(true)}
                          className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>{recoverySent ? 'Conversa Retomada' : 'Enviar Mensagem no WhatsApp'}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* PANEL 3: INDICADORES DA CENTRAL + PESQUISA CSAT 1 A 5 */}
          {activeTab === 'csat' && (
            <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-xs font-mono text-emerald-300">
                  <Star className="w-3.5 h-3.5" />
                  <span>INDICADORES GERENCIAIS &amp; PESQUISA CSAT (1 A 5)</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading leading-tight">
                  Raio-X Real do Atendimento e Satisfação Sem Spam
                </h3>

                <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                  <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800/90">
                    <strong className="text-white block mb-1">Números Reais de Conversão e 1ª Resposta</strong>
                    Acompanhe volume de conversas, taxa de conversão, faturamento gerado no chat, tempo real de 1ª resposta humana (sem misturar mensagens da IA) e <strong className="text-emerald-300">motivos de encerramento em 1 clique</strong> (venda fechada automática quando há pedido, falta de estoque, preço/frete, abandono ou dúvida).
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800/90">
                    <strong className="text-white block mb-1">Pesquisa CSAT Automática com Proteção Anti-Spam</strong>
                    Dispara avaliação de 1 a 5 com o nome do atendente ao finalizar, respeita a janela anti-spam configurável (não incomoda clientes frequentes) e captura a nota de forma silenciosa sem reabrir a conversa nem acionar a IA.
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800/90">
                    <strong className="text-white block mb-1">Auditoria de Nota Baixa em 1 Clique</strong>
                    Notas 1 ou 2 geram alerta imediato para o gestor com o botão <strong className="text-cyan-300">“Abrir conversa”</strong>, levando direto ao histórico exato daquele atendimento.
                  </div>
                </div>
              </div>

              {/* Interactive Mockup: KPIs + CSAT + Audit */}
              <div className="lg:col-span-7 bg-slate-900/90 rounded-2xl border border-slate-800 p-4 sm:p-5 space-y-4 shadow-xl">
                {/* KPI Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-[10px] font-mono text-slate-400 block">Faturamento Chat</span>
                    <span className="text-base sm:text-lg font-extrabold font-mono text-emerald-400">R$ 48.920</span>
                    <span className="text-[10px] text-emerald-300/80 block">Conversão 42%</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-[10px] font-mono text-slate-400 block">1ª Resposta Humana</span>
                    <span className="text-base sm:text-lg font-extrabold font-mono text-cyan-400">1m 24s</span>
                    <span className="text-[10px] text-slate-400 block">Sem misturar IA</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-[10px] font-mono text-slate-400 block">Nota CSAT Média</span>
                    <span className="text-base sm:text-lg font-extrabold font-mono text-amber-400">4.8 / 5</span>
                    <span className="text-[10px] text-amber-300/80 block">318 avaliações</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-[10px] font-mono text-slate-400 block">Proteção Anti-Spam</span>
                    <span className="text-base sm:text-lg font-extrabold font-mono text-teal-400">15 dias</span>
                    <span className="text-[10px] text-slate-400 block">Captura silenciosa</span>
                  </div>
                </div>

                {/* Closure Reasons 1-Click */}
                <div className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">Motivos de Encerramento (1 Clique)</span>
                    <span className="text-[10px] font-mono text-emerald-400">Venda fechada = automática</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[11px] font-mono">
                    <div className="p-2 rounded-lg bg-emerald-950/50 border border-emerald-500/30 text-center">
                      <span className="text-emerald-300 font-bold block">58%</span>
                      <span className="text-slate-300 text-[10px]">Venda Fechada</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-center">
                      <span className="text-cyan-300 font-bold block">18%</span>
                      <span className="text-slate-400 text-[10px]">Dúvida</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-center">
                      <span className="text-amber-300 font-bold block">11%</span>
                      <span className="text-slate-400 text-[10px]">Falta Estoque</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-center">
                      <span className="text-rose-300 font-bold block">8%</span>
                      <span className="text-slate-400 text-[10px]">Preço / Frete</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-center col-span-2 sm:col-span-1">
                      <span className="text-slate-300 font-bold block">5%</span>
                      <span className="text-slate-400 text-[10px]">Abandono</span>
                    </div>
                  </div>
                </div>

                {/* Low CSAT Alert + 1-Click Audit */}
                <div className="p-3.5 rounded-xl bg-rose-950/25 border border-rose-500/40 space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2 text-xs font-bold text-rose-300">
                        <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                        <span>Alerta para o Gestor · Nota 2/5 recebida (CSAT)</span>
                      </div>
                      <p className="text-[11px] text-slate-300">
                        Cliente: <strong className="text-white">Eduardo Ramos</strong> · Atendente: Rafael Souza · Nota capturada sem reabrir o chat nem acionar a IA
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setAuditModalOpen(!auditModalOpen)}
                      className="px-3.5 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 border border-cyan-500/40 font-mono text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{auditModalOpen ? 'Fechar auditoria' : 'Abrir conversa'}</span>
                    </button>
                  </div>

                  {auditModalOpen && (
                    <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-[11px] space-y-1.5">
                      <div className="flex items-center justify-between text-cyan-300 font-mono text-[10px]">
                        <span>Auditoria Direta · Atendimento #4109</span>
                        <span>Motivo: Preço / Frete</span>
                      </div>
                      <p className="text-slate-300">
                        <strong className="text-white">Cliente:</strong> “Achei a entrega um pouco demorada no horário de pico, mas o produto veio certinho.”
                      </p>
                      <p className="text-emerald-400 font-mono text-[10px]">
                        ✓ O gestor visualiza o histórico completo na hora para corrigir o processo e fidelizar o cliente.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* PANEL 4: PORTAL MASTER PARA REDES (MATRIZ & FILIAIS) + ESCALA INTELIGENTE */}
          {activeTab === 'redes' && (
            <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-purple-950/80 border border-purple-500/40 text-xs font-mono text-purple-300">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>PORTAL MASTER · MATRIZ &amp; FILIAIS</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading leading-tight">
                  Gestão Multi-Loja com Metas e Escala Inteligente
                </h3>

                <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                  <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800/90 flex items-start gap-3">
                    <Trophy className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block mb-0.5">Visão Consolidada &amp; Ranking com Metas Mensais</strong>
                      A Matriz acompanha todas as filiais em uma única tela, com comparativo lado a lado e ranking por meta de vendas no chat, conversão, 1ª resposta e nota CSAT.
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800/90 flex items-start gap-3">
                    <SlidersHorizontal className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block mb-0.5">Filtros Cruzados (Unidade + Atendente + Canal)</strong>
                      Descubra em segundos se o gargalo está na loja, no balconista ou no canal de atendimento.
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800/90 flex items-start gap-3">
                    <TrendingUp className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block mb-0.5">Escala Inteligente por Horário de Pico</strong>
                      Identifica os horários de maior movimento no WhatsApp, sugere automaticamente a escala mínima de atendentes por faixa horária e emite alerta quando o volume do dia está acima do normal.
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Mockup: Multi-Store Master Portal */}
              <div className="lg:col-span-7 bg-slate-900/90 rounded-2xl border border-slate-800 p-4 sm:p-5 space-y-4 shadow-xl">
                {/* Cross Filter Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-white">
                    <Building2 className="w-4 h-4 text-purple-400" />
                    <span>Ranking de Lojas · Metas do Mês</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] font-mono">
                    <button
                      type="button"
                      onClick={() => setSelectedStoreFilter('todas')}
                      className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                        selectedStoreFilter === 'todas'
                          ? 'bg-purple-500/25 border-purple-400/60 text-purple-200 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      Toda a Rede (3)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedStoreFilter('centro')}
                      className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                        selectedStoreFilter === 'centro'
                          ? 'bg-purple-500/25 border-purple-400/60 text-purple-200 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      Matriz
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedStoreFilter('praia')}
                      className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                        selectedStoreFilter === 'praia'
                          ? 'bg-purple-500/25 border-purple-400/60 text-purple-200 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      Filial Praia
                    </button>
                  </div>
                </div>

                {/* Store Ranking Rows */}
                <div className="space-y-2.5">
                  {visibleStores.map((store, idx) => (
                    <div
                      key={store.id}
                      className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-md bg-purple-950 border border-purple-700/60 text-purple-300 font-mono font-bold text-[10px] flex items-center justify-center">
                            #{idx + 1}
                          </span>
                          <span className="font-bold text-white">{store.name}</span>
                        </div>
                        <div className="flex items-center gap-3 text-[11px] font-mono">
                          <span className="text-emerald-400 font-bold">{store.sales}</span>
                          <span className="text-cyan-300">Conv: {store.conversion}</span>
                          <span className="text-slate-300">1ª Resp: {store.firstReply}</span>
                          <span className="text-amber-400 font-bold">★ {store.csat}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 rounded-full bg-slate-900 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              store.goalPercent >= 100
                                ? 'bg-gradient-to-r from-emerald-400 to-cyan-400'
                                : store.goalPercent >= 90
                                ? 'bg-gradient-to-r from-cyan-400 to-purple-400'
                                : 'bg-gradient-to-r from-amber-400 to-rose-400'
                            }`}
                            style={{ width: `${Math.min(store.goalPercent, 100)}%` }}
                          ></div>
                        </div>
                        <span className="text-[10px] font-mono text-slate-300 whitespace-nowrap">
                          {store.goalPercent}% da meta
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-slate-400">
                        <span>Destaque: {store.attendant}</span>
                        <span aria-hidden="true">·</span>
                        <span>Canal: {store.channel}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Peak Hour Smart Staffing */}
                <div className="p-3.5 rounded-xl bg-purple-950/20 border border-purple-500/35 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5 text-purple-400" />
                      <span>Escala Inteligente por Horário de Pico</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                      Alerta: Volume hoje +28% acima do normal
                    </span>
                  </div>

                  <div className="grid grid-cols-5 gap-2 items-end pt-1">
                    {peakHours.map((slot) => (
                      <div key={slot.label} className="text-center space-y-1.5">
                        <div className="h-16 flex items-end justify-center">
                          <div
                            className={`w-full max-w-[36px] rounded-t-lg transition-all ${
                              slot.isPeak
                                ? 'bg-gradient-to-t from-purple-500 to-pink-400 shadow-md shadow-purple-500/30'
                                : 'bg-slate-800 border border-slate-700'
                            }`}
                            style={{ height: `${slot.volume}%` }}
                          ></div>
                        </div>
                        <span className="text-[10px] font-mono text-slate-300 block">{slot.label}</span>
                        <span
                          className={`text-[9px] font-mono block leading-tight ${
                            slot.isPeak ? 'text-purple-300 font-bold' : 'text-slate-500'
                          }`}
                        >
                          {slot.staff}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom 4-Pillar Quick Summary & CTA */}
        <div className="mt-10 p-6 sm:p-7 rounded-2xl glass-panel border border-emerald-500/25 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-mono text-emerald-400 font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>PRONTO PARA LOJA INDIVIDUAL OU REDE COM DEZENAS DE FILIAIS</span>
            </div>
            <h4 className="text-lg font-bold text-white font-heading">
              Quer ver a Central Anti-Colisão, o CSAT e o Portal Master funcionando ao vivo?
            </h4>
            <p className="text-xs sm:text-sm text-slate-400">
              Agende uma demonstração rápida no WhatsApp e veja como implantar na sua drogaria ou rede ainda esta semana.
            </p>
          </div>

          <a
            href={getWhatsAppLink(
              'Olá! Quero ver na prática a Central de Chat Anti-Colisão, os Indicadores com CSAT e o Portal Master para Redes do FarmaFlow.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 hover:scale-[1.02] transition-all whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 fill-slate-950" />
            <span>Agendar Demonstração ao Vivo</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
