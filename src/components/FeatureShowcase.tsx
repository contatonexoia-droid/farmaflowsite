import React from 'react';
import {
  Flame,
  Laptop,
  Tag,
  Zap,
  ShieldCheck,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Bot,
  Bell,
  Truck,
  Repeat,
  Palette
} from 'lucide-react';
import { getWhatsAppLink } from '../data/content';

export const FeatureShowcase: React.FC = () => {
  const features = [
    {
      id: 'inteligencia-vendas',
      title: 'Painel de Inteligência de Vendas & Chat',
      category: 'Gestão & Decisão',
      icon: BarChart3,
      iconColor: 'text-emerald-400',
      bgGlow: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/40',
      desc: 'Saiba exatamente quais produtos mais vendem, o faturamento gerado no chat, a nota CSAT da equipe, os horários de pico no WhatsApp e seus clientes VIPs com curva ABC.',
      bullets: [
        'Ranking dos mais vendidos e faturamento do chat',
        'Pesquisa CSAT (1 a 5) e motivos de encerramento',
        'Visão consolidada de Matriz e Filiais com metas'
      ]
    },
    {
      id: 'agente-ia',
      title: 'Agente de IA & Central 24/7',
      category: 'Exclusivo Premium',
      icon: Bot,
      iconColor: 'text-purple-400',
      bgGlow: 'bg-purple-500/10',
      borderColor: 'border-purple-500/40',
      desc: 'Atendimento com Inteligência Artificial integrado à equipe humana no balcão. Sugere itens complementares, monta orçamentos instantâneos e transfere com trava anti-colisão.',
      bullets: [
        'Respostas instantâneas 24 horas por dia',
        'Sugestões inteligentes de venda cruzada',
        'Transbordo organizado para o balconista em 1 clique'
      ]
    },
    {
      id: 'receitas-sngpc',
      title: 'Validação de Receitas Controladas',
      category: 'Conformidade SNGPC',
      icon: ShieldCheck,
      iconColor: 'text-cyan-400',
      bgGlow: 'bg-cyan-500/10',
      borderColor: 'border-cyan-500/40',
      desc: 'Validação obrigatória de prescrições para medicamentos tarja preta, tarja vermelha sob retenção e antimicrobianos. O cliente anexa a foto ou PDF e o farmacêutico aprova em segundos.',
      bullets: [
        'Envio obrigatório da receita direto no carrinho',
        'Status visuais (Aprovada, Pendente ou Reprovada)',
        'Histórico organizado vinculado ao pedido do WhatsApp'
      ]
    },
    {
      id: 'push-gratuito',
      title: 'Notificações Push Promocionais Gratuitas',
      category: 'Fidelização',
      icon: Bell,
      iconColor: 'text-emerald-400',
      bgGlow: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/35',
      desc: 'Avise clientes que têm o aplicativo da sua farmácia instalado sobre ofertas do dia, chegada de produtos e campanhas sazonais com custo zero por envio — sem depender de disparo pago.',
      bullets: [
        'Envios ilimitados e gratuitos direto na tela do celular',
        'Aumenta a recorrência sem gastar com anúncios',
        'Leva o cliente direto para a oferta dentro do catálogo'
      ]
    },
    {
      id: 'gestor-entregas',
      title: 'Gestor de Entregas (Delivery)',
      category: 'Operação Delivery',
      icon: Truck,
      iconColor: 'text-cyan-400',
      bgGlow: 'bg-cyan-500/10',
      borderColor: 'border-cyan-500/35',
      desc: 'Controle toda a operação de delivery da drogaria do balcão até a porta do cliente. Organize rotas, despache entregas com clareza e informe o cliente a cada etapa do trajeto.',
      bullets: [
        'Fila organizada de entregas em separação e em rota',
        'Acompanhamento de entregadores e tempos de delivery',
        'Avisos automáticos de saída para entrega no WhatsApp'
      ]
    },
    {
      id: 'radar-recompra',
      title: 'Radar de Recompra Automático',
      category: 'Recorrência',
      icon: Repeat,
      iconColor: 'text-teal-400',
      bgGlow: 'bg-teal-500/10',
      borderColor: 'border-teal-500/35',
      desc: 'Não deixe seu cliente de uso contínuo esquecer de renovar o tratamento ou comprar na concorrência. O Radar de Recompra avisa o momento exato de ofertar a reposição.',
      bullets: [
        'Identifica clientes recorrentes de uso contínuo',
        'Histórico de compras visível ao lado da conversa',
        'Mensagem pronta para reativar a venda em 1 clique'
      ]
    },
    {
      id: 'gerador-artes',
      title: 'Gerador de Artes, Etiquetas & Stories',
      category: 'Marketing no Balcão',
      icon: Palette,
      iconColor: 'text-pink-400',
      bgGlow: 'bg-pink-500/10',
      borderColor: 'border-pink-500/35',
      desc: 'Crie materiais promocionais profissionais em segundos usando os produtos e preços já cadastrados no seu catálogo — sem precisar de designer ou ferramentas complicadas.',
      bullets: [
        'Stories prontos para Instagram e Status do WhatsApp',
        'Etiquetas promocionais e cartazes de gôndola',
        'Artes padronizadas com a logo e as cores da farmácia'
      ]
    },
    {
      id: 'ofertas',
      title: 'Ofertas Relâmpago & Cupons',
      category: 'Conversão',
      icon: Flame,
      iconColor: 'text-orange-400',
      bgGlow: 'bg-orange-500/10',
      borderColor: 'border-orange-500/30',
      desc: 'Cronômetros regressivos que geram urgência real, combinados com cupons personalizados (Ex: PRIMEIRACOMPRA) e filtros de tabloide para multiplicar o valor do carrinho.',
      bullets: [
        'Expiração automática ao zerar o cronômetro',
        'Cupons com regra de valor mínimo e desconto imediato',
        'Banners clicáveis que filtram o tabloide em 1 toque'
      ]
    },
    {
      id: 'agente-desktop',
      title: 'Agente Desktop & Zero Quedas',
      category: 'Estabilidade',
      icon: Laptop,
      iconColor: 'text-blue-400',
      bgGlow: 'bg-blue-500/10',
      borderColor: 'border-blue-500/30',
      desc: 'Aplicação leve que roda em segundo plano no computador da farmácia mantendo estoque, preços e promoções sempre sincronizados com o catálogo digital sem travar o balcão.',
      bullets: [
        'Consome pouquíssima memória no caixa ou balcão',
        'Monitoramento contínuo da integridade do catálogo',
        'Atualização automática de preços e disponibilidade'
      ]
    }
  ];

  return (
    <section id="recursos" className="py-24 relative overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-emerald-400 mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>ECOSSISTEMA COMPLETO PARA DROGARIAS E REDES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight mb-5">
            Tudo o Que Sua Farmácia Precisa para Vender e Gerenciar Melhor
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Do catálogo digital e entrega rápida ao marketing diário, recompra automática e gestão completa de equipe e filiais.
          </p>
        </div>

        {/* 9 Features Grid (3x3 balanced on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.id}
                className="glass-card rounded-3xl p-7 border border-slate-800/80 flex flex-col justify-between group hover:border-cyan-500/40 relative overflow-hidden"
              >
                {/* Background Corner Glow */}
                <div
                  className={`absolute top-0 right-0 w-32 h-32 ${feat.bgGlow} rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform duration-500`}
                ></div>

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-slate-900 border ${feat.borderColor} flex items-center justify-center ${feat.iconColor} shadow-md`}
                    >
                      <Icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    </div>
                    <span className="text-[10px] font-mono uppercase bg-slate-900/90 text-slate-400 px-3 py-1 rounded-full border border-slate-800">
                      {feat.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2.5 font-heading group-hover:text-cyan-300 transition-colors">
                    {feat.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {feat.desc}
                  </p>
                </div>

                <div className="border-t border-slate-800/80 pt-4 space-y-2 text-xs text-slate-400">
                  {feat.bullets.map((b, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-14 p-6 rounded-2xl glass-panel border border-cyan-500/20 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-base font-bold text-white font-heading">
              Tem uma rede com Matriz e várias filiais ou precisa de uma demonstração guiada?
            </h4>
            <p className="text-xs text-slate-400">
              Configuramos metas por loja, visão consolidada da rede, convênios e toda a operação da sua equipe.
            </p>
          </div>

          <a
            href={getWhatsAppLink(
              'Olá! Gostaria de tirar dúvidas sobre os recursos do FarmaFlow para minha farmácia ou rede.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 hover:text-white font-semibold text-xs font-mono border border-cyan-500/40 hover:border-cyan-400 flex items-center gap-2 transition-all whitespace-nowrap"
          >
            <span>Falar com Especialista</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
