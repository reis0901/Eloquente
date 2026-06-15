import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

interface Review {
  author: string;
  role?: string;
  criticasCount?: string | number;
  rating: number;
  timeAgo: string;
  text: string;
  stats?: {
    comida: number;
    servico: number;
    atmosfera: number;
  };
  priceRange?: string;
}

const reviewsData: Review[] = [
  {
    author: 'Irina Pak',
    role: 'Cliente Satisfeita',
    criticasCount: '4 críticas',
    rating: 5,
    timeAgo: 'há 8 meses',
    priceRange: '15 - 20 €',
    text: 'An amazing, very beautiful, and cozy restaurant with an incredibly friendly and helpful staff/owner 😊 He personally stayed with us, explained what each dish contained, and asked about our preferences. The food was absolutely delicious — we don\'t remember the exact name, but it was a grilled pork dish, and it was fantastic!\n\nWe highly recommend this restaurant. If we are ever back here, we will definitely come again!\n\nThank you so much, Borges Neves! We wish you and your team all the best and lots of prosperity! 🌟\n\nGreetings from Czechia 🇨🇿',
    stats: {
      comida: 5,
      servico: 5,
      atmosfera: 5
    }
  },
  {
    author: 'Jimmy Lau',
    role: 'Guia local',
    criticasCount: '51 críticas',
    rating: 5,
    timeAgo: 'há 7 meses',
    priceRange: '10 - 15 €',
    text: 'Great food and very friendly boss.',
    stats: {
      comida: 5,
      servico: 5,
      atmosfera: 5
    }
  },
  {
    author: 'Tom Watters',
    role: 'Cliente Satisfeito',
    criticasCount: '11 críticas',
    rating: 5,
    timeAgo: 'há 2 meses',
    priceRange: '20 - 25 €',
    text: 'The owner, (Frederico, I hope I remember correctly) was very friendly. The food is inspired by Angolan/Portuguese/ Brazilian cooking. We had a delicious meal, Shrimp in coconut sauce, and duck with an orange reduction sauce. Both excellent. A great bottle of rosé, and for dessert, a traditional banana cake. Thanks Frederico, we will be back!',
    stats: {
      comida: 5,
      servico: 5,
      atmosfera: 5
    }
  }
];

export default function Reviews() {
  return (
    <section className="py-16 px-4 max-w-7xl mx-auto animate-fade-in" id="reviews-section">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-accent-gold text-xxs font-extrabold tracking-widest uppercase bg-accent-gold/10 px-3 py-1 rounded-full border border-accent-gold/20">
          A Opinião dos Clientes
        </span>
        <h2 className="text-3xl md:text-4xl font-serif text-white tracking-tight mt-3">
          O Que <span className="text-accent-gold italic">Dizem de Nós</span>
        </h2>
        <p className="text-neutral-400 text-sm mt-2 font-sans">
          A satisfação dos nossos clientes é o nosso maior orgulho. Veja a experiência real de quem nos visita.
        </p>
      </div>

      {/* Grid of reviews */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviewsData.map((review, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="glass p-6 rounded-2xl border border-white/5 bg-white/[0.02] flex flex-col justify-between relative overflow-hidden group hover:border-accent-gold/15 transition-all"
            id={`review-card-${idx}`}
          >
            {/* Decorative Quote Icon */}
            <div className="absolute right-4 top-4 text-white/[0.03] group-hover:text-accent-gold/[0.04] transition-colors pointer-events-none">
              <Quote size={80} className="stroke-[1.5]" />
            </div>

            <div className="space-y-4">
              {/* Header: Author Info */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-neutral-800 border border-white/10 flex items-center justify-center font-serif text-accent-gold font-bold text-sm shrink-0 uppercase">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-serif italic font-bold text-white text-sm">{review.author}</h4>
                  <div className="flex items-center gap-1.5 text-neutral-500 text-[10px] font-sans">
                    <span>{review.role || 'Cliente'}</span>
                    <span>•</span>
                    <span>{review.criticasCount}</span>
                  </div>
                </div>
              </div>

              {/* Rating Star Info */}
              <div className="flex items-center justify-between border-y border-white/5 py-2">
                <div className="flex gap-0.5" id={`review-stars-${idx}`}>
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={13} fill="currentColor" className="text-accent-gold" />
                  ))}
                </div>
                <div className="text-[10px] font-mono text-neutral-500">
                  {review.timeAgo} {review.priceRange && `| ${review.priceRange}`}
                </div>
              </div>

              {/* Review Text */}
              <div className="text-neutral-300 text-xs leading-relaxed font-sans whitespace-pre-line">
                "{review.text}"
              </div>
            </div>

            {/* Custom Metrics */}
            {review.stats && (
              <div className="mt-6 pt-4 border-t border-white/5 bg-white/[0.01] rounded-xl p-3 space-y-1.5">
                <div className="grid grid-cols-3 gap-1 text-center text-[10px] font-sans text-neutral-400">
                  <div>
                    <span className="block text-neutral-500 text-[9px] uppercase tracking-wider">Comida</span>
                    <span className="font-mono font-bold text-accent-gold text-xs">{review.stats.comida}</span>
                    <span className="text-neutral-600 text-[9px]">/5</span>
                  </div>
                  <div className="border-x border-white/5">
                    <span className="block text-neutral-500 text-[9px] uppercase tracking-wider">Serviço</span>
                    <span className="font-mono font-bold text-accent-gold text-xs">{review.stats.servico}</span>
                    <span className="text-neutral-600 text-[9px]">/5</span>
                  </div>
                  <div>
                    <span className="block text-neutral-500 text-[9px] uppercase tracking-wider">Atmosfera</span>
                    <span className="font-mono font-bold text-accent-gold text-xs">{review.stats.atmosfera}</span>
                    <span className="text-neutral-600 text-[9px]">/5</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
