import React from 'react';

const telas = [
  {
    src: '/telas/catalogo-digital-real.jpg',
    alt: 'Catálogo digital FarmaFlow mostrando busca de produto, preço e pedido feito pelo cliente',
    titulo: 'Catálogo digital',
    legenda: 'o cliente busca, vê preço e pede sozinho.',
    fluxo: 'Fluxo do catálogo',
  },
  {
    src: '/telas/equivalentes-cross-sell-real.jpg',
    alt: 'Produtos equivalentes de mesma fórmula e cross-sell no catálogo digital FarmaFlow',
    titulo: 'Equivalentes e cross-sell',
    legenda: 'mesma fórmula e \u201co que outros clientes levaram\u201d.',
    fluxo: 'Fluxo do catálogo',
  },
  {
    src: '/telas/checkout-catalogo-real.jpg',
    alt: 'Finalização do pedido no catálogo FarmaFlow com entrega ou retirada, pagamento e conclusão no WhatsApp',
    titulo: 'Finalização do pedido',
    legenda: 'entrega ou retirada, pagamento e conclusão no WhatsApp.',
    fluxo: 'Fluxo do catálogo',
  },
  {
    src: '/telas/central-chat-real.jpg',
    alt: 'Central de Chat FarmaFlow com conversa de atendimento, consulta de preço e envio de foto do produto',
    titulo: 'Central de Chat',
    legenda: 'atendente consulta, envia foto do produto e fecha o pedido na mesma tela. Tela de atendimento e venda parecida com WhatsApp \u2014 n\u00e3o \u00e9 WhatsApp Web.',
    fluxo: 'Central de Chat FarmaFlow',
  },
  {
    src: '/telas/gestor-entregas-real.jpg',
    alt: 'Gestor de Entregas FarmaFlow com filiais, motoboys e mapa ao vivo',
    titulo: 'Gestor de Entregas',
    legenda: 'filiais, motoboys e mapa ao vivo.',
    fluxo: 'Opera\u00e7\u00e3o',
  },
];

export default function TelasReais() {
  return (
    <section id="telas-app" className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-emerald-400 font-semibold tracking-widest text-sm uppercase mb-3">Telas reais do sistema</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Telas reais do FarmaFlow</h2>
          <p className="text-slate-300">Capturas reais do FarmaFlow em uso: o catálogo digital, em que o cliente pede sozinho e conclui no WhatsApp, e a Central de Chat, tela de atendimento e venda parecida com WhatsApp para consultar preço e estoque, enviar a foto do produto e fechar o pedido \u2014 n\u00e3o \u00e9 WhatsApp Web.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 items-start">
          {telas.map((tela) => (
            <figure key={tela.src} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg flex flex-col">
              <div className="bg-slate-950 flex items-start justify-center overflow-hidden" style={{ aspectRatio: '3 / 4' }}>
                <img src={tela.src} alt={tela.alt} loading="lazy" className="w-full h-full object-contain" />
              </div>
              <figcaption className="p-4 flex-1">
                <p className="text-emerald-400 text-xs font-semibold uppercase tracking-wide mb-1">{tela.fluxo}</p>
                <h3 className="text-white font-semibold mb-1">{tela.titulo}</h3>
                <p className="text-slate-300 text-sm">{tela.legenda}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
