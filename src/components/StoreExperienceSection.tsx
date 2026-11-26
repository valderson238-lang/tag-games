import React, { useState } from 'react';
import { ExternalLink, Instagram, MapPin, MessageCircle, X, Youtube, ZoomIn } from 'lucide-react';
import { STORE_GALLERY, STORE_INFO, buildWhatsAppLink } from '../data/catalog';
import { StoreImage } from './StoreImage';

export const StoreExperienceSection: React.FC = () => {
  const [lightboxItem, setLightboxItem] = useState<(typeof STORE_GALLERY)[number] | null>(null);

  return (
    <section id="loja" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F5B82E]">
              Por Dentro da TAG Games
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Estrutura Física, Estoque Real e Comunidade
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-300">
            Visite nossa loja no Centro de São Paulo para testar consoles, conferir edições especiais
            e retirar seu pedido com atendimento direto da nossa equipe.
          </p>
        </div>

        {/* Real Store Photo Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STORE_GALLERY.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-white/10 bg-[#121931] text-left transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#3B77C5]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B82E]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B1020]">
                <StoreImage
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1020]/90 via-transparent to-transparent"
                />
                <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#0B1020]/80 text-slate-200 opacity-0 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.subtitle}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Contact & Official Channels Band */}
        <div
          id="contato"
          className="mt-12 grid grid-cols-1 gap-6 rounded-xl border border-white/15 bg-[#121931] p-6 sm:p-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F5B82E]">
              Canais Oficiais
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">
              Fale direto com a equipe TAG Games
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {STORE_INFO.locationShort} · {STORE_INFO.hours}. Tire dúvidas sobre estoque do dia,
              encomendas e condições de pagamento sem intermediários.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            <a
              href={buildWhatsAppLink('Olá TAG Games! Gostaria de falar com um atendente.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[64px] items-center justify-between gap-3 rounded-lg border border-[#F5B82E]/50 bg-[#F5B82E]/10 px-4 py-3 transition-colors hover:bg-[#F5B82E]/20"
            >
              <div className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 shrink-0 text-[#F5B82E]" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-slate-300">WhatsApp Oficial</span>
                  <span className="font-mono text-sm font-bold text-white tabular-nums">
                    {STORE_INFO.phoneDisplay}
                  </span>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#F5B82E]" aria-hidden="true" />
            </a>

            <a
              href={STORE_INFO.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[64px] items-center justify-between gap-3 rounded-lg border border-white/15 bg-[#0B1020]/70 px-4 py-3 transition-colors hover:border-white/30"
            >
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-[#F5B82E]" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-slate-300">Como Chegar e Avaliações</span>
                  <span className="text-sm font-bold text-white">Ver TAG Games no Google</span>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            </a>

            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[64px] items-center justify-between gap-3 rounded-lg border border-white/15 bg-[#0B1020]/70 px-4 py-3 transition-colors hover:border-white/30"
            >
              <div className="flex items-center gap-3">
                <Instagram className="h-5 w-5 shrink-0 text-[#F5B82E]" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-slate-300">Novidades Diárias</span>
                  <span className="text-sm font-bold text-white">
                    Instagram {STORE_INFO.instagramHandle}
                  </span>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            </a>

            <a
              href={STORE_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[64px] items-center justify-between gap-3 rounded-lg border border-white/15 bg-[#0B1020]/70 px-4 py-3 transition-colors hover:border-white/30"
            >
              <div className="flex items-center gap-3">
                <Youtube className="h-5 w-5 shrink-0 text-[#F5B82E]" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-slate-300">Unboxings e Dicas</span>
                  <span className="text-sm font-bold text-white">
                    YouTube {STORE_INFO.youtubeHandle}
                  </span>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl overflow-hidden rounded-xl border border-white/20 bg-[#121931]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Fechar foto ampliada"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-[#0B1020]/90 text-white hover:text-[#F5B82E]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <StoreImage
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="max-h-[75vh] w-full object-contain bg-[#0B1020]"
            />
            <div className="border-t border-white/10 p-4">
              <h4 className="font-display text-lg font-bold text-white">{lightboxItem.title}</h4>
              <p className="text-sm text-slate-300">{lightboxItem.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
