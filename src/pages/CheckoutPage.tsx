import React, { useMemo, useState } from 'react';
import {
  Trash2,
  Plus,
  Minus,
  Tag,
  CreditCard,
  Smartphone,
  Wallet,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { PROMO_CODES, PRODUCTS } from '../data/catalog';
import { CartItem, PageRoute, PromoCode, TransactionRecord } from '../types';

interface CheckoutPageProps {
  cart: CartItem[];
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  onQuickSeedCart: () => void;
  onTransactionComplete: (tx: TransactionRecord) => void;
  onNavigate: (page: PageRoute) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onQuickSeedCart,
  onTransactionComplete,
  onNavigate,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(
    PROMO_CODES[0]
  );
  const [promoError, setPromoError] = useState<string | null>(null);

  const [customerName, setCustomerName] = useState('Claire Beaumont');
  const [customerEmail, setCustomerEmail] = useState('claire@velours-guest.co');
  const [deliveryAddress, setDeliveryAddress] = useState(
    '188 Crosby St, Apt 5A, New York, NY'
  );
  const [paymentMethod, setPaymentMethod] = useState<
    'Card •••• 4242' | 'Apple Pay' | 'Maison Wallet'
  >('Card •••• 4242');
  const [simOutcome, setSimOutcome] = useState<'APPROVE' | 'DECLINE'>('APPROVE');

  const [isSimulating, setIsSimulating] = useState(false);
  const [simLogs, setSimLogs] = useState<string[]>([]);
  const [simResult, setSimResult] = useState<TransactionRecord | null>(null);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const discountAmount = useMemo(() => {
    if (!appliedPromo || subtotal === 0) return 0;
    if (appliedPromo.minSpend && subtotal < appliedPromo.minSpend) return 0;
    if (appliedPromo.type === 'percent') {
      return Number(((subtotal * appliedPromo.value) / 100).toFixed(2));
    }
    if (appliedPromo.type === 'fixed') {
      return Math.min(subtotal, appliedPromo.value);
    }
    if (appliedPromo.type === 'category_percent') {
      const eligibleSum = cart
        .filter(
          (i) =>
            i.product.category === 'Pink' || i.product.category === 'Strawberry'
        )
        .reduce((s, i) => s + i.product.price * i.quantity, 0);
      return Number(((eligibleSum * appliedPromo.value) / 100).toFixed(2));
    }
    return 0;
  }, [appliedPromo, cart, subtotal]);

  const taxableBase = Math.max(0, subtotal - discountAmount);
  const tax = Number((taxableBase * 0.08).toFixed(2));
  const deliveryFee = subtotal >= 75 || subtotal === 0 ? 0 : 8.5;
  const total = Number((taxableBase + tax + deliveryFee).toFixed(2));

  const handleApplyPromo = (codeStr: string) => {
    const normalized = codeStr.trim().toUpperCase();
    const found = PROMO_CODES.find((p) => p.code === normalized);
    if (!found) {
      setPromoError(`Promo "${normalized}" not recognized.`);
      return;
    }
    if (found.minSpend && subtotal < found.minSpend) {
      setPromoError(
        `${found.code} requires a minimum spend of $${found.minSpend.toFixed(2)}.`
      );
      return;
    }
    setPromoError(null);
    setAppliedPromo(found);
    setPromoInput(found.code);
  };

  const runTransactionSimulation = async () => {
    if (cart.length === 0 || isSimulating) return;
    setIsSimulating(true);
    setSimResult(null);
    setSimLogs(['[0.00s] Initializing Maison Velours SaaS Checkout Gateway...']);

    const steps = [
      `[0.35s] Tokenizing payment method (${paymentMethod})...`,
      `[0.75s] Validating discount engine (${appliedPromo ? appliedPromo.code : 'NONE'}) -> -$${discountAmount.toFixed(2)}`,
      `[1.15s] Running 3DS2 & fraud risk check (score: 0.04 low)...`,
      simOutcome === 'APPROVE'
        ? `[1.55s] Gateway response: 200 OK · Authorization captured ($${total.toFixed(2)})`
        : `[1.55s] Gateway response: 402 DECLINED · Insufficient simulated funds`,
    ];

    for (const step of steps) {
      await new Promise((r) => setTimeout(r, 420));
      setSimLogs((prev) => [...prev, step]);
    }

    const tx: TransactionRecord = {
      id: `MV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      authCode:
        simOutcome === 'APPROVE'
          ? `AUTH-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
          : 'DECLINED-402',
      createdAt: new Date().toISOString(),
      customerName: customerName || 'Guest Customer',
      customerEmail: customerEmail || 'guest@maisonvelours.co',
      deliveryAddress: deliveryAddress || 'Boutique Pickup',
      paymentMethod,
      status: simOutcome === 'APPROVE' ? 'APPROVED' : 'DECLINED',
      items: cart.map((c) => ({
        name: c.product.name,
        category: c.product.category,
        sizeOption: c.sizeOption,
        quantity: c.quantity,
        unitPrice: c.product.price,
        giftNote: c.giftNote,
      })),
      subtotal,
      discountCode: appliedPromo?.code,
      discountAmount,
      tax,
      deliveryFee,
      total,
    };

    onTransactionComplete(tx);
    setSimResult(tx);
    setIsSimulating(false);
    if (tx.status === 'APPROVED') {
      onClearCart();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D95B7A]">
          Commerce &amp; Gateway Sandbox
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17] mt-1">
          Checkout, Discounts &amp; Transaction Simulation
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Bag & Discount Engine */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl bg-white border border-[#2B1B17]/10 p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
                Your Patisserie Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
              </h2>
              {cart.length === 0 && (
                <button
                  onClick={onQuickSeedCart}
                  className="text-xs font-semibold text-[#D95B7A] hover:underline"
                >
                  + Load Sample Dessert Box
                </button>
              )}
            </div>

            {cart.length === 0 ? (
              <div className="py-10 text-center space-y-3 bg-[#FAF6F2] rounded-2xl border border-dashed border-[#2B1B17]/15">
                <p className="text-sm text-[#5C443E]">
                  Your bag is currently empty.
                </p>
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => onNavigate('shop')}
                    className="px-4 py-2 rounded-full bg-[#2B1B17] text-white text-xs font-semibold"
                  >
                    Browse Chocolate &amp; Cakes
                  </button>
                  <button
                    onClick={onQuickSeedCart}
                    className="px-4 py-2 rounded-full bg-[#D95B7A] text-white text-xs font-semibold"
                  >
                    Load Sample Order
                  </button>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-[#2B1B17]/10">
                {cart.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${idx}`}
                    className="py-4 flex items-center gap-4"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 rounded-xl object-cover bg-[#F3E8DF] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-lg font-semibold text-[#2B1B17] truncate">
                        {item.product.name}
                      </h3>
                      <p className="text-xs text-[#5C443E]">
                        {item.product.category} · {item.sizeOption}
                      </p>
                      {item.giftNote && (
                        <p className="text-[11px] italic text-[#D95B7A] mt-0.5">
                          Note: “{item.giftNote}”
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateQty(idx, -1)}
                        className="p-1.5 rounded-full bg-[#FAF6F2] border border-[#2B1B17]/15 hover:bg-[#F3E8DF]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-mono text-xs w-5 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQty(idx, 1)}
                        className="p-1.5 rounded-full bg-[#FAF6F2] border border-[#2B1B17]/15 hover:bg-[#F3E8DF]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="text-right w-20">
                      <p className="font-mono text-sm font-semibold text-[#2B1B17]">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                      <button
                        onClick={() => onRemoveItem(idx)}
                        className="text-[11px] text-[#5C443E] hover:text-[#C83E5B] inline-flex items-center gap-0.5 mt-1"
                      >
                        <Trash2 className="w-3 h-3" /> Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Discount & Promo Engine */}
          <div className="rounded-3xl bg-white border border-[#2B1B17]/10 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-[#D95B7A]" />
              <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
                Discount &amp; Promo Engine
              </h2>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Enter promo code (e.g. VELVET15)"
                className="flex-1 px-4 py-2.5 rounded-full bg-[#FAF6F2] border border-[#2B1B17]/15 font-mono text-xs uppercase text-[#2B1B17] focus:outline-none focus:border-[#D95B7A]"
              />
              <button
                onClick={() => handleApplyPromo(promoInput)}
                className="px-5 py-2.5 rounded-full bg-[#2B1B17] hover:bg-[#D95B7A] text-white text-xs font-semibold transition-colors"
              >
                Apply
              </button>
            </div>

            {promoError && (
              <p className="text-xs text-[#C83E5B] font-medium">{promoError}</p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {PROMO_CODES.map((promo) => {
                const isSelected = appliedPromo?.code === promo.code;
                return (
                  <button
                    key={promo.code}
                    onClick={() => handleApplyPromo(promo.code)}
                    className={`text-left p-3 rounded-2xl border transition-all ${
                      isSelected
                        ? 'bg-[#D95B7A]/10 border-[#D95B7A]'
                        : 'bg-[#FAF6F2] border-[#2B1B17]/10 hover:border-[#2B1B17]/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#D95B7A]">
                        {promo.code}
                      </span>
                      <span className="text-[11px] font-semibold text-[#2B1B17]">
                        {promo.label}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#5C443E] mt-1">
                      {promo.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Transaction Simulator */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-white border border-[#2B1B17]/10 p-6 space-y-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
                Transaction Simulation
              </h2>
              <span className="px-2.5 py-1 rounded-full bg-[#7A8B68]/15 text-[#7A8B68] text-[10px] font-semibold uppercase tracking-wider">
                Sandbox Mode
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C443E] mb-1">
                  Customer Name
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6F2] border border-[#2B1B17]/15 text-xs text-[#2B1B17]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C443E] mb-1">
                  Receipt Email
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6F2] border border-[#2B1B17]/15 text-xs text-[#2B1B17]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C443E] mb-1">
                  Delivery Address
                </label>
                <input
                  type="text"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6F2] border border-[#2B1B17]/15 text-xs text-[#2B1B17]"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C443E] mb-2">
                Payment Method
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'Card •••• 4242', icon: CreditCard, label: 'Card 4242' },
                    { id: 'Apple Pay', icon: Smartphone, label: 'Apple Pay' },
                    { id: 'Maison Wallet', icon: Wallet, label: 'Wallet' },
                  ] as const
                ).map((m) => {
                  const Icon = m.icon;
                  const active = paymentMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      onClick={() => setPaymentMethod(m.id)}
                      className={`p-2.5 rounded-xl border text-center flex flex-col items-center gap-1 text-[11px] font-semibold transition-all ${
                        active
                          ? 'bg-[#2B1B17] text-white border-[#2B1B17]'
                          : 'bg-[#FAF6F2] text-[#5C443E] border-[#2B1B17]/10'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Simulated Gateway Outcome Toggle */}
            <div className="p-3 rounded-2xl bg-[#FAF6F2] border border-[#2B1B17]/10 flex items-center justify-between">
              <span className="text-xs font-medium text-[#2B1B17]">
                Gateway Test Outcome:
              </span>
              <div className="flex rounded-full bg-white p-0.5 border border-[#2B1B17]/10">
                <button
                  onClick={() => setSimOutcome('APPROVE')}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                    simOutcome === 'APPROVE'
                      ? 'bg-[#7A8B68] text-white'
                      : 'text-[#5C443E]'
                  }`}
                >
                  Approve
                </button>
                <button
                  onClick={() => setSimOutcome('DECLINE')}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                    simOutcome === 'DECLINE'
                      ? 'bg-[#C83E5B] text-white'
                      : 'text-[#5C443E]'
                  }`}
                >
                  Decline
                </button>
              </div>
            </div>

            {/* Totals Breakdown */}
            <div className="space-y-2 pt-3 border-t border-[#2B1B17]/10 text-xs">
              <div className="flex justify-between text-[#5C443E]">
                <span>Subtotal</span>
                <span className="font-mono">${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#D95B7A] font-medium">
                  <span>Discount ({appliedPromo?.code})</span>
                  <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5C443E]">
                <span>Estimated Tax (8%)</span>
                <span className="font-mono">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#5C443E]">
                <span>Chilled Courier (Free $75+)</span>
                <span className="font-mono">
                  {deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#2B1B17] pt-2 border-t border-[#2B1B17]/10">
                <span>Total</span>
                <span className="font-mono">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={runTransactionSimulation}
              disabled={cart.length === 0 || isSimulating}
              className="w-full py-3.5 rounded-full bg-[#D95B7A] hover:bg-[#B83B5A] disabled:opacity-50 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all shadow-md"
            >
              {isSimulating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Simulating Gateway...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Run Transaction Simulation · ${total.toFixed(2)}
                </>
              )}
            </button>

            {/* Live Gateway Console Logs */}
            {simLogs.length > 0 && (
              <div className="rounded-2xl bg-[#2B1B17] text-[#FAF6F2] p-4 font-mono text-[11px] space-y-1.5">
                {simLogs.map((log, i) => (
                  <div key={i} className="leading-relaxed opacity-90">
                    {log}
                  </div>
                ))}
              </div>
            )}

            {/* Post-simulation Callout */}
            {simResult && (
              <div
                className={`p-4 rounded-2xl border flex items-start justify-between gap-3 ${
                  simResult.status === 'APPROVED'
                    ? 'bg-[#7A8B68]/10 border-[#7A8B68]/30'
                    : 'bg-[#C83E5B]/10 border-[#C83E5B]/30'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {simResult.status === 'APPROVED' ? (
                    <CheckCircle2 className="w-5 h-5 text-[#7A8B68] shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-[#C83E5B] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="text-xs font-semibold text-[#2B1B17]">
                      {simResult.status === 'APPROVED'
                        ? `Order ${simResult.id} Approved`
                        : `Order ${simResult.id} Declined`}
                    </p>
                    <p className="text-[11px] text-[#5C443E]">
                      Auth: <span className="font-mono">{simResult.authCode}</span>
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('receipts')}
                  className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#2B1B17] text-white text-[11px] font-semibold"
                >
                  View Receipt <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
