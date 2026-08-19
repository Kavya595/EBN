import Reveal from './Reveal';
import founderPhoto from '../assets/founder-balaji-naik.jpg';

const founder = {
  name: 'Balaji Naik. E',
  qualification: 'M.Sc (Maths), MA (Economics), B.Ed',
  dob: '10/04/1983',
  points: [
    'Worked as a Faculty for Competitive Exams like UPSC, TSPSC, Police exams — many students settled as Govt. servants across departments.',
    'Worked as a LIC Development Officer for 9 years.',
    '12 years of work experience in different corporate real estate companies as a Sales Head.',
    'Sound knowledge in legal and land documentation.',
    "Well aware of Hyderabad's geographical area and HYDRA complaints.",
  ],
  vision: 'With an affordable price, every family — low income or BPL — should be able to own a plot.',
};

const pillars = [
  { t: 'Vision', d: 'To become one of the most trusted and preferred real estate developers by creating sustainable communities and delivering exceptional value through quality developments and customer satisfaction.' },
  { t: 'Mission', d: 'Deliver legally approved residential layouts, maintain complete transparency in every transaction, and build lasting relationships through trust and service excellence.' },
];

const values = ['Integrity', 'Transparency', 'Quality', 'Innovation', 'Customer First', 'Commitment', 'Excellence'];

export default function About() {
  return (
    <section id="about" className="py-32 bg-cream">
      <div className="container-lux">
        <Reveal className="section-head">
          <p className="eyebrow">About EBN INFRA Developers</p>
          <h2>Meet Our Founder</h2>
        </Reveal>

        {/* Founder: image + details side by side */}
        <Reveal className="grid md:grid-cols-[0.55fr_1.45fr] gap-8 md:gap-12 items-start">
          <div className="relative rounded-[28px] overflow-hidden shadow-lux aspect-[4/5]">
            <img src={founderPhoto} alt={founder.name} className="absolute inset-0 w-full h-full object-cover object-top" />
          </div>

          <div>
            <h3 className="font-display text-navy text-[28px]">{founder.name}</h3>
            <p className="text-slate text-[14.5px] mt-1.5">{founder.qualification}</p>

            <ul className="mt-5 space-y-2.5">
              {founder.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-[15px] text-slate leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  {pt}
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-xl bg-navy/[0.04] border border-navy/10 p-5">
              <div className="text-[11px] font-bold uppercase tracking-wide text-gold mb-1.5">Company Vision</div>
              <p className="text-navy text-[15.5px] leading-relaxed font-medium">{founder.vision}</p>
            </div>
          </div>
        </Reveal>

        {/* Vision & Mission */}
        <Reveal className="mt-16 md:mt-20 pt-14 border-t border-navy/10">
          <h2 className="text-[clamp(28px,3.2vw,40px)] text-navy font-normal mb-8">Vision &amp; Mission</h2>

          <div className="grid sm:grid-cols-2 gap-8">
            {pillars.map((p) => (
              <div key={p.t} className="pt-6 border-t border-navy/10">
                <h4 className="text-[20px] text-navy mb-2 font-display">{p.t}</h4>
                <p className="text-slate text-[15px] leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 mt-9">
            {values.map((v) => (
              <span key={v} className="text-xs font-semibold tracking-wide uppercase text-navy bg-paper border border-navy/10 rounded-full px-4 py-2">
                {v}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
