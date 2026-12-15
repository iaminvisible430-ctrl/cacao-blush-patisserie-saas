import React from 'react';
import { ShoppingBag, Sparkles, Receipt, Palette, Store, Home } from 'lucide-react';
import { PageRoute } from '../types';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  cartCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  cartCount,
}) => {
  const navItems: { id: PageRoute; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Boutique', icon: <Home className="w-3.5 h-3.5" /> },
    { id: 'shop', label: 'Chocolate & Cakes', icon: <Store className="w-3.5 h-3.5" /> },
    { id: 'checkout', label: 'Checkout & Sim', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'receipts', label: 'Receipts', icon: <Receipt className="w-3.5 h-3.5" /> },
    { id: 'design', label: 'Design & Fonts', icon: <Palette className="w-3.5 h-3.5" /> },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#2B1B17]/10 bg-[#FAF6F2]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 text-left group"
        >
          <div className="w-9 h-9 rounded-full bg-[#2B1B17] text-[#FAF6F2] flex items-center justify-center font-display text-lg font-semibold tracking-tight group-hover:bg-[#D95B7A] transition-colors">
            MV
          </div>
          <div>
            <span className="font-display text-xl font-semibold tracking-tight text-[#2B1B17] block leading-none">
              Maison Velours
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#5C443E]">
              Chocolatier & Patisserie
            </span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1 bg-[#F3E8DF]/70 p-1 rounded-full border border-[#2B1B17]/10">
          {navItems.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  active
                    ? 'bg-[#2B1B17] text-[#FAF6F2] shadow-sm'
                    : 'text-[#5C443E] hover:text-[#2B1B17] hover:bg-white/60'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <button
          onClick={() => onNavigate('checkout')}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#D95B7A] hover:bg-[#B83B5A] text-white text-xs font-semibold shadow-sm transition-all"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Bag</span>
          <span className="px-1.5 py-0.5 rounded-full bg-white/20 font-mono text-[11px]">
            {cartCount}
          </span>
        </button>
      </div>

      {/* Mobile Nav */}
      <div className="md:hidden flex items-center gap-1 overflow-x-auto px-4 pb-2.5 pt-1 no-scrollbar">
        {navItems.map((item) => {
          const active = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                active
                  ? 'bg-[#2B1B17] text-[#FAF6F2]'
                  : 'bg-[#F3E8DF] text-[#5C443E]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
