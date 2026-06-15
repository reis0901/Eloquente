/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MenuSection from './components/MenuSection';
import ReservationSection from './components/ReservationSection';
import Reviews from './components/Reviews';
import Cart from './components/Cart';
import Footer from './components/Footer';
import { MenuItem, CartItem } from './types';
import { ShoppingBag, ChevronRight, Clock, Star, Heart, Flame, Sparkles } from 'lucide-react';
import { formatPrice, getIsOpenStatus } from './utils';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (item: MenuItem, notes?: string) => {
    setCart(prev => {
      const existing = prev.find(c => c.item.id === item.id);
      if (existing) {
        return prev.map(c => c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { item, quantity: 1, notes }];
    });
  };

  const handleUpdateQuantity = (itemId: string, change: number) => {
    setCart(prev => {
      const existing = prev.find(c => c.item.id === itemId);
      if (!existing) return prev;
      
      const newQty = existing.quantity + change;
      if (newQty <= 0) {
        return prev.filter(c => c.item.id !== itemId);
      }
      return prev.map(c => c.item.id === itemId ? { ...c, quantity: newQty } : c);
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setCart(prev => prev.filter(c => c.item.id !== itemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const cartTotalItems = cart.reduce((total, cartItem) => total + cartItem.quantity, 0);
  const cartTotalPrice = cart.reduce((total, cartItem) => total + (cartItem.item.price * cartItem.quantity), 0);
  const { isOpen: restaurantIsOpen } = getIsOpenStatus();

  return (
    <div className="min-h-screen bg-[#0c0c0e] bg-[radial-gradient(circle_at_50%_0%,_#1a1a1e_0%,_#0c0c0e_70%)] text-gray-200 flex flex-col font-sans selection:bg-accent-gold selection:text-neutral-900" id="restaurant-app-root">
      
      {/* Hero Header Area */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-1">

        {/* Dynamic Interactive Menu & Filtering Section */}
        <MenuSection
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
        />

        {/* Dedicated Direct Table Reservation Module */}
        <ReservationSection />

        {/* Customer Reviews & Testimonials */}
        <Reviews />

      </main>

      {/* Footer Area with static metadata details */}
      <Footer />

      {/* Sticky Bottom Cart Floating Bar (CTA optimization) */}
      <AnimatePresence>
        {cartTotalItems > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[92%] sm:w-auto max-w-lg"
            id="sticky-cart-bar"
          >
            <button
              onClick={() => setIsCartOpen(true)}
              className="w-full sm:min-w-[340px] bg-neutral-950 text-white font-sans font-bold flex items-center justify-between gap-5 px-6 py-4 rounded-2xl shadow-2xl border border-white/10 hover:bg-accent-gold hover:text-neutral-950 transition-all cursor-pointer inline-flex"
              type="button"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <ShoppingBag size={20} className="text-accent-gold" />
                  <span className="absolute -top-1.5 -right-2 bg-accent-gold text-neutral-950 text-[9px] font-extrabold w-4.5 h-4.5 flex items-center justify-center rounded-full border border-neutral-950">
                    {cartTotalItems}
                  </span>
                </div>
                <div className="text-left font-sans">
                  <p className="text-xxs uppercase tracking-widest text-accent-gold opacity-90 leading-none">Ver Meu Pedido</p>
                  <p className="text-xs mt-0.5 text-neutral-200">{cartTotalItems === 1 ? '1 item adicionado' : `${cartTotalItems} itens adicionados`}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-base font-bold text-accent-gold">{formatPrice(cartTotalPrice)}</span>
                <ChevronRight size={18} className="shrink-0 animate-pulse text-accent-gold" />
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Checkout Side Drawer Form */}
      <Cart
        cart={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

    </div>
  );
}
