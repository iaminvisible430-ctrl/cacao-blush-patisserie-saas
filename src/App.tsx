import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ReceiptsPage } from './pages/ReceiptsPage';
import { DesignSystemPage } from './pages/DesignSystemPage';
import {
  FONT_PAIRINGS,
  INITIAL_TRANSACTIONS,
  PRODUCTS,
} from './data/catalog';
import {
  CartItem,
  FlavourCategory,
  FontPairing,
  PageRoute,
  Product,
  TransactionRecord,
} from './types';

function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedCategory, setSelectedCategory] =
    useState<FlavourCategory>('All');
  const [activePairing, setActivePairing] = useState<FontPairing>(
    FONT_PAIRINGS[0]
  );

  const [cart, setCart] = useState<CartItem[]>(() => [
    {
      product: PRODUCTS[0],
      quantity: 1,
      sizeOption: 'Standard',
    },
    {
      product: PRODUCTS[7],
      quantity: 1,
      sizeOption: 'Gift Ribbon Coffret',
    },
  ]);

  const [transactions, setTransactions] = useState<TransactionRecord[]>(
    INITIAL_TRANSACTIONS
  );

  // Sync live CSS variables when typography pairing changes
  useEffect(() => {
    document.documentElement.style.setProperty(
      '--font-display',
      activePairing.displayFont
    );
    document.documentElement.style.setProperty(
      '--font-sans',
      activePairing.sansFont
    );
  }, [activePairing]);

  const handleNavigate = (page: PageRoute, category?: FlavourCategory) => {
    if (category) {
      setSelectedCategory(category);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (
    product: Product,
    sizeOption = 'Standard',
    giftNote?: string
  ) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) =>
          i.product.id === product.id &&
          i.sizeOption === sizeOption &&
          i.giftNote === giftNote
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { product, quantity: 1, sizeOption, giftNote }];
    });
  };

  const handleUpdateQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, i) =>
          i === index ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleQuickSeedCart = () => {
    setCart([
      { product: PRODUCTS[0], quantity: 1, sizeOption: 'Standard' },
      { product: PRODUCTS[2], quantity: 1, sizeOption: 'Standard' },
      { product: PRODUCTS[7], quantity: 1, sizeOption: 'Gift Ribbon Coffret' },
    ]);
  };

  const handleTransactionComplete = (tx: TransactionRecord) => {
    setTransactions((prev) => [tx, ...prev]);
  };

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F2] bg-grain text-[#2B1B17]">
      <Navbar
        currentPage={currentPage}
        onNavigate={(p) => handleNavigate(p)}
        cartCount={cartCount}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onAddToCart={(p) => handleAddToCart(p)}
          />
        )}
        {currentPage === 'shop' && (
          <ShopPage
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onAddToCart={handleAddToCart}
          />
        )}
        {currentPage === 'checkout' && (
          <CheckoutPage
            cart={cart}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onClearCart={() => setCart([])}
            onQuickSeedCart={handleQuickSeedCart}
            onTransactionComplete={handleTransactionComplete}
            onNavigate={(p) => handleNavigate(p)}
          />
        )}
        {currentPage === 'receipts' && (
          <ReceiptsPage transactions={transactions} />
        )}
        {currentPage === 'design' && (
          <DesignSystemPage
            activePairing={activePairing}
            onSelectPairing={setActivePairing}
          />
        )}
      </main>

      <Footer onNavigate={(p) => handleNavigate(p)} />
    </div>
  );
}

export default App;
