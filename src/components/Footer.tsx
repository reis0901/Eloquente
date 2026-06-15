import React from 'react';
import { MapPin, Phone, Clock, Compass, Heart, ExternalLink } from 'lucide-react';
import { restaurantInfo } from '../data';

export default function Footer() {
  return (
    <footer className="bg-black/30 backdrop-blur-md text-neutral-400 py-12 px-4 border-t border-white/5 md:mt-24" id="main-footer">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Col 1: About Eloquente */}
        <div className="space-y-4">
          <h4 className="text-white font-serif font-bold text-lg flex items-center gap-2">
            Restaurante <span className="text-accent-gold italic">Eloquente</span>
          </h4>
          <p className="text-neutral-500 text-xs leading-relaxed font-sans">
            Unindo as gentes pela mesa. Criamos pratos com paixão e ingredientes locais rigorosamente escolhidos pela nossa equipa de cozinha na região da Amadora.
          </p>
          <div className="pt-2 text-xxs font-mono text-neutral-600">
            © {new Date().getFullYear()} Restaurante Eloquente. Todos os direitos reservados.
          </div>
        </div>

        {/* Col 2: Endereço & Contactos */}
        <div className="space-y-4">
          <h4 className="text-neutral-200 text-xs uppercase tracking-widest font-semibold font-sans">Onde Estamos & Contacto</h4>
          <div className="space-y-3.5 text-xs text-neutral-400">
            <a 
              href="https://maps.google.com/?q=Av.+dos+Combatentes+da+Grande+Guerra+18A,+2700-207+Amadora" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 hover:text-white transition-colors group"
            >
              <MapPin size={16} className="text-accent-gold shrink-0 mt-0.5" />
              <div className="font-sans">
                <p className="font-semibold text-neutral-300">Morada</p>
                <p className="leading-tight mt-0.5 text-neutral-400">{restaurantInfo.address}</p>
                <span className="text-xxs text-accent-gold group-hover:underline flex items-center gap-1 mt-1 font-bold">
                  Abrir no Google Maps <ExternalLink size={10} />
                </span>
              </div>
            </a>

            <div className="flex items-start gap-2.5">
              <Phone size={16} className="text-accent-gold shrink-0 mt-0.5" />
              <div className="font-sans">
                <p className="font-semibold text-neutral-300">Telemóvel / Reservas</p>
                <a href={`tel:${restaurantInfo.phone}`} className="hover:text-white hover:underline transition-colors block mt-0.5 font-mono text-neutral-400">
                  {restaurantInfo.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Col 3: Horários */}
        <div className="space-y-4">
          <h4 className="text-neutral-200 text-xs uppercase tracking-widest font-bold flex items-center gap-1.5 font-sans">
            <Clock size={14} className="text-accent-gold" />
            Horário de Funcionamento
          </h4>
          <div className="space-y-1.5 text-xs font-sans">
            <div className="flex justify-between border-b border-white/5 pb-1.5">
              <span className="text-neutral-500 font-medium">Segunda de Manhã</span>
              <span className="text-neutral-400 font-mono text-xxs">10:00 – 17:00</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-1.5">
              <span className="text-neutral-500 font-medium">Terça a Quarta</span>
              <span className="text-neutral-400 font-mono text-xxs">10:00 – 22:30</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-1.5">
              <span className="text-neutral-500 font-medium">Quinta e Sexta</span>
              <span className="text-neutral-400 font-mono text-xxs">10:00 – 23:30</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-1.5">
              <span className="text-neutral-500 font-medium">Sábado</span>
              <span className="text-neutral-400 font-mono text-xxs">10:00 – 00:00</span>
            </div>
            <div className="flex justify-between pb-1 text-accent-gold font-semibold">
              <span>Domingo</span>
              <span className="font-mono text-xxs">10:00 – 22:30</span>
            </div>
          </div>
        </div>

      </div>

      {/* Crafted By */}
      <div className="max-w-7xl mx-auto border-t border-white/5 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xxs text-neutral-600 font-sans">
        <span className="flex items-center gap-1">
          Restaurante Eloquente <Heart size={10} className="text-red-500 fill-red-500/30 animate-pulse" /> Amadora.
        </span>
        <div className="flex gap-4">
          <a href="#main-header" className="hover:text-neutral-400 transition-colors">Voltar ao topo</a>
          <span>·</span>
          <a href="#menu-section" className="hover:text-neutral-400 transition-colors">Menu</a>
        </div>
      </div>
    </footer>
  );
}
