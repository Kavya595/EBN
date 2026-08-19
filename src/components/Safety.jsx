import { getIcon } from '../lib/icons';
import Reveal from './Reveal';
import { safetyPoints } from '../data/content';

export default function Safety() {
  return (
    <section className="py-32 bg-paper overflow-hidden">
      <div className="container-lux">
        <Reveal className="section-head center">
          <p className="eyebrow justify-center">Safety First</p>
          <h2>Safety is Our Foundation</h2>
          <p>From structural integrity to legal compliance, safety governs every decision we make.</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {safetyPoints.map((s, i) => {
            const Icon = getIcon(s.icon, getIcon('ShieldCheck'));
            return (
              <Reveal
                key={s.t}
                delay={i * 0.12}
                direction="up"
                className="group relative overflow-hidden bg-white p-8 rounded-2xl border border-navy/10 shadow-lux-sm hover:-translate-y-1.5 hover:shadow-lux transition-all duration-500 ease-lux"
              >
                <span className="pointer-events-none select-none absolute -top-3 right-4 font-display text-[76px] leading-none text-navy/[0.06] group-hover:text-red/[0.08] transition-colors duration-500">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="relative w-12 h-12 rounded-xl bg-red/10 flex items-center justify-center mb-6 group-hover:bg-red group-hover:scale-105 transition-all duration-500 ease-lux">
                  <Icon size={22} strokeWidth={1.7} className="text-red group-hover:text-white transition-colors duration-500" />
                </div>
                <h4 className="relative text-[18px] text-navy mb-2 font-display">{s.t}</h4>
                <p className="relative text-slate text-[14.5px] leading-relaxed">{s.d}</p>

                <span className="absolute left-0 bottom-0 h-[3px] w-0 bg-gradient-to-r from-red to-gold group-hover:w-full transition-all duration-500 ease-lux" />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
