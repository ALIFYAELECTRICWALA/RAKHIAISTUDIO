import { useState } from 'react';
import { Check } from 'lucide-react';
import { CinematicImage } from '../components/CinematicImage';
import { PRODUCT_CATEGORIES, STUDIO_PRODUCTS, VAULT_BUNDLE } from '../data/studioData';
import { ProductCategory, ProductItem } from '../types';

interface ProductsViewProps {
  cartIds: string[];
  onPreviewProduct: (product: ProductItem) => void;
  onAddToCart: (product: ProductItem) => void;
}

export function ProductsView({
  cartIds,
  onPreviewProduct,
  onAddToCart,
}: ProductsViewProps) {
  const [activeFilter, setActiveFilter] = useState<ProductCategory>('all');

  const filteredProducts =
    activeFilter === 'all'
      ? STUDIO_PRODUCTS
      : STUDIO_PRODUCTS.filter((p) => p.category === activeFilter);

  const hasVaultInCart = cartIds.includes(VAULT_BUNDLE.id);

  return (
    <div className="w-full ambient-azure-glow">
      {/* Header & Filters */}
      <section className="w-full max-w-7xl mx-auto px-5 md:px-10 pt-14 md:pt-20 pb-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#0369A1] mb-3">
            Creative Products &amp; Digital Assets
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-[1.08] text-slate-900 mb-5">
            Studio-Grade Tools for Modern Filmmakers
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
            Precision-engineered color science, AI cinematography workflows, and production blueprints crafted directly from our private screening room.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter digital products"
          className="flex flex-wrap items-center gap-2.5 mt-9"
        >
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = activeFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0369A1] border-[#0369A1] text-white shadow-sm'
                    : 'bg-[#F8FAFC] border-slate-200 text-slate-600 hover:border-[#0EA5E9] hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3-Column Product Grid */}
      <section className="w-full max-w-7xl mx-auto px-5 md:px-10 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const inCart = cartIds.includes(product.id) || hasVaultInCart;
            return (
              <article
                key={product.id}
                className="group bg-white rounded-xl overflow-hidden border border-slate-200 hover:border-[#0EA5E9] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onPreviewProduct(product)}
                  className="relative aspect-video w-full overflow-hidden bg-slate-100 text-left"
                >
                  <CinematicImage
                    src={product.image}
                    alt={product.alt}
                    fallbackTitle={product.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <p className="text-xs font-semibold text-[#0369A1] mb-1.5">
                      {product.categoryLabel}
                    </p>
                    <h2 className="font-display text-2xl text-slate-900 group-hover:text-[#0369A1] transition-colors mb-2 leading-snug">
                      {product.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                    <span className="font-sans text-xl font-semibold text-[#1E3A8A] tabular-nums">
                      ${product.price}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onPreviewProduct(product)}
                        className="px-3.5 py-2 rounded-lg text-xs font-medium text-slate-800 border border-slate-200 hover:bg-sky-50 hover:border-[#0EA5E9] transition-colors whitespace-nowrap"
                      >
                        Preview
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                          inCart
                            ? 'bg-sky-50 text-[#0369A1] border border-[#0EA5E9]/50'
                            : 'bg-[#0369A1] hover:bg-[#075985] text-white shadow-sm'
                        }`}
                      >
                        {inCart && <Check className="w-3.5 h-3.5" />}
                        <span>{inCart ? 'Selected' : 'Get Access'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Featured All-Access Pass Bundle */}
      <section className="w-full max-w-7xl mx-auto px-5 md:px-10 pb-20">
        <div className="bg-[#F8FAFC] rounded-xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-sm">
          <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0369A1] mb-3">
              {VAULT_BUNDLE.categoryLabel}
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-3 leading-tight">
              {VAULT_BUNDLE.title}
            </h2>
            <p className="text-base text-slate-600 mb-6 max-w-xl leading-relaxed">
              {VAULT_BUNDLE.description}
            </p>
            <ul className="space-y-1.5 mb-8 text-sm text-slate-700">
              {VAULT_BUNDLE.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#0369A1] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-6">
              <div>
                <span className="block text-xs text-slate-500 line-through tabular-nums">
                  $601 Value
                </span>
                <span className="font-display text-3xl font-semibold text-[#1E3A8A] tabular-nums">
                  ${VAULT_BUNDLE.price}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onAddToCart(VAULT_BUNDLE)}
                className="px-6 py-3 rounded-lg bg-[#0369A1] hover:bg-[#075985] text-white text-sm font-semibold transition-colors shadow-sm whitespace-nowrap"
              >
                {hasVaultInCart ? 'View Pass in Library' : 'Unlock All-Access Pass'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[280px] overflow-hidden bg-slate-900">
            <CinematicImage
              src={VAULT_BUNDLE.image}
              alt={VAULT_BUNDLE.alt}
              fallbackTitle={VAULT_BUNDLE.title}
              className="w-full h-full lg:h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
