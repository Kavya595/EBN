import { useState } from 'react';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo-footer-white.png';
import { navLinks } from '../data/content';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-[#081428] text-white/70 pt-14">
      <div className="container-lux grid md:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-12 pb-10 border-b border-white/10">
        <div>
          <div className="mb-4">
            <img
              src={logo}
              alt="EBN Infra - Eco Bharat Nirman"
              className="h-14 w-auto object-contain sm:h-16"
            />
          </div>
          <p className="text-sm leading-relaxed max-w-[280px] text-white/50">
            EBN Infra is a trusted real estate developer crafting premium residential and commercial landmarks
            across Hyderabad since 2011.
          </p>
          <div className="flex gap-3 mt-6">
            {[
              { Icon: Facebook, href: 'https://www.facebook.com/ebniinfra/', label: 'Facebook' },
              { Icon: Instagram, href: 'https://www.instagram.com/p/DNXVSVcvp7h/', label: 'Instagram' },
              { Icon: Youtube, href: 'https://youtube.com/@ebninfraprojects?si=8F7eK-Yux1Fnqb7b', label: 'YouTube' },
            ].map(({ Icon, href, label }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-red hover:border-red transition-colors duration-300"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white text-sm mb-5 tracking-wide uppercase font-display">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}><Link to={l.href} className="hover:text-gold transition-colors">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm mb-5 tracking-wide uppercase font-display">Services</h4>
          <ul className="space-y-3 text-sm">
            {['Residential Development', 'Commercial Development', 'Luxury Villas', 'Construction Management'].map((s) => (
              <li key={s}><Link to="/projects" className="hover:text-gold transition-colors">{s}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm mb-5 tracking-wide uppercase font-display">Newsletter</h4>
          <p className="text-sm text-white/50">Get updates on new launches and site-visit offers.</p>
          {subscribed ? (
            <p className="text-gold text-sm mt-4">Subscribed — thank you!</p>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }}
              className="flex gap-0 mt-4 border border-white/20 rounded-full overflow-hidden p-1"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 bg-transparent border-none px-4 py-2.5 text-white text-[13.5px] focus:outline-none placeholder:text-white/40"
              />
              <button type="submit" className="bg-red text-white rounded-full px-5 py-2.5 text-[13px] font-bold">
                Join
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="container-lux flex flex-wrap justify-between items-center gap-4 py-5 text-[13px] text-white/40">
        <p>© {new Date().getFullYear()} EBN Infra. All rights reserved.</p>
        <div>
          <a href="#" className="ml-5 hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="ml-5 hover:text-white transition-colors">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}
