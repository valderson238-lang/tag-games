import React, { useEffect, useState } from 'react';
import { Check, MessageCircle, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import {
  Product,
  ProductVariant,
  buildWhatsAppLink,
  formatBRL,
} from '../data/catalog';
import { StoreImage } from './StoreImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [activeImage, setActiveImage] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id || '');
      setActiveImage(product.image);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];
  const installment = Math.round(activeVariant.priceCard / 12);
  const directWhatsAppUrl = buildWhatsAppLink(
    `Olá TAG Games! Tenho interesse no ${product.name} (${activeVariant.label}) — valor PIX ${formatBRL(
      activeVariant.pricePix
    )}. Ainda está disponível?`
  );

  const images = [product.image, product.secondaryImage].filter(Boolean) as string[];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-white/15 bg-[#121931] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do produto"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#0B1020]/90 text-slate-200 transition-colors hover:border-[#F5B82E] hover:text-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Gallery */}
          <div className="flex flex-col justify-between bg-[#0B1020] p-5 lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/10">
              <StoreImage
                src={activeImage || product.image}
                alt={product.name}
                className={`h-full w-full object-cover ${product.imageFocus || 'object-center'}`}
              />
            </div>

            {images.length > 1 && (
              <div className="mt-3 flex items-center gap-3">
                {images.map((imgUrl, idx) => (
                  <button
                    key={imgUrl + idx}
                    type="button"
                    onClick={() => setActiveImage(imgUrl)}
                    className={`h-16 w-20 cursor-pointer overflow-hidden rounded-md border transition-colors ${
                      activeImage === imgUrl
                        ? 'border-[#F5B82E]'
                        : 'border-white/15 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <StoreImage
                      src={imgUrl}
                      alt={`${product.name} foto ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-white/10 bg-[#121931] p-3.5 text-xs text-slate-300">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B82E]" aria-hidden="true" />
              <span>{product.warranty}</span>
            </div>
          </div>

          {/* Right Column: Contiguous Purchase Module */}
          <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F5B82E]">
                {product.brand} · {product.category} · {activeVariant.stockNote}
              </p>

              <h2
                id="pdp-title"
                className="mt-2 pr-8 font-display text-2xl font-bold leading-tight text-white"
              >
                {product.name}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {product.description}
              </p>

              {/* Variant Selector */}
              <div className="mt-5">
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Escolha a edição ou capacidade
                </span>
                <div className="mt-2 flex flex-col gap-2">
                  {product.variants.map((variant) => {
                    const selected = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`flex min-h-[44px] cursor-pointer items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${
                          selected
                            ? 'border-[#F5B82E] bg-[#F5B82E]/10 text-white'
                            : 'border-white/15 bg-[#0B1020]/60 text-slate-300 hover:border-white/30'
                        }`}
                      >
                        <span className="font-medium">{variant.label}</span>
                        <span className="font-mono text-sm font-semibold text-[#F5B82E] tabular-nums">
                          {formatBRL(variant.pricePix)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Specs List */}
              <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-slate-300">
                {product.specs.map((spec) => (
                  <li key={spec} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5B82E]" aria-hidden="true" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pricing & Buy Actions */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <span className="block text-xs text-slate-400">À vista no PIX</span>
                  <span className="font-mono text-3xl font-bold text-white tabular-nums">
                    {formatBRL(activeVariant.pricePix)}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-xs text-slate-400">Cartão até 12x</span>
                  <span className="font-mono text-base font-semibold text-slate-200 tabular-nums">
                    12x de {formatBRL(installment)}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, activeVariant);
                    onClose();
                  }}
                  className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#F5B82E] px-5 py-2.5 text-sm font-bold text-[#0B1020] transition-colors hover:bg-[#FFCA4B]"
                >
                  <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Adicionar à Sacola</span>
                </button>

                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#F5B82E] hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#F5B82E]" aria-hidden="true" />
                  <span>Consultar no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
