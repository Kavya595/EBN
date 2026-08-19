import { CheckCircle2 } from 'lucide-react';
import { getIcon } from '../lib/icons';
import Reveal from './Reveal';
import { whySection, whyPillars, whyKeyHighlights } from '../data/content';

export default function WhyChoose() {
  return (
    <section id="why-ebn" className="py-32 bg-paper overflow-hidden">
      <div className="container-lux">
        <Reveal className="section-head center">
          <p className="eyebrow justify-center">EBN INFRA Developers</p>
          <h2>{whySection.title}</h2>
          <p>{whySection.tagline}</p>
        </Reveal>

        {/* Pillars — icon card grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {whyPillars.map((r, i) => {
            const Icon = getIcon(r.icon, getIcon('Gem'));
            return (
              <Reveal
                key={r.t}
                delay={(i % 3) * 0.08}
                className="group relative p-7 rounded-2xl bg-white border border-navy/10 shadow-lux-sm hover:shadow-lux hover:-translate-y-1 transition-all duration-500 ease-lux overflow-hidden"
              >
                <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-gold/[0.06] group-hover:bg-gold/10 transition-colors duration-500" />
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy to-navy-3 flex items-center justify-center mb-5">
                    <Icon size={20} strokeWidth={1.8} className="text-gold" />
                  </div>
                  <h4 className="font-display text-navy text-[17px] mb-2">{r.t}</h4>
                  <p className="text-slate text-[14px] leading-relaxed">{r.d}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Key Highlights */}
        <Reveal className="mt-14 lg:mt-20">
          <div className="rounded-[28px] bg-navy p-8 md:p-12 relative overflow-hidden">
            <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative">
              <p className="eyebrow-gold eyebrow">Key Highlights</p>
              <h3 className="font-display text-white text-[26px] md:text-[30px] mt-2 mb-8">
                What sets EBN INFRA apart
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5">
                {whyKeyHighlights.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={18} strokeWidth={1.8} className="text-gold shrink-0 mt-0.5" />
                    <span className="text-white/85 text-[14.5px] leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
