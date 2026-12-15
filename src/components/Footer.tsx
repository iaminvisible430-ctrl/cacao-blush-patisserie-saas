import React from 'react';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="no-print border-t border-[#2B1B17]/10 bg-[#F3E8DF]/50 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <p className="font-display text-2xl font-semibold text-[#2B1B17]">
            Maison Velours
          </p>
          <p className="text-sm text-[#5C443E] mt-2 max-w-md leading-relaxed">
            Small-batch single-origin chocolates, Hokkaido milk bar cakes,
            ruby pink tarts, and patisserie tasting boxes—crafted with a live
            SaaS commerce &amp; transaction simulation engine.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#5C443E] mb-3">
            Explore Pages
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <button
                onClick={() => onNavigate('home')}
                className="text-[#2B1B17] hover:text-[#D95B7A] transition-colors"
              >
                Boutique Home
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('shop')}
                className="text-[#2B1B17] hover:text-[#D95B7A] transition-colors"
              >
                Chocolate &amp; Cake Shop
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('checkout')}
                className="text-[#2B1B17] hover:text-[#D95B7A] transition-colors"
              >
                Checkout &amp; Transaction Sim
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('receipts')}
                className="text-[#2B1B17] hover:text-[#D95B7A] transition-colors"
              >
                Digital Receipt Studio
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('design')}
                className="text-[#2B1B17] hover:text-[#D95B7A] transition-colors"
              >
                Design &amp; Typography System
              </button>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#5C443E] mb-3">
            Active Promo Codes
          </p>
          <div className="space-y-2 font-mono text-xs">
            <div className="px-2.5 py-1.5 rounded-lg bg-white/80 border border-[#2B1B17]/10 flex justify-between">
              <span className="font-semibold text-[#D95B7A]">VELVET15</span>
              <span className="text-[#5C443E]">15% Off</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-lg bg-white/80 border border-[#2B1B17]/10 flex justify-between">
              <span className="font-semibold text-[#D95B7A]">PINK20</span>
              <span className="text-[#5C443E]">20% Pink</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-lg bg-white/80 border border-[#2B1B17]/10 flex justify-between">
              <span className="font-semibold text-[#D95B7A]">MILKBAR10</span>
              <span className="text-[#5C443E]">$10 Off $50+</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
