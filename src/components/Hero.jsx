import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';
import { ArrowRight, CalendarCheck } from 'lucide-react';
import { images, stats } from '../data/content';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* background image */}
      <div className="absolute inset-0">
        <img src={images.heroSkyline} alt="Blue-hour aerial view of a premium EBN Infra residential estate at Kadthal" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1830]/85 via-[#132244]/62 to-[#2E378D]/58" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 80%)',
          }}
        />
        {/* warm golden glow — royal accent */}
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background: 'radial-gradient(ellipse 65% 55% at 84% 74%, rgba(198,160,92,0.4) 0%, transparent 65%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background: 'radial-gradient(ellipse 50% 40% at 8% 4%, rgba(220,192,138,0.28) 0%, transparent 70%)',
          }}
        />
        {/* fine gold hairline frame — regal touch */}
        <div className="absolute inset-4 md:inset-6 border border-gold/20 pointer-events-none" />
      </div>

      <div className="container-lux relative z-10 pt-32 pb-40">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="eyebrow eyebrow-gold"
          >
            EBN INFRA Developers
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(42px,6.4vw,84px)] font-normal text-white"
          >
            Turning Dreams into <em className="italic text-gold font-normal">Addresses</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white font-light"
          >
            Real estate remains one of the safest ways to grow wealth — and a clear-title, RERA-registered plot in a fast-developing corridor is where that growth compounds fastest.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.48 }}
            className="flex flex-wrap gap-2.5 mt-8"
          >
            {['Real Estate Investment', 'DTCP Approved', 'RERA Approved', 'Gated Community'].map((badge, i) => (
              <motion.span
                key={badge}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.55 + i * 0.08 }}
                className="text-[12.5px] font-semibold tracking-wide text-white bg-white/10 border border-white/20 backdrop-blur-md rounded-full px-4 py-2"
              >
                {badge}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="flex flex-wrap gap-4 mt-9"
          >
            <Link to="/contact" className="btn btn-primary">
              Book Site Visit <ArrowRight size={17} />
            </Link>
            <Link to="/contact" className="btn btn-ghost">
              <CalendarCheck size={17} /> Download Brochure
            </Link>
          </motion.div>
        </div>
      </div>

      {/* floating stats strip */}
      <div className="absolute left-0 right-0 bottom-0 z-10 bg-[#091429]/55 backdrop-blur-md border-t border-white/12">
        <div className="container-lux py-6 flex flex-wrap justify-between gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
            >
              <div className="font-display text-[34px] text-gold font-medium leading-none">
                <CountUp end={s.num} duration={2.4} enableScrollSpy scrollSpyOnce />
                {s.suffix}
              </div>
              <div className="text-[12.5px] tracking-[0.14em] uppercase text-white/60 mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
