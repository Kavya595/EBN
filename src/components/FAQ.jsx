import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import Reveal from './Reveal';
import { faqs } from '../data/content';

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-32 bg-cream">
      <div className="container-lux">
        <Reveal className="section-head center">
          <p className="eyebrow justify-center">FAQ</p>
          <h2>Questions, answered</h2>
        </Reveal>

        <div className="max-w-2xl mx-auto">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.05} className="border-b border-navy/10">
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full flex items-center justify-between gap-5 py-6 text-left"
              >
                <h4 className="text-[18px] font-semibold text-navy font-body">{f.q}</h4>
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="shrink-0 text-red">
                  <Plus size={22} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="text-slate text-[15px] leading-relaxed pb-6 max-w-xl">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
