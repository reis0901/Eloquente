import React from 'react';
import { MapPin, Phone, Clock, Share2, Award, Calendar } from 'lucide-react';
import { restaurantInfo } from '../data';
import { getIsOpenStatus } from '../utils';
import { motion } from 'motion/react';

export default function Header() {
  const { isOpen, scheduleMsg } = getIsOpenStatus();

  return (
    <header className="relative bg-neutral-900 text-white overflow-hidden" id="main-header">
      {/* Decorative Warm Ambient Gradient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-500/10 via-neutral-900 to-neutral-950 z-0" />

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 md:py-14 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        
        {/* Left Side: Brand Identity */}
        <div className="space-y-4 max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-accent-gold/10 border border-accent-gold/20 rounded-full text-accent-gold text-xs font-semibold tracking-wider uppercase"
          >
            <Award size={14} className="animate-pulse" />
            Experiência Gastronómica de Fusão
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-serif tracking-tight text-white" id="brand-name">
            Restaurante <span className="text-accent-gold font-bold italic">Eloquente</span>
          </h1>

          <p className="text-neutral-400 text-sm md:text-base leading-relaxed font-sans">
            Uma fusão de sabores tradicionais portugueses, petiscos autênticos de Cabo Verde e criações contemporâneas de assinatura. Faça o seu pedido de Takeaway ou reserve a sua Mesa diretamente para o nosso WhatsApp.
          </p>

          {/* Quick Info Badges */}
          <div className="flex flex-wrap gap-3 pt-2 text-sm">
            <a 
              href="https://maps.google.com/?q=Av.+dos+Combatentes+da+Grande+Guerra+18A,+2700-207+Amadora" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-3.5 py-2 text-neutral-300 transition-colors"
              id="address-badge"
            >
              <MapPin size={16} className="text-accent-gold shrink-0" />
              <span className="truncate max-w-[280px] md:max-w-none font-sans">Amadora (Av. dos Combatentes, 18A)</span>
            </a>

            <a 
              href={`tel:${restaurantInfo.phone}`}
              className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-3.5 py-2 text-neutral-300 transition-colors"
              id="phone-badge"
            >
              <Phone size={16} className="text-accent-gold shrink-0" />
              <span className="font-mono">{restaurantInfo.phone}</span>
            </a>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              onClick={() => {
                document.getElementById('reservations-anchor-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-accent-gold hover:bg-amber-400 text-neutral-950 font-sans font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-accent-gold/10 active:scale-[0.98]"
              id="header-cta-reserve"
            >
              <Calendar size={14} />
              Reservar uma Mesa
            </button>
            <button
              onClick={() => {
                document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent-gold/40 text-white font-sans font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.98]"
              id="header-cta-menu"
            >
              Ver Menu / Takeaway
            </button>
          </div>
        </div>

        {/* Right Side: Operational Status Card */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full md:w-auto glass p-6 rounded-2xl md:min-w-[320px] shadow-2xl"
          id="status-card"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
            <span className="text-neutral-400 text-xs uppercase tracking-widest font-semibold font-sans">Estado do Restaurante</span>
            <div className="flex items-center gap-2">
              <span className={`relative flex h-3 w-3`}>
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isOpen ? 'bg-emerald-400' : 'bg-accent-gold'} opacity-75`}></span>
                <span className={`relative inline-flex rounded-full h-3 w-3 ${isOpen ? 'bg-emerald-500' : 'bg-accent-gold'}`}></span>
              </span>
              <span className={`text-xs font-bold ${isOpen ? 'text-emerald-400' : 'text-accent-gold'}`}>
                {isOpen ? 'Aberto Agora' : 'Fechado (Aceitamos Encomendas)'}
              </span>
            </div>
          </div>

          <div className="space-y-3.5 text-sm my-4">
            <div className="flex items-center gap-3 text-neutral-200">
              <Clock size={16} className="text-accent-gold shrink-0" />
              <div>
                <p className="font-medium text-xs text-neutral-400 font-sans">Horário Ativo</p>
                <p className="text-neutral-200 font-medium text-xs font-mono">{scheduleMsg}</p>
              </div>
            </div>
            {!isOpen && (
              <p className="text-xxs text-accent-gold/90 leading-tight">
                * Estamos fora do horário de serviço regular, mas pode enviar o seu pedido por WhatsApp para agendamento!
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </header>
  );
}
