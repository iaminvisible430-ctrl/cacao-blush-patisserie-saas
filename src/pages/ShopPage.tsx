import React, { useMemo, useState } from 'react';
import { Search, Star, X, Plus, Check, Tag } from 'lucide-react';
import { FLAVOUR_CATEGORIES, PRODUCTS } from '../data/catalog';
import { FlavourCategory, Product } from '../types';

interface ShopPageProps {
  selectedCategory: FlavourCategory;
  onSelectCategory: (cat: FlavourCategory) => void;
  onAddToCart: (product: Product, sizeOption?: string, giftNote?: string) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  selectedCategory,
  onSelectCategory,
  onAddToCart,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>(
    'featured'
  );
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [sizeOption, setSizeOption] = useState('Standard');
  const [giftNote, setGiftNote] = useState('');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      const matchesCat =
        selectedCategory === 'All' || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.notes.some((n) => n.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product, 'Standard');
    setJustAddedId(product.id);
    setTimeout(() => setJustAddedId(null), 1200);
  };

  const openModal = (product: Product) => {
    setActiveProduct(product);
    setSizeOption('Standard');
    setGiftNote('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D95B7A]">
            Artisanal Storefront
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17] mt-1">
            Chocolate, Cake &amp; Dessert Shop
          </h1>
          <p className="text-sm text-[#5C443E] mt-2 max-w-2xl">
            Filter by flavour profile—Single-Origin Chocolate, Hokkaido Milk Bar,
            Fresh Strawberry, Ruby Pink, or Grand Dessert Boxes.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#F3E8DF] border border-[#2B1B17]/10 text-xs">
          <Tag className="w-4 h-4 text-[#D95B7A]" />
          <span>
            Active Promos: <strong className="font-mono">VELVET15</strong> ·{' '}
            <strong className="font-mono">PINK20</strong> ·{' '}
            <strong className="font-mono">MILKBAR10</strong>
          </span>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white/80 p-4 rounded-2xl border border-[#2B1B17]/10">
        <div className="flex flex-wrap items-center gap-2">
          {FLAVOUR_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  active
                    ? 'bg-[#2B1B17] text-[#FAF6F2] shadow-sm'
                    : 'bg-[#FAF6F2] text-[#5C443E] hover:bg-[#F3E8DF] hover:text-[#2B1B17]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-[#5C443E] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search flavours, cacao %, berries..."
              className="w-full pl-9 pr-3 py-2 rounded-full bg-[#FAF6F2] border border-[#2B1B17]/15 text-xs text-[#2B1B17] placeholder:text-[#5C443E]/60 focus:outline-none focus:border-[#D95B7A]"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
            }
            className="px-3.5 py-2 rounded-full bg-[#FAF6F2] border border-[#2B1B17]/15 text-xs font-medium text-[#2B1B17] focus:outline-none focus:border-[#D95B7A]"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white/60 rounded-3xl border border-[#2B1B17]/10">
          <p className="font-display text-2xl text-[#2B1B17]">
            No desserts match your filter.
          </p>
          <button
            onClick={() => {
              onSelectCategory('All');
              setSearchQuery('');
            }}
            className="mt-4 px-5 py-2 rounded-full bg-[#2B1B17] text-white text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const added = justAddedId === product.id;
            return (
              <div
                key={product.id}
                className="group rounded-3xl bg-white border border-[#2B1B17]/10 overflow-hidden flex flex-col hover:shadow-xl transition-all"
              >
                <div
                  onClick={() => openModal(product)}
                  className="relative h-60 bg-[#F3E8DF] overflow-hidden cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.badge && (
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#2B1B17]/85 backdrop-blur text-[#FAF6F2] text-[10px] font-semibold uppercase tracking-wider">
                      {product.badge}
                    </span>
                  )}
                  <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur text-[#2B1B17] text-[10px] font-semibold">
                    {product.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#5C443E]">
                      <span>{product.weight}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#2B1B17]">
                        <Star className="w-3.5 h-3.5 fill-[#C69C6D] text-[#C69C6D]" />
                        {product.rating} ({product.reviews})
                      </span>
                    </div>

                    <h2
                      onClick={() => openModal(product)}
                      className="font-display text-2xl font-semibold text-[#2B1B17] mt-1.5 cursor-pointer hover:text-[#D95B7A] transition-colors"
                    >
                      {product.name}
                    </h2>
                    <p className="text-xs text-[#5C443E] mt-1 leading-relaxed">
                      {product.subtitle}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {product.notes.map((note) => (
                        <span
                          key={note}
                          className="px-2 py-0.5 rounded-md bg-[#FAF6F2] border border-[#2B1B17]/10 text-[10px] font-medium text-[#5C443E]"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#2B1B17]/10 flex items-center justify-between gap-3">
                    <div>
                      <span className="font-mono text-lg font-semibold text-[#2B1B17]">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.originalPrice && (
                        <span className="font-mono text-xs text-[#5C443E] line-through ml-1.5">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openModal(product)}
                        className="px-3 py-2 rounded-full border border-[#2B1B17]/15 text-xs font-medium text-[#2B1B17] hover:bg-[#F3E8DF] transition-colors"
                      >
                        Customize
                      </button>
                      <button
                        onClick={() => handleQuickAdd(product)}
                        className={`inline-flex items-center gap-1 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                          added
                            ? 'bg-[#7A8B68] text-white'
                            : 'bg-[#2B1B17] hover:bg-[#D95B7A] text-white'
                        }`}
                      >
                        {added ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Added
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" /> Add
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Product Detail / Customize Modal */}
      {activeProduct && (
        <div className="fixed inset-0 z-50 bg-[#2B1B17]/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FAF6F2] rounded-3xl max-w-2xl w-full overflow-hidden border border-[#2B1B17]/15 shadow-2xl grid grid-cols-1 md:grid-cols-2">
            <div className="h-64 md:h-auto bg-[#F3E8DF]">
              <img
                src={activeProduct.image}
                alt={activeProduct.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#D95B7A]/15 text-[#D95B7A] text-[10px] font-semibold uppercase tracking-wider">
                    {activeProduct.category}
                  </span>
                  <button
                    onClick={() => setActiveProduct(null)}
                    className="p-1 rounded-full hover:bg-[#2B1B17]/10 text-[#2B1B17]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#2B1B17] mt-2">
                  {activeProduct.name}
                </h3>
                <p className="text-xs text-[#5C443E] mt-1.5 leading-relaxed">
                  {activeProduct.description}
                </p>

                <div className="mt-4 space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C443E] mb-1">
                      Box / Portion Option
                    </label>
                    <select
                      value={sizeOption}
                      onChange={(e) => setSizeOption(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#2B1B17]/15 text-xs text-[#2B1B17]"
                    >
                      <option value="Standard">Standard ({activeProduct.weight})</option>
                      <option value="Gift Ribbon Coffret">
                        Gift Ribbon Coffret (Complimentary)
                      </option>
                      <option value="Chilled Express Pack">
                        Chilled Express Ice-Pack
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C443E] mb-1">
                      Handwritten Gift Card Note (Optional)
                    </label>
                    <input
                      type="text"
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder="e.g., Happy Anniversary!"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#2B1B17]/15 text-xs text-[#2B1B17]"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#2B1B17]/10 flex items-center justify-between">
                <span className="font-mono text-xl font-semibold text-[#2B1B17]">
                  ${activeProduct.price.toFixed(2)}
                </span>
                <button
                  onClick={() => {
                    onAddToCart(activeProduct, sizeOption, giftNote.trim() || undefined);
                    setActiveProduct(null);
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#D95B7A] hover:bg-[#B83B5A] text-white text-xs font-semibold transition-colors"
                >
                  Add to Bag
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
