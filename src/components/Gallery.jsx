import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import Reveal from './Reveal';
import { images } from '../data/content';

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <section className="py-32 bg-paper">
      <div className="container-lux">
        <Reveal className="section-head center">
          <p className="eyebrow justify-center">Gallery</p>
          <h2>A closer look at EBN landmarks</h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {images.gallery.map((g, i) => (
            <Reveal
              key={g.cap}
              delay={(i % 3) * 0.08}
              direction="scale"
              className="relative rounded-2xl overflow-hidden group cursor-pointer aspect-[4/3] w-full"
              as="button"
            >
              <div onClick={() => setActive(i)} className="w-full h-full">
                <img src={g.src} alt={g.cap} className="w-full h-full object-cover transition-transform duration-700 ease-lux group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/0 to-navy/0 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white text-sm font-semibold translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 text-left">
                  {g.cap}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1200] bg-[#060c18]/92 backdrop-blur-md flex items-center justify-center p-8 md:p-16"
            onClick={() => setActive(null)}
          >
            <button className="absolute top-8 right-8 text-white" onClick={() => setActive(null)} aria-label="Close">
              <X size={30} />
            </button>
            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              src={images.gallery[active].src}
              alt={images.gallery[active].cap}
              className="max-w-3xl w-full rounded-2xl object-cover"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
