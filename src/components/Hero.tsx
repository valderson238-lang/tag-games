import React, { useState } from 'react';
import { ArrowRight, MessageCircle, ShieldCheck, Store, CreditCard, RefreshCw } from 'lucide-react';
import { HERO_SHOWCASE_SLIDES, STORE_INFO, buildWhatsAppLink } from '../data/catalog';
import { LowPolyBackground } from './LowPolyBackground';
import { StoreImage } from './StoreImage';

export const Hero: React.FC = () => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const currentSlide = HERO_SHOWCASE_SLIDES[activeSlideIndex];

  const whatsappHeroUrl = buildWhatsAppLink(
    'Olá TAG Games! Vim pelo site e gostaria de consultar valores e disponibilidade de consoles.'
  );

  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-white/10"
    >
      {/* Exact low-poly cobalt-blue to plum-violet faceted background from photo 1 */}
      <LowPolyBackground className="absolute inset-0 h-full w-full" intensity="vivid" />
      {/* Measured contrast scrim so white text maintains >7:1 contrast over facets */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0B1020]/35 via-[#0B1020]/30 to-[#0B1020]/85"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 lg:pb-16 lg:pt-14">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Identity + Value Proposition + Actions */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              {/* Brand Emblem Lockup directly referencing photo 1 */}
              <div className="mb-6 flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-[#F5B82E] bg-[#1E4B94] shadow-xl">
                  <StoreImage
                    src={STORE_INFO.logoImage}
                    alt="Mascote Pixel TAG Games"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F5B82E]">
                    TAG Games · Centro de São Paulo
                  </p>
                  <p className="text-sm text-slate-200">
                    Loja Física · Procedência, garantia e suporte real
                  </p>
                </div>
              </div>

              <h1
                className="font-display font-extrabold tracking-tight text-white [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
              >
                Seu próximo console com garantia de verdade e estoque real.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                PlayStation 5 Pro, PS5 Slim, Nintendo Switch 2, Xbox Series X|S e edições limitadas
                lacradas. Compre na loja física ou receba com atendimento direto pelo WhatsApp.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#catalogo"
                className="inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#F5B82E] px-6 py-3 text-sm font-bold text-[#0B1020] shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#FFCA4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B82E]"
              >
                <span>Ver Catálogo Completo</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-[#0B1020]/60 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:border-[#F5B82E] hover:bg-[#0B1020]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B82E]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#F5B82E]" aria-hidden="true" />
                <span>WhatsApp {STORE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Real Store Showcase Frame */}
          <div className="flex flex-col lg:col-span-6">
            <div className="relative flex flex-1 flex-col overflow-hidden rounded-xl border border-white/20 bg-[#0B1020] shadow-2xl">
              <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden lg:aspect-auto lg:min-h-[380px]">
                <StoreImage
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  className={`h-full w-full object-cover transition-opacity duration-200 ${currentSlide.focus}`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1020] via-[#0B1020]/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F5B82E]">
                    Destaque na Vitrine
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                    {currentSlide.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-200">{currentSlide.subtitle}</p>
                </div>
              </div>

              {/* Interactive Slide Switcher */}
              <div
                role="tablist"
                aria-label="Destaques da loja"
                className="grid grid-cols-3 border-t border-white/10 bg-[#0F162B]"
              >
                {HERO_SHOWCASE_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeSlideIndex;
                  const shortLabels = ['PS5 Pro 2TB', 'Switch 2 & Xbox', 'Loja Física'];
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSlideIndex(idx)}
                      className={`min-h-[44px] cursor-pointer truncate px-3 py-2.5 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#F5B82E] text-[#0B1020]'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {shortLabels[idx]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column Store Guarantees Row below Hero Split */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-white/10 rounded-xl border border-white/15 bg-[#0B1020]/80 backdrop-blur-md sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <div className="flex items-start gap-3.5 p-4 sm:p-5">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#F5B82E]" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-bold text-white">Procedência e Garantia</h3>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                Consoles novos e lacrados com garantia direta na loja.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-4 sm:p-5">
            <Store className="mt-0.5 h-5 w-5 shrink-0 text-[#F5B82E]" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-bold text-white">Retirada ou Envio Seguro</h3>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                Retire na loja física em São Paulo ou receba via entrega expressa.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-4 sm:p-5">
            <RefreshCw className="mt-0.5 h-5 w-5 shrink-0 text-[#F5B82E]" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-bold text-white">Seu Usado na Troca</h3>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                Avaliamos PS4, Xbox ou Switch para abater no seu upgrade.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-4 sm:p-5">
            <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-[#F5B82E]" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-bold text-white">PIX e Cartão até 12x</h3>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                Condições especiais à vista no PIX e parcelamento transparente.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
