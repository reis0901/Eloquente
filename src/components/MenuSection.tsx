import React, { useState, useMemo } from 'react';
import { Search, Plus, Minus } from 'lucide-react';
import { MenuItem, CartItem } from '../types';
import { menuItems } from '../data';
import { formatPrice } from '../utils';
import { motion, AnimatePresence } from 'motion/react';

interface MenuSectionProps {
  cart: CartItem[];
  onAddToCart: (item: MenuItem, notes?: string) => void;
  onUpdateQuantity: (itemId: string, change: number) => void;
}

export default function MenuSection({ cart, onAddToCart, onUpdateQuantity }: MenuSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<'todos' | 'petiscos' | 'snacks' | 'entradas'>('todos');

  // Filter items based on activeCategory and searchTerm
  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      // 1. Search term matches
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchTerm.toLowerCase());
      if (!matchesSearch) return false;

      // 2. Category filter
      if (activeCategory === 'todos') return true;
      return item.category === activeCategory;
    });
  }, [activeCategory, searchTerm]);

  // Helper to check if item is in cart and return its quantity
  const getItemQuantity = (itemId: string) => {
    const cartItem = cart.find(c => c.item.id === itemId);
    return cartItem ? cartItem.quantity : 0;
  };

  const categories = [
    { id: 'todos', label: 'Ver Todo o Menu', icon: null },
    { id: 'petiscos', label: 'Petiscos', icon: null },
    { id: 'snacks', label: 'Snacks', icon: null },
    { id: 'entradas', label: 'Entradas', icon: null },
  ];

  return (
    <section className="py-12 px-4 max-w-7xl mx-auto" id="menu-section">
      
      {/* Title & Concept */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h2 className="text-3xl md:text-4xl font-serif text-white tracking-tight" id="menu-title">
          Descubra o Nosso <span className="text-accent-gold italic">Menu de Especialidades</span>
        </h2>
        <p className="text-neutral-400 text-sm mt-2 font-sans">
          Selecione a categoria desejada. Saboreie os nossos deliciosos petiscos, snacks e entradas.
        </p>
      </div>

      {/* Interactive Controls Bar: Categories & Search */}
      <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 glass p-4 rounded-2xl mb-8">
        
        {/* Categories Scroller */}
        <div className="flex overflow-x-auto gap-2 pb-2 lg:pb-0 scrollbar-none mask-image-right shrink-0">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all shrink-0 cursor-pointer ${
                  isActive 
                    ? 'bg-accent-gold text-neutral-950 shadow-md shadow-accent-gold/20 font-bold' 
                    : 'bg-white/5 hover:bg-white/10 text-neutral-300'
                }`}
                type="button"
                id={`cat-filter-${cat.id}`}
              >
                {cat.icon && <span className="text-accent-gold">{cat.icon}</span>}
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:max-w-sm">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Procurar prato ou ingrediente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 hover:bg-white/10 focus:bg-neutral-900 text-xs pl-11 pr-4 py-2.5 rounded-xl border border-white/10 outline-none focus:ring-2 focus:ring-accent-gold/25 focus:border-accent-gold transition-all text-white placeholder-neutral-500"
            id="menu-search-input"
          />
        </div>
      </div>

      {/* Dynamic Highlight Banner for selected day (Removed) */}

      {/* Grid of Dishes */}
      <AnimatePresence mode="popLayout">
        {filteredItems.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            id="meals-grid"
          >
            {filteredItems.map((item) => {
              const qty = getItemQuantity(item.id);

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  className="glass rounded-2xl overflow-hidden border border-white/10 hover:border-accent-gold/40 shadow-xl transition-all flex flex-col group relative"
                  id={`item-card-${item.id}`}
                >
                  {/* Category & Badge Overlay */}
                  <div className="absolute top-3 left-3 z-10 flex gap-1.5 flex-wrap pointer-events-none">
                    <span className="bg-neutral-950/85 backdrop-blur-md text-white text-xxs uppercase tracking-widest font-bold px-2.5 py-1 rounded-lg border border-white/10">
                      {item.category}
                    </span>
                  </div>

                  {/* Food Image Wrapper */}
                  <div className="h-48 overflow-hidden relative border-b border-white/10 bg-neutral-900">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-85 pointer-events-none" />
                    
                    {/* Price Tag Overlay */}
                    <div className="absolute bottom-3 right-3 bg-neutral-950/90 text-accent-gold font-serif italic px-3 py-1.5 rounded-xl text-base border border-white/10 shadow-lg" id={`price-tag-${item.id}`}>
                      {formatPrice(item.price)}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-serif italic font-semibold text-white text-base group-hover:text-accent-gold transition-colors" id={`title-${item.id}`}>
                        {item.name}
                      </h3>
                      {item.description && (
                        <p className="text-neutral-400 text-[11px] leading-relaxed font-sans" id={`desc-${item.id}`}>
                          {item.description}
                        </p>
                      )}
                    </div>

                    {/* Interactive Action Area: Add to Cart logic */}
                    <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-4">
                      {qty > 0 ? (
                        <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl w-full p-1" id={`cart-adjuster-${item.id}`}>
                          <button
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="w-8 h-8 rounded-lg hover:bg-white/10 text-neutral-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                            type="button"
                            title="Remover uma unidade"
                          >
                            <Minus size={14} />
                          </button>
                          
                          <span className="font-mono font-bold text-white text-sm">{qty}</span>
                          
                          <button
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="w-8 h-8 rounded-lg hover:bg-white/10 text-neutral-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                            type="button"
                            title="Adicionar mais uma unidade"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => onAddToCart(item)}
                          className="w-full bg-white/5 border border-white/10 hover:border-accent-gold/50 hover:bg-accent-gold hover:text-neutral-900 font-bold py-2.5 rounded-xl text-[10px] uppercase tracking-widest text-center flex items-center justify-center gap-2 group-hover:scale-[1.01] transition-all cursor-pointer shadow-sm"
                          type="button"
                          id={`add-button-${item.id}`}
                        >
                          <Plus size={14} className="shrink-0" />
                          Adicionar ao Pedido
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <div className="text-center py-16 glass rounded-2xl px-4" id="empty-state">
            <p className="text-neutral-400 text-sm font-medium">Nenhum prato disponível ou coincide com a pesquisa.</p>
            <button 
              onClick={() => { setActiveCategory('todos'); setSearchTerm(''); }}
              className="mt-3 text-accent-gold hover:text-accent-gold-hover text-xs font-bold underline cursor-pointer"
              type="button"
            >
              Mostrar todos os itens do menu
            </button>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
