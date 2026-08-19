import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { navLinks } from '../data/content';
import logo from '../assets/logo-mark.png';

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const isActive = (href) => {
    const [path, hash] = href.split('#');
    const targetPath = path || '/';
    if (targetPath !== location.pathname) return false;
    return hash ? location.hash === `#${hash}` : !location.hash;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[900] bg-white/95 backdrop-blur-xl shadow-[0_1px_0_rgba(11,30,61,0.1),0_20px_40px_-30px_rgba(11,30,61,0.3)] transition-all duration-500 ease-lux ${
        solid ? 'py-3' : 'py-5'
      }`}
    >
      <div className="container-lux flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="EBN Infra - Eco Bharat Nirman logo"
            className="h-14 w-auto object-contain sm:h-16 md:h-[4.5rem] lg:h-20 transition-all duration-400"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              className={`relative text-sm font-semibold tracking-wide py-1.5 transition-colors duration-300 group text-navy ${
                isActive(l.href) ? 'text-red' : ''
              }`}
            >
              {l.label}
              <span
                className={`absolute left-0 bottom-0 h-[1.5px] bg-red transition-all duration-400 ease-lux ${
                  isActive(l.href) ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>
          ))}
          <Link to="/#career" className="btn btn-primary !py-2.5 !px-6">
            Join Us
          </Link>
        </nav>

        <button
          className="lg:hidden p-2 rounded-lg text-navy"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-cream/95 backdrop-blur-xl border-t border-navy/10 mt-3"
          >
            <div className="container-lux flex flex-col gap-1 py-4">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  to={l.href}
                  onClick={() => setOpen(false)}
                  className="text-navy font-semibold py-3 border-b border-navy/5"
                >
                  {l.label}
                </Link>
              ))}
              <Link to="/#career" onClick={() => setOpen(false)} className="btn btn-primary mt-4 w-full">
                Join Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
