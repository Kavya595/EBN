import { Link } from 'react-router-dom';
import { TrendingUp, Users, HeartPulse, GraduationCap, Share2, MapPin, FileCheck2, Gift, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import { joinUs } from '../data/content';

const icons = { TrendingUp, Users, HeartPulse, GraduationCap };
const stepIcons = [Share2, MapPin, FileCheck2, Gift];

export default function JoinUs() {
  return (
    <section id="career" className="py-32 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, white 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
      <div className="container-lux relative">
        <Reveal className="section-head center">
          <p className="eyebrow justify-center !text-gold">Join Us — Referral Rewards</p>
          <h2 className="!text-white">Refer &amp; Earn with EBN Infra</h2>
          <p className="!text-white/70">{joinUs.intro}</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {joinUs.perks.map((p, i) => {
            const Icon = icons[p.icon];
            return (
              <Reveal key={p.t} delay={i * 0.08} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-colors duration-400">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-red/15 text-red mb-4">
                  {Icon && <Icon size={22} />}
                </span>
                <h3 className="text-white font-display text-[17px] mb-1.5">{p.t}</h3>
                <p className="text-white/60 text-[13.5px] leading-relaxed">{p.d}</p>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="bg-white/5 border border-white/10 rounded-[26px] p-6 md:p-10">
          <h3 className="font-display text-[24px] text-white mb-8 text-center">How It Works</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {joinUs.steps.map((s, i) => {
              const Icon = stepIcons[i];
              return (
                <div key={s.t} className="relative text-center">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gold/15 text-gold mb-4">
                    <Icon size={20} />
                  </span>
                  <h4 className="text-white font-display text-[16px] mb-1.5">{i + 1}. {s.t}</h4>
                  <p className="text-white/60 text-[13px] leading-relaxed">{s.d}</p>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center mt-10">
            <Link to="/contact" className="btn btn-primary">
              Become a Referral Partner <ArrowRight size={17} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
