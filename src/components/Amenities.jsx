import { getIcon } from '../lib/icons';
import Reveal from './Reveal';
import { amenities, images } from '../data/content';

export default function Amenities() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={images.amenityBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-cream/93" />
      </div>
      <div className="container-lux relative z-10">
        <Reveal className="section-head center">
          <p className="eyebrow justify-center">Amenities</p>
          <h2>Everyday luxury, built in</h2>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {amenities.map((a, i) => {
            const Icon = getIcon(a.icon, getIcon('Sparkles'));
            return (
              <Reveal key={a.t} delay={(i % 5) * 0.06} direction="scale" className="group bg-white/80 backdrop-blur-sm border border-navy/10 rounded-2xl p-7 text-center hover:bg-[#7A1420] hover:border-[#7A1420] hover:-translate-y-1.5 transition-all duration-400 shadow-lux-sm">
                <div className="w-12 h-12 mx-auto rounded-full bg-navy/5 flex items-center justify-center mb-4 transition-colors duration-400 group-hover:bg-white/15">
                  <Icon size={20} strokeWidth={1.7} className="text-navy transition-colors duration-400 group-hover:text-white" />
                </div>
                <div className="text-[13.5px] font-semibold text-navy transition-colors duration-400 group-hover:text-white">{a.t}</div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
