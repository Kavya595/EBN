import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, CalendarCheck, Download } from 'lucide-react';
import Reveal from './Reveal';
import { projects } from '../data/content';

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-cream">
      <div className="container-lux">
        <Reveal className="section-head">
          <p className="eyebrow">Our Projects</p>
          <h2>Explore Our Plotted Developments</h2>
          <p>Four DTCP &amp; RERA approved ventures across Hyderabad's high-growth corridors — each engineered for long-term value.</p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 0.1} className="group bg-white rounded-[22px] overflow-hidden border border-navy/10 shadow-lux-sm hover:-translate-y-2.5 hover:shadow-lux transition-all duration-500 ease-lux">
              <div className="relative aspect-[4/3] overflow-hidden">
                <motion.img
                  src={p.image}
                  alt={p.name}
                  className="absolute inset-0 w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                />
                <span
                  className={`absolute top-4 left-4 text-[11px] font-bold uppercase tracking-wide px-3.5 py-1.5 rounded-full ${
                    p.status === 'Limited Plots' || p.status === 'New Phase Launch' ? 'bg-red text-white' : 'bg-white/92 text-navy'
                  }`}
                >
                  {p.status}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1.5 text-[12.5px] text-slate mb-2">
                  <MapPin size={13} /> {p.loc}
                </div>
                <h3 className="text-[22px] text-navy mb-1 font-display">{p.name}</h3>
                <p className="text-[13px] text-slate mb-4">{p.config}</p>
                <div className="border-t border-dashed border-navy/10 pt-4">
                  <div className="text-[11px] text-slate uppercase tracking-wide">Price</div>
                  <strong className="block font-display text-[18px] text-navy font-medium mt-1">{p.price}</strong>
                </div>
                <div className="flex items-center gap-3 mt-5">
                  <Link to={`/projects/${p.slug}`} className="flex-1 flex items-center justify-center gap-1.5 text-[13px] font-bold text-red hover:gap-2.5 transition-all py-2.5 border border-red/30 rounded-full">
                    View Details <ArrowRight size={14} />
                  </Link>
                  <Link to="/contact" aria-label="Book site visit" className="p-2.5 rounded-full bg-navy text-white hover:bg-navy-2 transition-colors">
                    <CalendarCheck size={16} />
                  </Link>
                  {p.brochure && (
                    <a
                      href={p.brochure}
                      download
                      aria-label={`Download ${p.name} brochure`}
                      className="p-2.5 rounded-full border border-navy/15 text-navy hover:bg-navy hover:text-white transition-colors"
                    >
                      <Download size={16} />
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
