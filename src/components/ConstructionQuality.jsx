import { getIcon } from '../lib/icons';
import Reveal from './Reveal';
import { constructionPoints, images } from '../data/content';

export default function ConstructionQuality() {
  return (
    <section className="py-32 bg-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-15">
        <img src={images.constructionA} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy/95 to-navy" />

      <div className="container-lux relative z-10">
        <Reveal className="section-head center">
          <p className="eyebrow-gold eyebrow justify-center">Construction Excellence</p>
          <h2 className="text-white">Committed to Construction Excellence</h2>
          <p className="text-white/65">Every landmark is engineered with rigour, from foundation to final finish.</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {constructionPoints.map((c, i) => {
            const Icon = getIcon(c.icon, getIcon('Layers'));
            return (
              <Reveal key={c.t} delay={(i % 3) * 0.08} className="p-8 rounded-2xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.07] transition-colors duration-400">
                <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center mb-6">
                  <Icon size={22} strokeWidth={1.7} className="text-gold" />
                </div>
                <h4 className="text-[18px] text-white mb-2 font-display">{c.t}</h4>
                <p className="text-white/60 text-[14.5px] leading-relaxed">{c.d}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
