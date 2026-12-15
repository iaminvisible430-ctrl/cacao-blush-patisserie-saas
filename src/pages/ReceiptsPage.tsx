import React, { useState } from 'react';
import { Printer, CheckCircle2, XCircle, Receipt, Download } from 'lucide-react';
import { TransactionRecord } from '../types';

interface ReceiptsPageProps {
  transactions: TransactionRecord[];
}

export const ReceiptsPage: React.FC<ReceiptsPageProps> = ({ transactions }) => {
  const [selectedId, setSelectedId] = useState<string>(
    transactions[0]?.id ?? ''
  );

  const activeTx =
    transactions.find((t) => t.id === selectedId) || transactions[0];

  const handleDownloadJson = () => {
    if (!activeTx) return;
    const blob = new Blob([JSON.stringify(activeTx, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeTx.id}-receipt.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="no-print flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D95B7A]">
            Digital Ledger &amp; Print Studio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17] mt-1">
            Receipts &amp; Transaction History
          </h1>
        </div>
        {activeTx && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-[#2B1B17]/15 text-xs font-semibold text-[#2B1B17] hover:bg-[#F3E8DF]"
            >
              <Download className="w-3.5 h-3.5" /> Export JSON
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#2B1B17] hover:bg-[#D95B7A] text-white text-xs font-semibold transition-colors"
            >
              <Printer className="w-3.5 h-3.5" /> Print / Save PDF
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Ledger List */}
        <div className="no-print lg:col-span-5 space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[#5C443E]">
            Recent Transactions ({transactions.length})
          </h2>
          {transactions.map((tx) => {
            const active = activeTx?.id === tx.id;
            return (
              <button
                key={tx.id}
                onClick={() => setSelectedId(tx.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                  active
                    ? 'bg-white border-[#D95B7A] shadow-md'
                    : 'bg-white/70 border-[#2B1B17]/10 hover:bg-white'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#2B1B17]">
                      {tx.id}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        tx.status === 'APPROVED'
                          ? 'bg-[#7A8B68]/15 text-[#7A8B68]'
                          : 'bg-[#C83E5B]/15 text-[#C83E5B]'
                      }`}
                    >
                      {tx.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#5C443E] mt-1 truncate">
                    {tx.customerName} · {tx.items.length} item(s)
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-mono text-sm font-semibold text-[#2B1B17]">
                    ${tx.total.toFixed(2)}
                  </p>
                  <p className="font-mono text-[10px] text-[#5C443E]">
                    {new Date(tx.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Artisanal Receipt Card */}
        <div className="lg:col-span-7">
          {activeTx ? (
            <div className="max-w-xl mx-auto rounded-3xl bg-white border border-[#2B1B17]/15 shadow-xl overflow-hidden">
              <div className="bg-[#2B1B17] text-[#FAF6F2] p-6 sm:p-8 flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[#D95B7A] text-xs font-mono uppercase tracking-widest">
                    <Receipt className="w-4 h-4" />
                    Official Patisserie Receipt
                  </div>
                  <h2 className="font-display text-3xl font-semibold mt-1">
                    Maison Velours
                  </h2>
                  <p className="text-xs text-[#FAF6F2]/70 mt-1">
                    Chocolatier &amp; Patisserie Atelier · SaaS Commerce
                  </p>
                </div>
                <div className="text-right font-mono text-xs">
                  <p className="font-semibold">{activeTx.id}</p>
                  <p className="text-[#FAF6F2]/70 mt-0.5">
                    {new Date(activeTx.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                {/* Status Banner */}
                <div
                  className={`p-3.5 rounded-2xl flex items-center justify-between text-xs font-medium ${
                    activeTx.status === 'APPROVED'
                      ? 'bg-[#7A8B68]/10 text-[#2B1B17]'
                      : 'bg-[#C83E5B]/10 text-[#C83E5B]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 font-semibold">
                    {activeTx.status === 'APPROVED' ? (
                      <CheckCircle2 className="w-4 h-4 text-[#7A8B68]" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#C83E5B]" />
                    )}
                    Transaction {activeTx.status}
                  </span>
                  <span className="font-mono text-[11px]">
                    {activeTx.authCode} · {activeTx.paymentMethod}
                  </span>
                </div>

                {/* Customer Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pb-5 border-b border-dashed border-[#2B1B17]/20">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#5C443E] font-semibold">
                      Billed To
                    </p>
                    <p className="font-semibold text-[#2B1B17] mt-0.5">
                      {activeTx.customerName}
                    </p>
                    <p className="text-[#5C443E]">{activeTx.customerEmail}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#5C443E] font-semibold">
                      Fulfillment
                    </p>
                    <p className="text-[#2B1B17] mt-0.5">
                      {activeTx.deliveryAddress}
                    </p>
                  </div>
                </div>

                {/* Line Items */}
                <div className="space-y-3">
                  <p className="text-[10px] uppercase tracking-wider text-[#5C443E] font-semibold">
                    Itemized Desserts
                  </p>
                  {activeTx.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start justify-between gap-4 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-[#2B1B17]">
                          {item.quantity}x {item.name}
                        </p>
                        <p className="text-[11px] text-[#5C443E]">
                          {item.category} · {item.sizeOption}
                        </p>
                        {item.giftNote && (
                          <p className="text-[11px] italic text-[#D95B7A]">
                            Gift Card: “{item.giftNote}”
                          </p>
                        )}
                      </div>
                      <span className="font-mono font-semibold text-[#2B1B17] shrink-0">
                        ${(item.unitPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="pt-5 border-t border-dashed border-[#2B1B17]/20 space-y-2 text-xs font-mono">
                  <div className="flex justify-between text-[#5C443E]">
                    <span>SUBTOTAL</span>
                    <span>${activeTx.subtotal.toFixed(2)}</span>
                  </div>
                  {activeTx.discountAmount > 0 && (
                    <div className="flex justify-between text-[#D95B7A] font-semibold">
                      <span>PROMO ({activeTx.discountCode})</span>
                      <span>-${activeTx.discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#5C443E]">
                    <span>TAX (8.0%)</span>
                    <span>${activeTx.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#5C443E]">
                    <span>CHILLED COURIER</span>
                    <span>
                      {activeTx.deliveryFee === 0
                        ? 'FREE'
                        : `$${activeTx.deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-[#2B1B17] pt-3 border-t border-[#2B1B17]/15">
                    <span>TOTAL PAID</span>
                    <span>${activeTx.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-[#5C443E]">No receipts available yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};
