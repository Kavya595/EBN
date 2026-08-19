import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Ruler, Compass, LandPlot, Download } from 'lucide-react';
import Reveal from './Reveal';
import { resaleProperties } from '../data/content';

const AVAILABILITY_TAG = {
  booked: { label: 'Booked', bg: 'bg-emerald-600/85' },
  sold: { label: 'Sold', bg: 'bg-red/85' },
};

export default function ResaleProperties() {
  return (
    <section id="resale-properties" className="py-32 bg-paper">
      <div className="container-lux">
        <Reveal className="section-head">
          <p className="eyebrow">Resale Properties</p>
          <h2>Verified resale plots, ready for you</h2>
          <p>
            Own a title-verified EBN plot sooner. Every resale listing is inspected and documented
            by our advisory team before it reaches you.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {resaleProperties.map((p, i) => {
            const tag = AVAILABILITY_TAG[p.availability];
            return (
              <Reveal
                key={p.name}
                delay={(i % 3) * 0.1}
                className="group bg-white rounded-[22px] overflow-hidden border border-navy/10 shadow-lux-sm hover:-translate-y-2.5 hover:shadow-lux transition-all duration-500 ease-lux"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <motion.img
                    src={p.image}
                    alt={p.name}
                    className={`absolute inset-0 w-full h-full object-cover transition-[filter] duration-500 ${
                      tag ? 'group-hover:blur-sm' : ''
                    }`}
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <span className="absolute top-4 left-4 text-[11px] font-bold uppercase tracking-wide px-3.5 py-1.5 rounded-full bg-royal text-white">
                    {p.status}
                  </span>

                  {tag && (
                    <div
                      className={`absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${tag.bg}`}
                    >
                      <span className="text-white text-[22px] font-display font-bold tracking-[0.15em] uppercase">
                        {tag.label}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-1.5 text-[12.5px] text-slate mb-2">
                    <MapPin size={13} /> {p.loc}
                  </div>
                  <h3 className="text-[20px] text-navy mb-1 font-display leading-snug">{p.name}</h3>
                  <p className="text-[13px] text-slate mb-4">{p.config}</p>

                  {(p.area || p.facing || p.plotNo) && (
                    <div className="grid grid-cols-2 gap-3 border-t border-dashed border-navy/10 pt-4">
                      {p.area && (
                        <div className="flex items-center gap-2 text-[12.5px] text-slate">
                          <Ruler size={14} className="text-red shrink-0" /> {p.area}
                        </div>
                      )}
                      {p.facing && (
                        <div className="flex items-center gap-2 text-[12.5px] text-slate">
                          <Compass size={14} className="text-red shrink-0" /> {p.facing}
                        </div>
                      )}
                      {p.plotNo && (
                        <div className="flex items-center gap-2 text-[12.5px] text-slate col-span-2">
                          <LandPlot size={14} className="text-red shrink-0" /> {p.plotNo}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-5 border-t border-dashed border-navy/10 pt-4">
                    <div>
                      <div className="text-[11px] text-slate uppercase tracking-wide">Resale Price</div>
                      <strong className="block font-display text-[18px] text-navy font-medium mt-1">{p.price}</strong>
                    </div>
                    <div className="flex items-center gap-2">
                      {p.brochure && (
                        <a
                          href={p.brochure}
                          download
                          aria-label={`Download ${p.name} brochure`}
                          className="p-2.5 rounded-full border border-navy/15 text-navy hover:bg-navy hover:text-white transition-colors"
                        >
                          <Download size={15} />
                        </a>
                      )}
                      <Link
                        to="/contact"
                        className="flex items-center gap-1.5 text-[13px] font-bold text-red hover:gap-2.5 transition-all py-2.5 px-4 border border-red/30 rounded-full"
                      >
                        Enquire <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
