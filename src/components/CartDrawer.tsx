import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  Product,
  ProductVariant,
  buildWhatsAppLink,
  formatBRL,
} from '../data/catalog';
import { StoreImage } from './StoreImage';

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const [deliveryMethod, setDeliveryMethod] = useState<'retirada' | 'entrega'>('retirada');
  const [customerName, setCustomerName] = useState('');
  const [orderConfirmedId, setOrderConfirmedId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalPix = items.reduce(
    (sum, item) => sum + item.variant.pricePix * item.quantity,
    0
  );
  const totalCard = items.reduce(
    (sum, item) => sum + item.variant.priceCard * item.quantity,
    0
  );
  const activeTotal = paymentMethod === 'pix' ? totalPix : totalCard;

  const summaryLines = items
    .map(
      (item) =>
        `• ${item.quantity}x ${item.product.name} (${item.variant.label}) — ${formatBRL(
          (paymentMethod === 'pix' ? item.variant.pricePix : item.variant.priceCard) *
            item.quantity
        )}`
    )
    .join('\n');

  const whatsappOrderText = `Olá TAG Games! Gostaria de reservar/finalizar meu pedido pelo site:\n\n${summaryLines}\n\nPagamento: ${
    paymentMethod === 'pix' ? 'À vista no PIX' : 'Cartão em até 12x'
  }\nModalidade: ${
    deliveryMethod === 'retirada' ? 'Retirada na Loja Física (SP)' : 'Entrega / Envio'
  }${customerName.trim() ? `\nNome: ${customerName.trim()}` : ''}\nTotal estimado: ${formatBRL(
    activeTotal
  )}`;

  const handleConfirmOrderPreview = () => {
    const generatedCode = `TAG-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderConfirmedId(generatedCode);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sacola de compras"
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-white/15 bg-[#0F162B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#F5B82E]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-white">Sua Sacola</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar sacola"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-slate-300 hover:border-[#F5B82E] hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="mb-3 h-10 w-10 text-slate-500" aria-hidden="true" />
              <p className="font-display text-base font-bold text-white">
                Sua sacola está vazia
              </p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-400">
                Adicione consoles, edições especiais ou controles do catálogo para montar seu pedido.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 min-h-[40px] cursor-pointer rounded-lg bg-[#F5B82E] px-4 py-2 text-xs font-bold text-[#0B1020] hover:bg-[#FFCA4B]"
              >
                Explorar Catálogo
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {orderConfirmedId && (
                <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs text-emerald-200">
                  <div className="flex items-center gap-2 font-bold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Pré-pedido {orderConfirmedId} gerado</span>
                  </div>
                  <p className="mt-1 leading-relaxed">
                    Clique em "Finalizar no WhatsApp" abaixo para enviar a lista pronta ao nosso
                    balcão e confirmar retirada ou entrega.
                  </p>
                </div>
              )}

              {items.map((item) => {
                const unitPrice =
                  paymentMethod === 'pix' ? item.variant.pricePix : item.variant.priceCard;
                return (
                  <div
                    key={`${item.product.id}-${item.variant.id}`}
                    className="flex gap-3.5 rounded-xl border border-white/10 bg-[#121931] p-3.5"
                  >
                    <StoreImage
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-20 w-20 shrink-0 rounded-lg object-cover"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-bold leading-snug text-white">
                            {item.product.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-slate-400">{item.variant.label}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.product.id, item.variant.id)}
                          aria-label={`Remover ${item.product.name}`}
                          className="cursor-pointer p-1 text-slate-400 hover:text-rose-400"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-md border border-white/15 bg-[#0B1020]">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(item.product.id, item.variant.id, -1)
                            }
                            aria-label="Diminuir quantidade"
                            className="flex h-7 w-7 cursor-pointer items-center justify-center text-slate-300 hover:text-white"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-[24px] text-center font-mono text-xs font-semibold text-white tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(item.product.id, item.variant.id, 1)
                            }
                            aria-label="Aumentar quantidade"
                            className="flex h-7 w-7 cursor-pointer items-center justify-center text-slate-300 hover:text-white"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="font-mono text-sm font-bold text-[#F5B82E] tabular-nums">
                          {formatBRL(unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Payment & Pickup Options */}
              <div className="space-y-4 border-t border-white/10 pt-4">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Forma de Pagamento
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('pix')}
                      className={`min-h-[40px] cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        paymentMethod === 'pix'
                          ? 'border-[#F5B82E] bg-[#F5B82E]/10 text-white'
                          : 'border-white/15 bg-[#121931] text-slate-300'
                      }`}
                    >
                      PIX à vista
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`min-h-[40px] cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        paymentMethod === 'card'
                          ? 'border-[#F5B82E] bg-[#F5B82E]/10 text-white'
                          : 'border-white/15 bg-[#121931] text-slate-300'
                      }`}
                    >
                      Cartão até 12x
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Retirada ou Entrega
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('retirada')}
                      className={`min-h-[40px] cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        deliveryMethod === 'retirada'
                          ? 'border-[#F5B82E] bg-[#F5B82E]/10 text-white'
                          : 'border-white/15 bg-[#121931] text-slate-300'
                      }`}
                    >
                      Retirar na Loja
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('entrega')}
                      className={`min-h-[40px] cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        deliveryMethod === 'entrega'
                          ? 'border-[#F5B82E] bg-[#F5B82E]/10 text-white'
                          : 'border-white/15 bg-[#121931] text-slate-300'
                      }`}
                    >
                      Entrega / Envio
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cart-customer-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-400"
                  >
                    Seu Nome (Opcional)
                  </label>
                  <input
                    id="cart-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ex: Lucas Silva"
                    className="mt-1.5 min-h-[40px] w-full rounded-lg border border-white/15 bg-[#121931] px-3 text-sm text-white placeholder:text-slate-500 focus:border-[#F5B82E] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="border-t border-white/10 bg-[#0B1020] p-5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-slate-300">
                Total ({paymentMethod === 'pix' ? 'PIX' : 'Cartão 12x'})
              </span>
              <div className="text-right">
                <span className="font-mono text-2xl font-bold text-[#F5B82E] tabular-nums">
                  {formatBRL(activeTotal)}
                </span>
                {paymentMethod === 'card' && (
                  <span className="block font-mono text-xs text-slate-400 tabular-nums">
                    12x de {formatBRL(Math.round(activeTotal / 12))}
                  </span>
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <a
                href={buildWhatsAppLink(whatsappOrderText)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleConfirmOrderPreview}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#F5B82E] px-4 py-2.5 text-sm font-bold text-[#0B1020] transition-colors hover:bg-[#FFCA4B]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Finalizar no WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  onClearCart();
                  setOrderConfirmedId(null);
                }}
                className="min-h-[36px] cursor-pointer text-xs font-medium text-slate-400 hover:text-slate-200"
              >
                Limpar Sacola
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
