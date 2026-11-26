import React, { useState } from 'react';
import { ArrowRightLeft, MessageCircle } from 'lucide-react';
import {
  TRADE_IN_TARGET_OPTIONS,
  TRADE_IN_USED_OPTIONS,
  buildWhatsAppLink,
  formatBRL,
} from '../data/catalog';
import { LowPolyBackground } from './LowPolyBackground';
import { StoreImage } from './StoreImage';

export const TradeInSection: React.FC = () => {
  const [usedId, setUsedId] = useState(TRADE_IN_USED_OPTIONS[1].id);
  const [targetId, setTargetId] = useState(TRADE_IN_TARGET_OPTIONS[0].id);

  const usedConsole =
    TRADE_IN_USED_OPTIONS.find((u) => u.id === usedId) || TRADE_IN_USED_OPTIONS[0];
  const targetConsole =
    TRADE_IN_TARGET_OPTIONS.find((t) => t.id === targetId) || TRADE_IN_TARGET_OPTIONS[0];

  const finalBalance = Math.max(0, targetConsole.pricePix - usedConsole.estimate);
  const installment12x = Math.round((finalBalance * 1.1) / 12);

  const quoteMessage =
    usedConsole.estimate > 0
      ? `Olá TAG Games! Quero simular um upgrade: meu console atual é um ${usedConsole.label} e quero trocar por um ${targetConsole.name}. Vi no site a estimativa de diferença de ${formatBRL(
          finalBalance
        )} no PIX.`
      : `Olá TAG Games! Quero comprar um ${targetConsole.name} (${formatBRL(
          targetConsole.pricePix
        )} no PIX).`;

  return (
    <section id="upgrade" className="relative overflow-hidden border-y border-white/10 py-16 sm:py-20">
      <LowPolyBackground className="absolute inset-0 h-full w-full" intensity="subtle" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0B1020]/95 via-[#0B1020]/85 to-[#0B1020]/95"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Column: Real Store Visual + Upgrade Pitch */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F5B82E]">
                Troca e Upgrade TAG Games
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-3xl">
                Preparado para GTA 6 e os lançamentos? Seu console usado vale crédito na hora.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Traga seu PS4, Xbox ou Switch para avaliação presencial na nossa loja física. Testamos na
                hora e você já sai com seu PS5 Slim, PS5 Pro, Switch 2 ou Xbox Series X lacrado.
              </p>
            </div>

            <div className="mt-6 overflow-hidden rounded-xl border border-white/15 bg-[#0B1020]">
              <div className="relative aspect-[4/3] w-full">
                <StoreImage
                  src="/assets/aistudio/__GTA_6_T__CHEGANDO..._E_VOC__J__T__PREPARADO_____Se_voc__ainda_n_o_garantiu_seu_console_para_jogar_GTA_6__essa_pode_ser_a_hora_de_fazer_aqu_JPG__0ed689e6.jpg"
                  alt="Upgrade para PlayStation 5 Pro na TAG Games"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1020] via-transparent to-transparent"
                />
                <p className="absolute bottom-3 left-4 right-4 text-xs font-medium text-slate-200">
                  PS5 Pro 2TB, Edição 30º Aniversário e Ghost of Yōtei disponíveis para upgrade imediato.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Trade-in Calculator */}
          <div className="flex flex-col justify-between rounded-xl border border-white/15 bg-[#121931]/95 p-6 shadow-2xl sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center gap-2.5">
                <ArrowRightLeft className="h-5 w-5 text-[#F5B82E]" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-white">
                  Simulador Rápido de Troca
                </h3>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="tradein-used"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    1. Seu aparelho atual (em bom estado e completo)
                  </label>
                  <select
                    id="tradein-used"
                    value={usedId}
                    onChange={(e) => setUsedId(e.target.value)}
                    className="mt-2 min-h-[46px] w-full cursor-pointer rounded-lg border border-white/15 bg-[#0B1020] px-3.5 text-sm font-medium text-white focus:border-[#F5B82E] focus:outline-none"
                  >
                    {TRADE_IN_USED_OPTIONS.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                        {option.estimate > 0 ? ` — crédito est. ${formatBRL(option.estimate)}` : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="tradein-target"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    2. Console desejado na TAG Games
                  </label>
                  <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {TRADE_IN_TARGET_OPTIONS.map((option) => {
                      const active = option.id === targetId;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setTargetId(option.id)}
                          className={`flex min-h-[48px] cursor-pointer flex-col justify-center rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                            active
                              ? 'border-[#F5B82E] bg-[#F5B82E]/10 text-white'
                              : 'border-white/15 bg-[#0B1020]/70 text-slate-300 hover:border-white/30'
                          }`}
                        >
                          <span className="text-sm font-semibold">{option.name}</span>
                          <span className="font-mono text-xs text-[#F5B82E] tabular-nums">
                            {formatBRL(option.pricePix)} no PIX
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Result Summary */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <span className="block text-xs text-slate-400">Valor do novo</span>
                  <span className="font-mono text-lg font-semibold text-white tabular-nums">
                    {formatBRL(targetConsole.pricePix)}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-slate-400">Abatimento estimado</span>
                  <span className="font-mono text-lg font-semibold text-emerald-400 tabular-nums">
                    - {formatBRL(usedConsole.estimate)}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-slate-400">Diferença estimada (PIX)</span>
                  <span className="font-mono text-2xl font-bold text-[#F5B82E] tabular-nums">
                    {formatBRL(finalBalance)}
                  </span>
                  <span className="block font-mono text-xs text-slate-300 tabular-nums">
                    ou 12x de {formatBRL(installment12x)}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-400">
                  *Avaliação final confirmada presencialmente após teste rápido no balcão.
                </p>
                <a
                  href={buildWhatsAppLink(quoteMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#F5B82E] px-5 py-2.5 text-sm font-bold text-[#0B1020] transition-colors hover:bg-[#FFCA4B]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Enviar Simulação no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
