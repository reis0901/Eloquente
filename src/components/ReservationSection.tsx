import React, { useState } from 'react';
import { Calendar, Users, Clock, User, FileText, Send, Sparkles, Phone } from 'lucide-react';
import { restaurantInfo } from '../data';
import { motion } from 'motion/react';

export default function ReservationSection() {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [paxCount, setPaxCount] = useState('2');
  const [specialRequests, setSpecialRequests] = useState('');
  
  const [formErrors, setFormErrors] = useState<{ name?: string; phone?: string; date?: string; time?: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation checks
    const errors: { name?: string; phone?: string; date?: string; time?: string } = {};
    if (!customerName.trim()) {
      errors.name = 'Por favor, indique o nome para a reserva.';
    }
    if (!customerPhone.trim()) {
      errors.phone = 'Por favor, indique o número de telemóvel.';
    }
    if (!bookingDate) {
      errors.date = 'Indique a data pretendida.';
    }
    if (!bookingTime) {
      errors.time = 'Indique a hora da reserva.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});

    // Compile booking message
    let message = `🔔 *NOVA RESERVA DE MESA - RESTAURANTE ELOQUENTE* 🔔\n\n`;
    message += `👤 *Nome do Cliente:* ${customerName.trim()}\n`;
    message += `📱 *Telemóvel:* ${customerPhone.trim()}\n`;
    message += `📅 *Data da Reserva:* ${bookingDate}\n`;
    message += `⏰ *Hora da Reserva:* ${bookingTime}\n`;
    message += `👥 *Nº de Pessoas:* ${paxCount} pessoas\n`;

    if (specialRequests.trim()) {
      message += `💬 *Observações/Pedidos:* ${specialRequests.trim()}\n`;
    }

    message += `\nPor favor, confirmem se há disponibilidade para esta mesa. Muito obrigado! 🙌🏼`;

    // Process WhatsApp link redirect
    const cleanPhone = restaurantInfo.whatsapp.replace('+', '');
    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodedText}`;

    // Redirect safely
    window.open(whatsappUrl, '_blank', 'noreferrer,noopener');
    setIsSubmitted(true);
    
    // Auto-clear success state after a few seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <section className="py-16 px-4 bg-neutral-950/40 relative overflow-hidden" id="reservations-anchor-section">
      {/* Decorative Blur Ambient Lights */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-accent-gold/5 rounded-full filter blur-[100px] pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-amber-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <span className="text-xxs uppercase font-extrabold tracking-widest text-accent-gold font-sans block">
            Garantir Lugar
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-white tracking-tight">
            Marcações de <span className="font-serif italic font-bold text-accent-gold">Mesa</span>
          </h2>
          <div className="h-0.5 w-12 bg-accent-gold/40 mx-auto rounded-full" />
          <p className="text-neutral-400 text-xs md:text-sm max-w-lg mx-auto font-sans leading-relaxed">
            Reserve o seu espaço connosco em segundos. Submeta os seus detalhes e receba confirmação direta e personalizada de imediato via WhatsApp.
          </p>
        </div>

        {/* Reservation Form Container */}
        <div className="max-w-2xl mx-auto bg-[#111114] border border-white/5 rounded-2xl p-6 md:p-8 shadow-2xl relative">
          
          {isSubmitted && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-neutral-950/95 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center text-center p-6 z-20"
            >
              <div className="bg-emerald-500/10 w-14 h-14 rounded-full flex items-center justify-center mb-4 border border-emerald-500/20">
                <Sparkles size={24} className="text-emerald-400" />
              </div>
              <h4 className="font-serif italic font-bold text-white text-lg">Reserva Enviada!</h4>
              <p className="text-neutral-400 text-xs font-sans mt-2 max-w-xs">
                Redirecionámos a sua mensagem para o nosso WhatsApp. Responderemos com a confirmação em breves minutos.
              </p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="mt-6 text-xxs font-bold text-accent-gold uppercase tracking-widest hover:underline cursor-pointer"
              >
                Fazer Nova Reserva
              </button>
            </motion.div>
          )}

          <form onSubmit={handleReservationSubmit} className="space-y-5">
            
            {/* Full Name input */}
            <div className="space-y-1.5 font-sans">
              <label className="text-neutral-200 text-xs font-semibold flex items-center gap-1.5 select-none text-left">
                <User size={13} className="text-accent-gold" />
                Nome para a Reserva <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Ex: Simão Reis"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className={`w-full bg-white/5 border ${formErrors.name ? 'border-red-500 ring-2 ring-red-500/5' : 'border-white/10 hover:border-white/20'} outline-none text-xs rounded-xl px-4 py-3 focus:border-accent-gold/50 focus:bg-neutral-900 transition-all text-white placeholder-neutral-600`}
                id="direct-booking-name"
              />
              {formErrors.name && (
                <p className="text-red-400 text-xxs mt-1 font-medium">{formErrors.name}</p>
              )}
            </div>

            {/* Telemóvel input */}
            <div className="space-y-1.5 font-sans">
              <label className="text-neutral-200 text-xs font-semibold flex items-center gap-1.5 select-none text-left">
                <Phone size={13} className="text-accent-gold" />
                Número de Telemóvel <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                placeholder="Ex: 912 345 678"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className={`w-full bg-white/5 border ${formErrors.phone ? 'border-red-500 ring-2 ring-red-500/5' : 'border-white/10 hover:border-white/20'} outline-none text-xs rounded-xl px-4 py-3 focus:border-accent-gold/50 focus:bg-neutral-900 transition-all text-white placeholder-neutral-600`}
                id="direct-booking-phone"
              />
              {formErrors.phone && (
                <p className="text-red-400 text-xxs mt-1 font-medium">{formErrors.phone}</p>
              )}
            </div>

            {/* Grid with date, time and pax */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Pax Dropdown */}
              <div className="space-y-1.5 font-sans">
                <label className="text-neutral-200 text-xs font-semibold flex items-center gap-1.5 select-none text-left">
                  <Users size={13} className="text-accent-gold" />
                  Número de Pessoas <span className="text-red-500">*</span>
                </label>
                <select
                  value={paxCount}
                  onChange={(e) => setPaxCount(e.target.value)}
                  className="w-full bg-[#16161a] border border-white/10 hover:border-white/20 outline-none text-xs rounded-xl px-4 py-3 focus:border-accent-gold/50 text-white transition-all cursor-pointer"
                  id="direct-booking-pax"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20].map((num) => (
                    <option key={num} value={num} className="bg-[#121215] text-white">
                      {num} {num === 1 ? 'pessoa' : 'pessoas'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Booking Date */}
              <div className="space-y-1.5 font-sans">
                <label className="text-neutral-200 text-xs font-semibold flex items-center gap-1.5 select-none text-left">
                  <Calendar size={13} className="text-accent-gold" />
                  Dia da Reserva <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className={`w-full bg-white/5 border ${formErrors.date ? 'border-red-500' : 'border-white/10 hover:border-white/20'} outline-none text-xs rounded-xl px-4 py-3 focus:border-accent-gold/50 focus:bg-neutral-900 text-white font-mono transition-all`}
                  id="direct-booking-date"
                />
                {formErrors.date && (
                  <p className="text-red-400 text-xxs mt-1 font-medium">{formErrors.date}</p>
                )}
              </div>

              {/* Booking Time */}
              <div className="space-y-1.5 font-sans">
                <label className="text-neutral-200 text-xs font-semibold flex items-center gap-1.5 select-none text-left">
                  <Clock size={13} className="text-accent-gold" />
                  Hora Desejada <span className="text-red-500">*</span>
                </label>
                <input
                  type="time"
                  required
                  value={bookingTime}
                  onChange={(e) => setBookingTime(e.target.value)}
                  className={`w-full bg-white/5 border ${formErrors.time ? 'border-red-500' : 'border-white/10 hover:border-white/20'} outline-none text-xs rounded-xl px-4 py-3 focus:border-accent-gold/50 focus:bg-neutral-900 text-white font-mono transition-all`}
                  id="direct-booking-time"
                />
                {formErrors.time && (
                  <p className="text-red-400 text-xxs mt-1 font-medium">{formErrors.time}</p>
                )}
              </div>

            </div>

            {/* Special wishes */}
            <div className="space-y-1.5 font-sans">
              <label className="text-neutral-200 text-xs font-semibold flex items-center gap-1.5 select-none text-left">
                <FileText size={13} className="text-accent-gold" />
                Observações ou Pedidos Especiais (Opcional)
              </label>
              <textarea
                placeholder="Ex: Cadeira para bebé, intolerância ao glúten, mesa perto da janela, aniversário..."
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                rows={3}
                className="w-full bg-white/5 border border-white/10 hover:border-white/20 outline-none text-xs rounded-xl px-4 py-3 focus:border-accent-gold/50 focus:bg-neutral-900 transition-all text-white placeholder-neutral-600 resize-none font-sans"
                id="direct-booking-notes"
              />
            </div>

            {/* Submit to WhatsApp link button */}
            <button
              type="submit"
              className="w-full bg-accent-gold hover:bg-amber-400 active:scale-[0.99] text-neutral-950 font-bold py-4 px-6 rounded-xl text-xxs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-accent-gold/5 font-sans mt-2"
              id="direct-booking-submit-btn"
            >
              <Send size={14} className="shrink-0" />
              Submeter Marcação via WhatsApp
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}
