import React from 'react';
import { STORE_INFO, buildWhatsAppLink } from '../data/catalog';
import { LowPolyBackground } from './LowPolyBackground';
import { StoreImage } from './StoreImage';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      <LowPolyBackground className="absolute inset-0 h-full w-full" intensity="subtle" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#0B1020]/90"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <StoreImage
                src={STORE_INFO.logoImage}
                alt="Logo TAG Games"
                className="h-11 w-11 rounded-lg border border-[#F5B82E]/70 object-cover"
              />
              <div>
                <p className="font-display text-lg font-extrabold text-white">TAG Games</p>
                <p className="text-xs text-slate-400">{STORE_INFO.locationShort}</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Consoles PlayStation, Xbox e Nintendo com procedência, garantia e atendimento humano
              de verdade para você jogar tranquilo.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5B82E]">
              Navegação
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <a href="#catalogo" className="hover:text-white">
                  Catálogo de Produtos
                </a>
              </li>
              <li>
                <a href="#upgrade" className="hover:text-white">
                  Simulador de Troca
                </a>
              </li>
              <li>
                <a href="#loja" className="hover:text-white">
                  Estrutura da Loja
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-white">
                  Canais de Atendimento
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5B82E]">
              Redes e Localização
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <a
                  href={buildWhatsAppLink('Olá TAG Games!')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp: {STORE_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Instagram: {STORE_INFO.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={STORE_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  YouTube: {STORE_INFO.youtubeHandle}
                </a>
              </li>
              <li>
                <a
                  href={STORE_INFO.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Perfil no Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {year} TAG Games. Todos os direitos reservados.</p>
          <p>{STORE_INFO.hours}</p>
        </div>
      </div>
    </footer>
  );
};
