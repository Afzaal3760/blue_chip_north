import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  useEffect(() => {
    const updateActiveLink = () => {
      const marker = window.scrollY + window.innerHeight * 0.34;
      let currentLink = navLinks[0].label;

      navLinks.forEach((link) => {
        const section = document.querySelector(link.href);
        if (section && section.getBoundingClientRect().top + window.scrollY <= marker) {
          currentLink = link.label;
        }
      });

      setActiveLink(currentLink);
    };

    updateActiveLink();
    window.addEventListener('scroll', updateActiveLink, { passive: true });
    window.addEventListener('resize', updateActiveLink);
    return () => {
      window.removeEventListener('scroll', updateActiveLink);
      window.removeEventListener('resize', updateActiveLink);
    };
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex items-center justify-between rounded-[18px] border border-white/50 bg-white/60 px-5 py-2.5 shadow-[0_6px_25px_rgba(11,23,61,0.06)] backdrop-blur-md sm:px-7">
          {/* BCN Logo */}
          <a href="#home" className="flex items-center shrink-0" aria-label="BlueChip North">
            <div className="relative flex h-12 w-[70px] items-center justify-center rounded-xl bg-primary px-2 shadow-sm">
              <span className="font-serif text-[25px] font-black tracking-tighter text-white leading-none select-none">
                BCN
              </span>
              <span className="absolute inset-x-1 top-1/2 -translate-y-1/2 rounded-[1px] bg-white py-[1.5px] text-center text-[5.2px] font-extrabold uppercase tracking-[0.1em] text-primary leading-none">
                BLUECHIP NORTH
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.label;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setActiveLink(link.label)}
                  className={`relative inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-primary' : 'text-navy hover:text-primary'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      className="absolute inset-x-4 -bottom-1 h-0.5 rounded-full bg-primary"
                    />
                  )}
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#contact"
              className="bc-ripple-cta inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-accent hover:shadow-[0_8px_22px_rgba(0,136,255,0.35)]"
            >
              <span>Get In Touch</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <span className="h-5 w-px bg-slate-300/80" aria-hidden="true" />

            <div className="flex items-center gap-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-sm font-extrabold text-navy shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:shadow-lg"
              >
                in
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-sm font-extrabold text-navy shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0866FF] hover:bg-[#0866FF] hover:text-white hover:shadow-lg"
              >
                f
              </a>
            </div>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/70 text-navy transition-colors hover:bg-pale lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Left Sidebar */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.button
                type="button"
                aria-label="Close navigation menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileOpen(false)}
                className="fixed inset-0 z-[55] cursor-default bg-[#091a32]/35 backdrop-blur-[2px] lg:hidden"
              />
              <motion.aside
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                aria-label="Mobile navigation"
                className="fixed right-0 top-0 z-[60] flex h-[100dvh] w-[min(340px,88vw)] flex-col overflow-y-auto rounded-l-[26px] border-l border-white/60 bg-white p-5 shadow-[-18px_0_50px_rgba(11,23,61,0.18)] lg:hidden"
              >
                <div className="mb-5 flex items-center justify-between border-b border-slate-200/70 pb-4">
                  <a href="#home" onClick={() => setMobileOpen(false)} className="relative flex h-12 w-[70px] items-center justify-center rounded-xl bg-primary px-2 shadow-sm" aria-label="BlueChip North home">
                    <span className="font-serif text-[25px] font-black leading-none tracking-tighter text-white">BCN</span>
                    <span className="absolute inset-x-1 top-1/2 -translate-y-1/2 rounded-[1px] bg-white py-[1.5px] text-center text-[5.2px] font-extrabold uppercase leading-none tracking-[0.1em] text-primary">BLUECHIP NORTH</span>
                  </a>
                  <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu" className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-navy transition-colors hover:bg-pale">
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="flex flex-1 flex-col gap-1">
                {navLinks.map((link) => {
                  const isActive = activeLink === link.label;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => {
                        setActiveLink(link.label);
                        setMobileOpen(false);
                      }}
                      className={`flex min-h-12 items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                        isActive
                          ? 'bg-primary text-white'
                          : 'text-navy hover:bg-pale hover:text-primary'
                      }`}
                    >
                      <span>{link.label}</span>
                    </a>
                  );
                })}
                </nav>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200/70 pt-4">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="bc-ripple-cta inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-3 py-2 text-[13px] font-semibold text-white"
                >
                  <span>Get In Touch</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-sm font-extrabold text-navy shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:shadow-lg"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M5.2 3.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.4 9.5H7v11H3.4v-11Zm5.8 0h3.4V11h.05c.48-.9 1.65-1.85 3.4-1.85 3.63 0 4.3 2.39 4.3 5.5v5.85h-3.55v-5.18c0-1.24-.02-2.83-1.72-2.83-1.72 0-1.98 1.34-1.98 2.74v5.27H9.2v-11Z" /></svg>
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-sm font-extrabold text-navy shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0866FF] hover:bg-[#0866FF] hover:text-white hover:shadow-lg"
                  >
                    <span className="font-sans text-[22px] font-bold leading-none">f</span>
                  </a>
                </div>
              </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
