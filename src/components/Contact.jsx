import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal';
import LocationMap from './LocationMap';

const infoRows = [
  { icon: MapPin, t: 'Office Address', d: '2nd Floor, Guduru N Reddy Building, opp. Reliance Trends, Hill Colony, Phase I, Vanasthalipuram, Hyderabad, Telangana' },
  { icon: Phone, t: 'Phone', d: '99895 96862' },
  { icon: Mail, t: 'Email', d: 'balajiebn@gmail.com' },
  { icon: Clock, t: 'Business Hours', d: 'Mon – Sat, 9:30 AM – 7:00 PM' },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="py-32 bg-paper">
      <div className="container-lux">
        <Reveal className="section-head">
          <p className="eyebrow">Contact Us</p>
          <h2>Book your site visit today</h2>
          <p>Speak with our advisory team or drop by our office — we're here to help you find the right landmark.</p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-14">
          <Reveal direction="left" className="flex flex-col gap-5">
            {infoRows.map((r) => (
              <div key={r.t} className="flex gap-4 items-start p-5 bg-white rounded-2xl border border-navy/10">
                <div className="w-10 h-10 rounded-xl bg-navy flex items-center justify-center shrink-0">
                  <r.icon size={17} className="text-gold" />
                </div>
                <div>
                  <h4 className="text-[15px] text-navy font-semibold mb-0.5 font-display">{r.t}</h4>
                  <p className="text-[14px] text-slate leading-relaxed">{r.d}</p>
                </div>
              </div>
            ))}

            <LocationMap />
          </Reveal>

          <Reveal direction="right" className="bg-white border border-navy/10 rounded-3xl p-8 md:p-10 shadow-lux">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <CheckCircle2 className="text-red mb-4" size={44} />
                <h3 className="text-navy text-2xl font-display mb-2">Thank you</h3>
                <p className="text-slate text-sm max-w-xs">Our advisory team will reach out shortly to confirm your site visit.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Full Name" placeholder="Your name" required />
                  <Field label="Phone Number" placeholder="+91" required />
                </div>
                <Field label="Email Address" type="email" placeholder="you@email.com" required />
                <div>
                  <label className="text-[12.5px] font-bold uppercase tracking-wide text-navy mb-2 block">Interested Project</label>
                  <select required className="w-full border border-navy/10 rounded-xl px-4 py-3.5 bg-paper text-[14.5px] focus:outline-none focus:border-red focus:bg-white transition-colors">
                    <option value="">Select a project</option>
                    <option>EBN Pristine City</option>
                    <option>EBN Harmony Woods</option>
                    <option>EBN Rubrick</option>
                    <option>EBN Kadthal</option>
                    <option>Resale Property</option>
                  </select>
                </div>
                <div>
                  <label className="text-[12.5px] font-bold uppercase tracking-wide text-navy mb-2 block">Message</label>
                  <textarea rows={4} placeholder="Tell us about your requirement" className="w-full border border-navy/10 rounded-xl px-4 py-3.5 bg-paper text-[14.5px] focus:outline-none focus:border-red focus:bg-white transition-colors resize-none" />
                </div>
                <button type="submit" className="btn btn-primary w-full !py-4">
                  Book Your Site Visit <Send size={16} />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, ...props }) {
  return (
    <div>
      <label className="text-[12.5px] font-bold uppercase tracking-wide text-navy mb-2 block">{label}</label>
      <input
        {...props}
        className="w-full border border-navy/10 rounded-xl px-4 py-3.5 bg-paper text-[14.5px] focus:outline-none focus:border-red focus:bg-white transition-colors"
      />
    </div>
  );
}
