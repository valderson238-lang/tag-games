import React, { useMemo, useState } from 'react';
import { Eye, Plus, Search, SlidersHorizontal } from 'lucide-react';
import {
  PRODUCTS,
  Product,
  ProductCategory,
  formatBRL,
} from '../data/catalog';
import { StoreImage } from './StoreImage';

interface CatalogSectionProps {
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

const CATEGORIES: ProductCategory[] = [
  'Todos',
  'PlayStation',
  'Xbox',
  'Nintendo',
  'Acessórios & VR',
];

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  onSelectProduct,
  onQuickAdd,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Todos' || item.category === selectedCategory;
      const matchesSearch =
        query === '' ||
        item.name.toLowerCase().includes(query) ||
        item.brand.toLowerCase().includes(query) ||
        item.shortSpec.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.pricePix - b.pricePix);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.pricePix - a.pricePix);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <section id="catalogo" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F5B82E]">
              Catálogo Atualizado
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Consoles, Edições Especiais e Acessórios
            </h2>
          </div>
          <p className="text-sm text-slate-300">
            Valores de referência no PIX e parcelamento em até 12x no cartão.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Interactive Category Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Filtrar por categoria"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-white/10 bg-[#121931] p-1"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                    active
                      ? 'bg-[#F5B82E] text-[#0B1020]'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar PS5 Pro, Switch 2, Xbox..."
                aria-label="Buscar produtos no catálogo"
                className="min-h-[42px] w-full rounded-lg border border-white/15 bg-[#121931] pl-9 pr-3 text-sm text-white placeholder:text-slate-400 focus:border-[#F5B82E] focus:outline-none"
              />
            </div>

            <div className="relative flex items-center">
              <SlidersHorizontal
                className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Ordenar produtos"
                className="min-h-[42px] cursor-pointer rounded-lg border border-white/15 bg-[#121931] pl-9 pr-8 text-sm font-medium text-slate-200 focus:border-[#F5B82E] focus:outline-none"
              >
                <option value="featured">Destaques da Loja</option>
                <option value="price-asc">Menor Preço (PIX)</option>
                <option value="price-desc">Maior Preço (PIX)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-xl border border-white/10 bg-[#121931] p-10 text-center">
            <p className="font-display text-lg font-bold text-white">
              Nenhum produto encontrado para "{searchQuery}"
            </p>
            <p className="mt-1 text-sm text-slate-300">
              Tente buscar outro console ou limpe os filtros para ver todo o estoque.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Todos');
              }}
              className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center rounded-lg bg-[#F5B82E] px-4 py-2 text-sm font-bold text-[#0B1020] hover:bg-[#FFCA4B]"
            >
              Limpar Filtros
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const installmentValue = Math.round(product.priceCard / 12);

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#121931] transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#3B77C5]/60"
                >
                  {/* Uniform 4:3 Image Frame with PlayStation-style hover secondary reveal */}
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#0B1020] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F5B82E]"
                  >
                    <StoreImage
                      src={product.image}
                      alt={product.name}
                      className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                        product.imageFocus || 'object-center'
                      }`}
                    />
                    {product.secondaryImage && (
                      <StoreImage
                        src={product.secondaryImage}
                        alt={`${product.name} detalhe adicional`}
                        className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#121931]/75 via-transparent to-transparent"
                    />
                  </button>

                  {/* Product Metadata & Pricing */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                        <span>
                          {product.brand} · {product.category}
                        </span>
                        <span className="text-[#F5B82E]">{product.availability}</span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-bold leading-snug text-white">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="cursor-pointer text-left hover:text-[#F5B82E]"
                        >
                          {product.name}
                        </button>
                      </h3>

                      <p className="mt-1 text-xs text-slate-300">{product.shortSpec}</p>
                    </div>

                    <div className="mt-5 border-t border-white/10 pt-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <div>
                          <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-400">
                            À vista no PIX
                          </span>
                          <span className="font-mono text-2xl font-semibold text-white tabular-nums">
                            {formatBRL(product.pricePix)}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="block text-[11px] text-slate-400">Cartão até 12x</span>
                          <span className="font-mono text-sm font-medium text-slate-200 tabular-nums">
                            12x de {formatBRL(installmentValue)}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-white/30 hover:bg-white/10"
                        >
                          <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Ver Detalhes</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onQuickAdd(product)}
                          className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#F5B82E] px-3 py-2 text-xs font-bold text-[#0B1020] transition-colors hover:bg-[#FFCA4B]"
                        >
                          <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Adicionar</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
