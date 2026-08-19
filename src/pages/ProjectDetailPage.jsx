import { useParams, Link } from 'react-router-dom';
import { MapPin, Ruler, Download, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import Reveal from '../components/Reveal';
import { projects } from '../data/content';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="pt-[104px] min-h-[60vh] flex items-center justify-center">
        <div className="text-center py-24">
          <h1 className="font-display text-navy text-3xl mb-4">Project not found</h1>
          <p className="text-slate mb-6">We couldn't find the project you're looking for.</p>
          <Link to="/projects" className="btn btn-primary">
            <ArrowLeft size={16} /> Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero banner */}
      <div className="relative pt-[104px] min-h-[62vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/25" />
        </div>
        <div className="container-lux relative z-10 pb-14 pt-24">
          <Link to="/projects" className="inline-flex items-center gap-1.5 text-white/75 hover:text-white text-[13.5px] font-semibold mb-5 transition-colors">
            <ArrowLeft size={15} /> Back to Projects
          </Link>
          <span className="inline-block text-[11px] font-bold uppercase tracking-wide px-3.5 py-1.5 rounded-full bg-red text-white mb-4">
            {project.status}
          </span>
          <h1 className="font-display text-white text-[clamp(32px,5vw,56px)] leading-tight">{project.name}</h1>
          <div className="flex items-center gap-1.5 text-white/70 mt-3 text-[15px]">
            <MapPin size={16} /> {project.loc}
          </div>
        </div>
      </div>

      {/* Facts + description */}
      <section className="py-20 bg-cream">
        <div className="container-lux grid lg:grid-cols-[1.3fr_0.9fr] gap-14">
          <Reveal direction="left">
            <p className="eyebrow">About This Phase</p>
            <h2 className="text-navy text-[28px] font-display mb-5">{project.config}</h2>
            <p className="text-slate text-[16px] leading-[1.8] mb-10">{project.description}</p>

            <p className="eyebrow mb-5">Project Highlights</p>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3 mb-10">
              {project.highlights.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} strokeWidth={1.8} className="text-red shrink-0 mt-0.5" />
                  <span className="text-slate text-[14.5px] leading-snug">{item}</span>
                </div>
              ))}
            </div>

            <p className="eyebrow mb-5">Location Highlights</p>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
              {project.nearby.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <MapPin size={16} strokeWidth={1.8} className="text-red shrink-0 mt-0.5" />
                  <span className="text-slate text-[14.5px] leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Sticky fact card */}
          <Reveal direction="right">
            <div className="lg:sticky lg:top-28 bg-white rounded-[24px] border border-navy/10 shadow-lux-sm p-7">
              <div className="pb-6 border-b border-dashed border-navy/10">
                <div className="text-[11px] text-slate uppercase tracking-wide">Price</div>
                <strong className="block font-display text-[24px] text-navy font-medium mt-1">{project.price}</strong>
                <div className="flex items-center gap-2 text-[13.5px] text-slate mt-4">
                  <Ruler size={14} className="text-red shrink-0" /> {project.config}
                </div>
              </div>

              <div className="flex flex-col gap-3 mt-6">
                <Link to="/contact" className="btn btn-primary w-full justify-center">
                  Book Site Visit <ArrowRight size={16} />
                </Link>
                {project.brochure && (
                  <a href={project.brochure} download className="btn btn-ghost w-full justify-center !text-navy border border-navy/15">
                    <Download size={16} /> Download Brochure
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
