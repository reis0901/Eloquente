import React, { useState } from 'react';
import { ShoppingBag, X, Send, MapPin, CreditCard, ChevronRight, User, HelpCircle, FileText, ShoppingCart, Trash2, Calendar, Users, Clock, Phone } from 'lucide-react';
import { CartItem } from '../types';
import { formatPrice } from '../utils';
import { restaurantInfo } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface CartProps {
  cart: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (itemId: string, change: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

type PaymentMethod = 'card' | 'cash';

export default function Cart({ cart, isOpen, onClose, onUpdateQuantity, onRemoveItem, onClearCart }: CartProps) {
  // Checkout form states
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cashChangeNeeded, setCashChangeNeeded] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [individualNotes, setIndividualNotes] = useState<{ [key: string]: string }>({});

  const [formErrors, setFormErrors] = useState<{ name?: string; phone?: string; time?: string }>({});

  const subtotal = cart.reduce((acc, item) => acc + (item.item.price * item.quantity), 0);
  const total = subtotal;

  const handleIndividualNoteChange = (itemId: string, val: string) => {
    setIndividualNotes(prev => ({
      ...prev,
      [itemId]: val
    }));
  };

  const handleQuantitySub = (itemId: string) => {
    onUpdateQuantity(itemId, -1);
  };

  const handleQuantityAdd = (itemId: string) => {
    onUpdateQuantity(itemId, 1);
  };

  // Compile full text message and trigger WhatsApp redirection
  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    const errors: { name?: string; phone?: string; time?: string } = {};
    if (!customerName.trim()) {
      errors.name = 'Por favor indique o seu nome.';
    }

    if (!customerPhone.trim()) {
      errors.phone = 'Por favor indique o seu número de telemóvel.';
    }
    
    if (!bookingTime) {
      errors.time = 'Indique a hora prevista de levantamento.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});

    // Compile message
    let message = '';
    
    message += `🔔 *PEDIDO TAKEAWAY - RESTAURANTE ELOQUENTE* 🔔\n\n`;
    message += `👤 *Cliente:* ${customerName.trim()}\n`;
    message += `📱 *Telemóvel:* ${customerPhone.trim()}\n`;
    message += `🥡 *Método:* Takeaway (Levantamento no Restaurante)\n`;
    message += `⏰ *Hora de Levantamento:* ${bookingTime}\n`;

    const payMethodsLabel = {
      card: 'Cartão de Crédito/Débito (Terminal)',
      cash: 'Dinheiro (Físico)'
    };
    
    message += `💳 *Método de Pagamento:* ${payMethodsLabel[paymentMethod]}\n`;
    
    if (paymentMethod === 'cash' && cashChangeNeeded.trim()) {
      message += `💵 *Troco para:* ${cashChangeNeeded.trim()}€\n`;
    }

    if (additionalNotes.trim()) {
      message += `💬 *Observações:* ${additionalNotes.trim()}\n`;
    }

    if (cart.length > 0) {
      message += `\n📋 *PRATOS SELECIONADOS NO MENU:*\n`;
      message += `------------------------------------\n`;

      cart.forEach(cartItem => {
        const itemNote = individualNotes[cartItem.item.id]?.trim();
        const itemTotal = cartItem.item.price * cartItem.quantity;
        message += `• ${cartItem.quantity}x ${cartItem.item.name} (${formatPrice(cartItem.item.price)}) = ${formatPrice(itemTotal)}\n`;
        if (itemNote) {
          message += `   └ _Nota: ${itemNote}_\n`;
        }
      });

      message += `------------------------------------\n`;
      message += `🛒 *Total Estimado:* ${formatPrice(total)}\n\n`;
    }

    message += `Por favor, confirmem o meu pedido takeaway e o tempo de confeção estimado. Muito obrigado! 🙌🏼`;

    // Process WhatsApp link redirect
    const cleanPhone = restaurantInfo.whatsapp.replace('+', '');
    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodedText}`;

    // Open WhatsApp in new tab safely
    window.open(whatsappUrl, '_blank', 'noreferrer,noopener');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay Mask */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-45"
            id="cart-overlay-mask"
          />

          {/* Cart Sidebar Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="fixed inset-y-0 right-0 max-w-full sm:max-w-md w-full bg-[#0c0c0e] shadow-2xl z-50 flex flex-col h-full border-l border-white/5 text-neutral-300"
            id="cart-drawer-container"
          >
            {/* Drawer Header */}
            <div className="bg-[#111115] text-white p-5 flex items-center justify-between border-b border-white/5">
              <div className="flex items-center gap-2.5 font-sans">
                <ShoppingCart size={20} className="text-accent-gold" />
                <h3 className="text-base font-serif italic font-bold">O Meu Pedido</h3>
                <span className="bg-accent-gold text-neutral-950 text-xxs font-extrabold px-2 py-0.5 rounded-full font-mono">
                  {cart.reduce((t, c) => t + c.quantity, 0)} items
                </span>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-xl hover:bg-white/5 text-neutral-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                type="button"
                id="cart-close-btn"
                title="Fechar carrinho"
               >
                <X size={20} />
              </button>
            </div>

            {/* Empty State vs list content */}
            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 gap-4 bg-[#0c0c0e] text-center">
                <div className="bg-white/5 w-20 h-20 rounded-full flex items-center justify-center border border-white/5">
                  <ShoppingBag size={32} className="text-neutral-600" />
                </div>
                <div>
                  <h4 className="font-serif italic font-bold text-white text-base">Carrinho Vazio</h4>
                  <p className="text-neutral-500 text-xs mt-1 font-sans">Explore o nosso menu e adicione alguns pratos saborosos.</p>
                </div>
                <button
                  onClick={onClose}
                  className="mt-2 bg-white/5 border border-white/10 hover:border-accent-gold/40 hover:bg-accent-gold hover:text-neutral-950 text-white px-5 py-2.5 rounded-xl text-xxs font-bold uppercase tracking-widest transition-all cursor-pointer"
                  type="button"
                >
                  Voltar ao Menu
                </button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto flex flex-col menu-scroll bg-[#0c0c0e]">
                
                {/* 1. Ordered Products Stack */}
                <div className="bg-[#121216] p-5 border-b border-white/5">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xxs uppercase font-extrabold tracking-widest text-neutral-400 font-sans">Itens Selecionados</span>
                    <button
                      onClick={onClearCart}
                      className="text-neutral-500 hover:text-red-400 text-xs flex items-center gap-1 transition-colors cursor-pointer font-sans"
                      type="button"
                      id="clear-cart-btn"
                    >
                      <Trash2 size={13} /> Limpar
                    </button>
                  </div>

                  <div className="space-y-4">
                    {cart.map((cartItem) => {
                      const item = cartItem.item;
                      const itemTotal = item.price * cartItem.quantity;

                      return (
                        <div key={item.id} className="border-b border-white/5 pb-4 last:border-0 last:pb-0 font-sans" id={`cart-item-${item.id}`}>
                          {/* Row 1: Image, info and price */}
                          <div className="flex gap-3">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-14 h-14 rounded-xl object-cover border border-white/10 shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div className="flex-1 min-w-0">
                              <h5 className="font-serif italic font-bold text-white text-sm leading-tight block truncate">
                                {item.name}
                              </h5>
                              <p className="text-accent-gold text-xxs font-mono mt-0.5">
                                {formatPrice(item.price)} cada
                              </p>

                              {/* Simple Quantity Adjusters under details */}
                              <div className="flex items-center gap-3.5 mt-2">
                                <div className="flex items-center bg-white/5 border border-white/10 rounded-lg p-0.5">
                                  <button
                                    onClick={() => handleQuantitySub(item.id)}
                                    className="w-6 h-6 rounded-md hover:bg-white/10 text-neutral-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer text-xs font-bold"
                                    type="button"
                                  >
                                    -
                                  </button>
                                  <span className="px-2 font-mono text-xs font-bold text-white">{cartItem.quantity}</span>
                                  <button
                                    onClick={() => handleQuantityAdd(item.id)}
                                    className="w-6 h-6 rounded-md hover:bg-white/10 text-neutral-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer text-xs font-bold"
                                    type="button"
                                  >
                                    +
                                  </button>
                                </div>

                                <button
                                  onClick={() => onRemoveItem(item.id)}
                                  className="text-neutral-500 hover:text-red-400 text-xxs cursor-pointer font-sans"
                                  type="button"
                                >
                                  Remover
                                </button>
                              </div>
                            </div>

                            <div className="text-right text-xs font-mono font-bold text-white self-start shrink-0">
                              {formatPrice(itemTotal)}
                            </div>
                          </div>

                          {/* Row 2: Customer individual notes */}
                          <div className="mt-3.5 relative">
                            <input
                              type="text"
                              value={individualNotes[item.id] || ''}
                              onChange={(e) => handleIndividualNoteChange(item.id, e.target.value)}
                              placeholder="Observação (Ex: sem picante, ao ponto...)"
                              className="w-full bg-white/5 hover:bg-white/10 focus:bg-neutral-900 border border-white/5 focus:border-accent-gold/40 outline-none text-xxs rounded-lg px-2.5 py-1.5 transition-colors placeholder:text-neutral-600 text-white font-sans"
                              id={`cart-item-note-${item.id}`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Customer Takeaway Form */}
                <form onSubmit={handleCheckout} className="p-5 flex-1 space-y-5 bg-[#0c0c0e]">
                  <span className="text-xxs uppercase font-extrabold tracking-widest text-neutral-500 font-sans block mb-1">
                    Dados de Levantamento
                  </span>

                  {/* Nome do Cliente */}
                  <div className="font-sans">
                    <label className="block text-neutral-300 text-xs font-bold mb-1.5 flex items-center gap-1">
                      <User size={13} className="text-accent-gold" />
                      Seu Nome <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Simão Reis"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className={`w-full bg-white/5 border ${formErrors.name ? 'border-red-500 ring-2 ring-red-500/10' : 'border-white/10'} outline-none text-xs rounded-xl px-4 py-2.5 focus:border-accent-gold/50 transition-all text-white placeholder-neutral-600`}
                      id="checkout-name-input"
                    />
                    {formErrors.name && (
                      <p className="text-red-400 text-xxs mt-1 font-medium">{formErrors.name}</p>
                    )}
                  </div>

                  {/* Telemóvel do Cliente */}
                  <div className="font-sans">
                    <label className="block text-neutral-300 text-xs font-bold mb-1.5 flex items-center gap-1">
                      <Phone size={13} className="text-accent-gold" />
                      Número de Telemóvel <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Ex: 912 345 678"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className={`w-full bg-white/5 border ${formErrors.phone ? 'border-red-500 ring-2 ring-red-500/10' : 'border-white/10'} outline-none text-xs rounded-xl px-4 py-2.5 focus:border-accent-gold/50 transition-all text-white placeholder-neutral-600`}
                      id="checkout-phone-input"
                    />
                    {formErrors.phone && (
                      <p className="text-red-400 text-xxs mt-1 font-medium">{formErrors.phone}</p>
                    )}
                  </div>

                  {/* Takeaway Time Choice */}
                  <div className="space-y-1.5 font-sans">
                    <label className="block text-neutral-300 text-xs font-bold flex items-center gap-1">
                      <Clock size={13} className="text-accent-gold" />
                      Hora de Levantamento <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="time"
                      required
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className={`w-full bg-white/5 border ${formErrors.time ? 'border-red-500' : 'border-white/10'} outline-none text-xs rounded-xl px-4 py-2.5 focus:border-accent-gold/50 text-white font-mono`}
                      id="takeaway-time-input"
                    />
                    {formErrors.time && (
                      <p className="text-red-400 text-xxs mt-0.5 font-medium">{formErrors.time}</p>
                    )}
                  </div>

                  {/* Payment Method Selector (Only Cash / Card) */}
                  <div className="font-sans">
                    <label className="block text-neutral-300 text-xs font-bold mb-1.5 flex items-center gap-1">
                      <CreditCard size={13} className="text-accent-gold" />
                      Método de Pagamento Preferencial
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {(['card', 'cash'] as PaymentMethod[]).map((method) => {
                        const labels = { card: 'Cartão de Débito/Crédito', cash: 'Dinheiro' };
                        const isSelected = paymentMethod === method;

                        return (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setPaymentMethod(method)}
                            className={`py-2 px-3 rounded-xl border text-xxs font-bold text-center capitalize transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-accent-gold border-accent-gold text-neutral-950 font-extrabold shadow-md shadow-accent-gold/10'
                                : 'bg-white/5 border-white/10 hover:bg-white/10 text-neutral-400'
                            }`}
                            id={`pay-method-${method}`}
                          >
                            {labels[method]}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Cash Change request input and payment specifics */}
                  {paymentMethod === 'cash' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="p-3 bg-white/5 border border-white/5 rounded-xl font-sans"
                    >
                      <label className="block text-neutral-400 text-xxs font-bold mb-1.5">
                        Precisa de troco para quanto? (Deixe vazio caso não precise)
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: troco para 50€, troco para 20€"
                        value={cashChangeNeeded}
                        onChange={(e) => setCashChangeNeeded(e.target.value)}
                        className="w-full bg-[#111115] border border-white/10 outline-none text-xs rounded-lg px-3 py-2 focus:border-accent-gold transition-all text-white placeholder-neutral-600"
                        id="cash-change-input"
                      />
                    </motion.div>
                  )}

                  {/* General order comments notes */}
                  <div className="font-sans">
                    <label className="block text-[#d0d0d4] text-xs font-bold mb-1.5 flex items-center gap-1">
                      <FileText size={13} className="text-accent-gold" />
                      Observações Adicionais (Opcional)
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: intolerâncias, observações de preparação..."
                      value={additionalNotes}
                      onChange={(e) => setAdditionalNotes(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 outline-none text-xs rounded-xl px-4 py-2.5 focus:border-accent-gold/50 transition-all text-white placeholder-neutral-600"
                      id="checkout-notes-input"
                    />
                  </div>

                  {/* Cost breakdown summary – only shown if they pre-ordered items */}
                  {cart.length > 0 && (
                    <div className="bg-[#121216] rounded-2xl p-4 space-y-2 border border-white/5 text-xs font-sans">
                      <div className="flex justify-between text-neutral-400">
                        <span>Total do Pré-pedido</span>
                        <span className="font-mono text-accent-gold font-bold text-sm">{formatPrice(total)}</span>
                      </div>
                    </div>
                  )}

                  {/* Trigger Booking directly via official WhatsApp link */}
                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-500 hover:scale-[1.01] text-white font-bold py-3.5 px-4 rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-emerald-600/10 active:scale-[0.99]"
                    id="whatsapp-checkout-btn"
                  >
                    <Send size={15} className="shrink-0" />
                    Confirmar Takeaway via WhatsApp ({formatPrice(total)})
                  </button>
                </form>

              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
