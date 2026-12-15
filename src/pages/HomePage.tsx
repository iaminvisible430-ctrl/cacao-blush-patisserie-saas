import React from 'react';
import { ArrowRight, Sparkles, Tag, ShieldCheck, Star } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { PRODUCT_IMAGES } from '../data/images';
import { FlavourCategory, PageRoute, Product } from '../types';

interface HomePageProps {
  onNavigate: (page: PageRoute, category?: FlavourCategory) => void;
  onAddToCart: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onAddToCart,
}) => {
  const featured = PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);

  const flavourBento: {
    category: Exclude<FlavourCategory, 'All'>;
    title: string;
    caption: string;
    image: string;
    accent: string;
  }[] = [
    {
      category: 'Chocolate',
      title: 'Single-Origin Chocolate',
      caption: '72% Madagascar cacao, dark ganache & hazelnut pralines',
      image: PRODUCT_IMAGES.milkChocolateBars,
      accent: 'bg-[#2B1B17] text-[#FAF6F2]',
    },
    {
      category: 'Milk Bar',
      title: 'Hokkaido Milk Bar',
      caption: 'Caramelized Basque cheesecake, panna cotta & 38% Alpine milk',
      image: PRODUCT_IMAGES.milkBarCheesecake,
      accent: 'bg-[#F3E8DF] text-[#2B1B17]',
    },
    {
      category: 'Strawberry',
      title: 'Strawberry Atelier',
      caption: 'Gariguette berry chiffon, compote & whipped mascarpone',
      image: PRODUCT_IMAGES.heroCake,
      accent: 'bg-[#C83E5B] text-white',
    },
    {
      category: 'Pink',
      title: 'Pink & Ruby Collection',
      caption: 'Ruby cacao glaze, rose-raspberry macarons & pistachio tarts',
      image: PRODUCT_IMAGES.pinkStrawberryMousse,
      accent: 'bg-[#D95B7A] text-white',
    },
    {
      category: 'Desserts',
      title: 'Grand Dessert Coffrets',
      caption: '16-piece tasting boxes, mille-feuille & jewel berry tartlets',
      image: PRODUCT_IMAGES.dessertTastingBox,
      accent: 'bg-[#7A8B68] text-white',
    },
  ];

  return (
    <div className="space-y-20 pb-10">
      {/* Editorial Hero */}
      <section className="relative overflow-hidden pt-10 sm:pt-16">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#D95B7A]/15 blur-3xl pointer-events-none" />
        <div className="absolute top-32 -left-24 w-80 h-80 rounded-full bg-[#C69C6D]/15 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3E8DF] border border-[#2B1B17]/10 text-xs font-medium text-[#2B1B17]">
              <Tag className="w-3.5 h-3.5 text-[#D95B7A]" />
              <span>
                Use code <strong className="font-mono text-[#D95B7A]">VELVET15</strong> for 15% off ·{' '}
                <strong className="font-mono text-[#D95B7A]">PINK20</strong> for Pink &amp; Berry
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.03em] leading-[1.03] text-[#2B1B17]">
              Artisanal Cacao,{' '}
              <span className="italic text-[#D95B7A]">Milk Bar</span> &amp;
              Berry Patisserie.
            </h1>

            <p className="text-base sm:text-lg text-[#5C443E] max-w-xl leading-relaxed">
              Explore small-batch single-origin chocolates, caramelized milk bar
              cheesecakes, strawberry chiffon, and ruby pink tarts—backed by an
              instant SaaS discount engine, live transaction simulator, and
              digital receipt studio.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('shop', 'All')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#2B1B17] hover:bg-[#D95B7A] text-[#FAF6F2] text-sm font-semibold transition-all shadow-md"
              >
                <span>Shop All Flavours</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('checkout')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/80 hover:bg-white border border-[#2B1B17]/15 text-[#2B1B17] text-sm font-semibold transition-all"
              >
                <Sparkles className="w-4 h-4 text-[#D95B7A]" />
                <span>Simulate Transaction</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#2B1B17]/10 max-w-lg">
              <div>
                <p className="font-display text-2xl font-semibold text-[#2B1B17]">5</p>
                <p className="text-xs text-[#5C443E]">Signature Flavour Worlds</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#2B1B17]">4</p>
                <p className="text-xs text-[#5C443E]">Live Promo &amp; Tier Rules</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#2B1B17]">100%</p>
                <p className="text-xs text-[#5C443E]">Instant Digital Receipts</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-[#2B1B17]/10 shadow-2xl bg-[#F3E8DF]">
              <img
                src={PRODUCT_IMAGES.heroCake}
                alt="Noir 72% & Fraise Layer Cake"
                className="w-full h-[380px] sm:h-[460px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B17]/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-full bg-[#D95B7A] text-[11px] font-semibold uppercase tracking-wider mb-2">
                    House Signature
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                    Noir 72% &amp; Fraise Layer Cake
                  </h2>
                  <p className="text-xs sm:text-sm text-white/85">
                    Single-origin dark ganache &amp; fresh strawberries · $68.00
                  </p>
                </div>
                <button
                  onClick={() => onAddToCart(PRODUCTS[0])}
                  className="shrink-0 px-4 py-2.5 rounded-full bg-white text-[#2B1B17] hover:bg-[#FAF6F2] text-xs font-semibold shadow-lg transition-transform hover:scale-105"
                >
                  + Add to Bag
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flavour Worlds Bento */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D95B7A]">
              Curated Flavour Collections
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B17] mt-1">
              Chocolate, Milk Bar, Strawberry, Pink &amp; Desserts
            </h2>
          </div>
          <button
            onClick={() => onNavigate('shop', 'All')}
            className="text-sm font-semibold text-[#2B1B17] hover:text-[#D95B7A] inline-flex items-center gap-1"
          >
            View full catalog <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {flavourBento.map((item) => (
            <button
              key={item.category}
              onClick={() => onNavigate('shop', item.category)}
              className="group text-left rounded-2xl overflow-hidden border border-[#2B1B17]/10 bg-white hover:shadow-xl transition-all flex flex-col"
            >
              <div className="h-44 w-full overflow-hidden bg-[#F3E8DF]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${item.accent}`}
                  >
                    {item.category}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#2B1B17] mt-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#5C443E] mt-1 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
                <span className="mt-3 text-xs font-semibold text-[#D95B7A] inline-flex items-center gap-1">
                  Explore {item.category} <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Patisserie */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5C443E]">
              Most Requested
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B17] mt-1">
              Patisserie Bestsellers
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl bg-white border border-[#2B1B17]/10 overflow-hidden flex flex-col hover:shadow-lg transition-shadow"
            >
              <div className="relative h-52 bg-[#F3E8DF] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#2B1B17]/85 backdrop-blur text-[#FAF6F2] text-[10px] font-semibold uppercase tracking-wider">
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#5C443E]">
                    <span>{product.category}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#2B1B17]">
                      <Star className="w-3 h-3 fill-[#C69C6D] text-[#C69C6D]" />
                      {product.rating}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#2B1B17] mt-1">
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#5C443E] mt-1 line-clamp-2">
                    {product.subtitle}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-[#2B1B17]/10 flex items-center justify-between">
                  <div>
                    <span className="font-mono text-base font-semibold text-[#2B1B17]">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="font-mono text-xs text-[#5C443E] line-through ml-1.5">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => onAddToCart(product)}
                    className="px-3.5 py-1.5 rounded-full bg-[#2B1B17] hover:bg-[#D95B7A] text-white text-xs font-semibold transition-colors"
                  >
                    + Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SaaS Capabilities Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#2B1B17] text-[#FAF6F2] p-8 sm:p-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Sparkles className="w-6 h-6 text-[#D95B7A] mb-3" />
            <h3 className="font-display text-2xl font-semibold">
              Transaction Simulation
            </h3>
            <p className="text-sm text-[#FAF6F2]/75 mt-2 leading-relaxed">
              Test live card tokenization, 3DS verification, approval/decline
              paths, and automatic tax &amp; shipping rules in real time.
            </p>
          </div>
          <div>
            <Tag className="w-6 h-6 text-[#C69C6D] mb-3" />
            <h3 className="font-display text-2xl font-semibold">
              Smart Discount Engine
            </h3>
            <p className="text-sm text-[#FAF6F2]/75 mt-2 leading-relaxed">
              Apply storewide percentage codes, category-specific Pink &amp;
              Strawberry promos, or minimum-spend flat credits seamlessly.
            </p>
          </div>
          <div>
            <ShieldCheck className="w-6 h-6 text-[#7A8B68] mb-3" />
            <h3 className="font-display text-2xl font-semibold">
              Receipt &amp; Typography Studio
            </h3>
            <p className="text-sm text-[#FAF6F2]/75 mt-2 leading-relaxed">
              Generate printable digital receipts with authorization codes and
              switch live editorial font pairings across the entire storefront.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
