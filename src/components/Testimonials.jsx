import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import Reveal from './Reveal';
import { testimonials } from '../data/content';

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const timer = useRef(null);

  const go = (d) => {
    setDir(d);
    setIdx((v) => (v + d + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (paused) return undefined;
    timer.current = setInterval(() => go(1), 5500);
    return () => clearInterval(timer.current);
  }, [paused, idx]);

  const t = testimonials[idx];

  return (
    <section id="voices" className="py-32 bg-navy relative overflow-hidden">
      <motion.div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-gold/10 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, 20, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-red/10 blur-3xl"
        animate={{ x: [0, -24, 0], y: [0, -16, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      <div className="container-lux relative z-10">
        <Reveal className="section-head center">
          <p className="eyebrow-gold eyebrow justify-center">Our Voices</p>
          <h2 className="text-white">What our families &amp; partners say</h2>
        </Reveal>

        <Reveal direction="scale" className="max-w-2xl mx-auto">
          <div
            className="relative bg-white/[0.06] backdrop-blur-md border border-white/10 rounded-3xl p-10 md:p-14 text-center min-h-[300px] flex flex-col items-center justify-center overflow-hidden"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <motion.div
              animate={{ rotate: [0, -6, 6, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Quote className="text-gold/50 mb-4" size={36} />
            </motion.div>

            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={idx}
                custom={dir}
                initial={{ opacity: 0, x: 40 * dir }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 * dir }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-white text-lg md:text-xl leading-relaxed font-display font-normal mb-8">&ldquo;{t.q}&rdquo;</p>
                <div className="flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="w-12 h-12 rounded-full bg-gold/20 text-gold flex items-center justify-center font-display text-lg"
                  >
                    {t.n.charAt(0)}
                  </motion.div>
                  <div className="text-white font-semibold text-sm">{t.n}</div>
                  <div className="text-white/50 text-xs">{t.r}</div>
                  <div className="flex gap-0.5 text-gold mt-1">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <motion.span
                        key={s}
                        initial={{ opacity: 0, scale: 0, rotate: -90 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 0.35, delay: 0.25 + s * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <Star size={13} fill="currentColor" strokeWidth={0} />
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-6 mt-8">
            <button onClick={() => go(-1)} aria-label="Previous" className="w-11 h-11 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white/10 hover:border-gold/40 transition-colors">
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDir(i > idx ? 1 : -1); setIdx(i); }}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-400 ${i === idx ? 'w-7 bg-gold' : 'w-1.5 bg-white/25 hover:bg-white/40'}`}
                />
              ))}
            </div>
            <button onClick={() => go(1)} aria-label="Next" className="w-11 h-11 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white/10 hover:border-gold/40 transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
