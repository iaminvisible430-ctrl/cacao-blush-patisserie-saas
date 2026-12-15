import React, { useState } from 'react';
import { Check, Copy, Type, Palette } from 'lucide-react';
import { FONT_PAIRINGS } from '../data/catalog';
import { FontPairing } from '../types';

interface DesignSystemPageProps {
  activePairing: FontPairing;
  onSelectPairing: (pairing: FontPairing) => void;
}

export const DesignSystemPage: React.FC<DesignSystemPageProps> = ({
  activePairing,
  onSelectPairing,
}) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const palette = [
    {
      name: 'Warm Ivory (60% Canvas)',
      hex: '#FAF6F2',
      role: 'Primary background surface, warm editorial paper',
      darkText: true,
    },
    {
      name: 'Milk Cream (30% Neutral)',
      hex: '#F3E8DF',
      role: 'Card containers, navigation pills, tonal dividers',
      darkText: true,
    },
    {
      name: 'Deep Cacao (Ink & Contrast)',
      hex: '#2B1B17',
      role: 'Headlines, primary buttons, dark thermal receipt header',
      darkText: false,
    },
    {
      name: 'Blush Ruby (10% Accent)',
      hex: '#D95B7A',
      role: 'Primary CTAs, promo highlights, pink collection badges',
      darkText: false,
    },
    {
      name: 'Strawberry Coulis',
      hex: '#C83E5B',
      role: 'Hover accents, berry highlights, decline state',
      darkText: false,
    },
    {
      name: 'Bronte Pistachio',
      hex: '#7A8B68',
      role: 'Approval badges, verified status, botanical accents',
      darkText: false,
    },
  ];

  const copyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D95B7A]">
          Live Brand &amp; UI Architecture
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17] mt-1">
          Design System &amp; Typography Font Studio
        </h1>
        <p className="text-sm text-[#5C443E] mt-2 max-w-2xl">
          Switch the live typography pairing below to preview how display serif
          and geometric sans-serif fonts transform the entire Maison Velours
          storefront in real time.
        </p>
      </div>

      {/* Live Font Pairing Switcher */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Type className="w-4 h-4 text-[#D95B7A]" />
          <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
            Interactive Font Pairing Switcher
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FONT_PAIRINGS.map((pairing) => {
            const active = activePairing.id === pairing.id;
            return (
              <button
                key={pairing.id}
                onClick={() => onSelectPairing(pairing)}
                className={`text-left p-6 rounded-3xl border transition-all ${
                  active
                    ? 'bg-white border-[#D95B7A] shadow-lg ring-2 ring-[#D95B7A]/20'
                    : 'bg-white/70 border-[#2B1B17]/10 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#D95B7A]">
                    {active ? 'Active Pairing' : 'Select Pairing'}
                  </span>
                  {active && <Check className="w-4 h-4 text-[#D95B7A]" />}
                </div>
                <p
                  style={{ fontFamily: pairing.displayFont }}
                  className="text-2xl font-semibold text-[#2B1B17] mt-2"
                >
                  {pairing.name}
                </p>
                <p
                  style={{ fontFamily: pairing.sansFont }}
                  className="text-xs text-[#5C443E] mt-1.5 leading-relaxed"
                >
                  {pairing.vibe}
                </p>
                <div className="mt-4 pt-3 border-t border-[#2B1B17]/10 font-mono text-[10px] text-[#5C443E]">
                  Display: {pairing.displayFont.split(',')[0]} · Body:{' '}
                  {pairing.sansFont.split(',')[0]}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Type Scale Specimen */}
      <section className="rounded-3xl bg-white border border-[#2B1B17]/10 p-6 sm:p-8 space-y-6">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-[#5C443E]">
          Live Type Scale Specimen
        </h2>
        <div className="space-y-5 divide-y divide-[#2B1B17]/10">
          <div className="pt-2">
            <span className="font-mono text-[10px] text-[#D95B7A] uppercase">
              Hero Display · 56px / -0.03em
            </span>
            <p className="font-display text-4xl sm:text-6xl font-semibold tracking-[-0.03em] text-[#2B1B17] mt-1">
              Velvet Cacao &amp; Ruby Patisserie
            </p>
          </div>
          <div className="pt-5">
            <span className="font-mono text-[10px] text-[#D95B7A] uppercase">
              Section H2 · 36px
            </span>
            <p className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B17] mt-1">
              Hokkaido Milk Bar &amp; Strawberry Chiffon
            </p>
          </div>
          <div className="pt-5">
            <span className="font-mono text-[10px] text-[#D95B7A] uppercase">
              Editorial Body · 16px / 1.6 line-height
            </span>
            <p className="text-base text-[#5C443E] max-w-2xl leading-relaxed mt-1">
              Tempered in small batches at 31.5°C for a satin gloss and clean
              snap, paired with cultured cream and wild strawberries.
            </p>
          </div>
          <div className="pt-5">
            <span className="font-mono text-[10px] text-[#D95B7A] uppercase">
              JetBrains Mono · Receipts &amp; Pricing
            </span>
            <p className="font-mono text-sm text-[#2B1B17] mt-1">
              ORDER #MV-2026-8841 · PROMO VELVET15 (-$16.80) · TOTAL $102.82
            </p>
          </div>
        </div>
      </section>

      {/* 60-30-10 Color Palette */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-[#D95B7A]" />
          <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
            60-30-10 Patisserie Color Architecture
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {palette.map((swatch) => (
            <button
              key={swatch.hex}
              onClick={() => copyHex(swatch.hex)}
              className="group text-left rounded-2xl overflow-hidden border border-[#2B1B17]/10 bg-white hover:shadow-md transition-all"
            >
              <div
                style={{ backgroundColor: swatch.hex }}
                className="h-24 p-4 flex items-end justify-between"
              >
                <span
                  className={`font-mono text-xs font-semibold ${
                    swatch.darkText ? 'text-[#2B1B17]' : 'text-white'
                  }`}
                >
                  {swatch.hex}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    swatch.darkText
                      ? 'bg-[#2B1B17]/10 text-[#2B1B17]'
                      : 'bg-white/20 text-white'
                  }`}
                >
                  {copiedHex === swatch.hex ? (
                    <>
                      <Check className="w-3 h-3" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> Copy
                    </>
                  )}
                </span>
              </div>
              <div className="p-4">
                <p className="font-semibold text-sm text-[#2B1B17]">
                  {swatch.name}
                </p>
                <p className="text-xs text-[#5C443E] mt-1">{swatch.role}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
