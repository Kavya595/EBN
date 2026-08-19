import Reveal from './Reveal';
import { investmentBenefits } from '../data/content';

export default function Investment() {
  return (
    <section className="py-32 bg-cream">
      <div className="container-lux">
        <Reveal className="section-head">
          <p className="eyebrow">Investment Benefits</p>
          <h2>Why an EBN address is a sound investment</h2>
        </Reveal>

        <div className="divide-y divide-navy/10 border-t border-navy/10">
          {investmentBenefits.map((it, i) => (
            <Reveal key={it.t} delay={i * 0.06} direction="left" className="flex items-center gap-8 py-7 group">
              <div className="font-display text-[15px] text-red font-semibold w-12 shrink-0">{String(i + 1).padStart(2, '0')}</div>
              <div className="flex-1">
                <h4 className="text-[19px] text-navy font-display group-hover:text-red transition-colors duration-300">{it.t}</h4>
                <p className="text-slate text-[14.5px] mt-1 leading-relaxed max-w-2xl">{it.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
