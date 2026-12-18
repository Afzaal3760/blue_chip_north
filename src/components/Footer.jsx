import { ChevronRight } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'FAQ', href: '#faq' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const divisionLinks = [
  { label: 'Level One Media', href: '#divisions' },
  { label: 'Bridge Coaching 360', href: '#divisions' },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-gradient-to-br from-white via-[#F7FBFF] to-[#D9EBFF] text-[#172033]">
      <svg className="pointer-events-none absolute inset-0 -z-10 h-full w-full" viewBox="0 0 1440 470" fill="none" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H300C238 52 211 69 138 78C75 85 32 108 0 145V0Z" fill="#C4E0FC" />
        <path d="M1440 350C1365 405 1260 390 1174 416C1095 440 1040 459 1005 490H1440V350Z" fill="#C4E0FC" />
        <path d="M0 430C260 453 465 420 680 438C825 450 924 472 1060 470H0V430Z" fill="#EAF5FF" />
      </svg>

      <div className="mx-auto max-w-7xl px-6 pt-12 pb-4 sm:px-8 sm:pt-14 lg:px-10">
        <div className="grid gap-7 pb-7 md:grid-cols-12 md:items-start md:gap-4 lg:pb-8">
          <div className="md:col-span-7">
            <a href="#home" className="inline-flex items-center" aria-label="BlueChip North home">
              <img src="/images/bluechip-footer-logo.png" alt="BlueChip North" className="h-[68px] w-[96px] rounded-lg object-contain" />
            </a>
            <p className="mt-3 max-w-[420px] text-sm leading-[1.45] text-[#141a24] sm:text-base">
              Your strategic partner for sales, marketing,<br className="hidden sm:block" /> and business development.
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1D3559] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#0A66C2] hover:shadow-lg"><svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M5.2 3.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.4 9.5H7v11H3.4v-11Zm5.8 0h3.4V11h.05c.48-.9 1.65-1.85 3.4-1.85 3.63 0 4.3 2.39 4.3 5.5v5.85h-3.55v-5.18c0-1.24-.02-2.83-1.72-2.83-1.72 0-1.98 1.34-1.98 2.74v5.27H9.2v-11Z" /></svg></a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1D3559] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#0866FF] hover:shadow-lg"><span className="font-sans text-[22px] font-bold leading-none">f</span></a>
              <a href="https://wa.me/" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1D3559] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#25D366] hover:shadow-lg">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.8 9.8 0 0 0-8.35 14.93L2.4 22l5.2-1.36A9.9 9.9 0 1 0 12.04 2Zm0 17.96a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.08.8.82-3-.2-.31A8.16 8.16 0 1 1 12.04 20Zm4.48-6.12c-.25-.13-1.48-.73-1.71-.81-.23-.09-.4-.13-.56.13-.17.25-.65.81-.8.98-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.24-.74-.65-1.24-1.46-1.39-1.71-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.43 1.03 2.6c.12.17 1.77 2.7 4.29 3.79.6.26 1.07.42 1.43.54.6.19 1.14.17 1.57.1.48-.07 1.48-.6 1.69-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29Z" /></svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1D3559] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-gradient-to-br hover:from-[#FEDA75] hover:via-[#D62976] hover:to-[#4F5BD5] hover:shadow-lg"><svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg></a>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-2">
            <ul className="grid grid-cols-2 gap-x-3 gap-y-0 md:grid-cols-1">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="group inline-flex min-h-[27px] items-center gap-2 text-sm text-[#172033] transition-colors duration-300 hover:text-primary sm:min-h-[27px] sm:text-base">
                    <ChevronRight className="h-4 w-4 text-primary transition-transform duration-300 ease-out group-hover:translate-x-1" strokeWidth={2.5} />
                    <span className="transition-transform duration-300 ease-out group-hover:translate-x-1">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Our divisions" className="border-l border-[#D4DFEB] pl-5 md:col-span-3 md:min-h-[145px]">
            <ul className="space-y-0">
              {divisionLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="group inline-flex min-h-[27px] items-center gap-2 text-sm text-[#172033] transition-colors duration-300 hover:text-primary sm:text-base">
                    <ChevronRight className="h-4 w-4 text-primary transition-transform duration-300 ease-out group-hover:translate-x-1" strokeWidth={2.5} />
                    <span className="transition-transform duration-300 ease-out group-hover:translate-x-1">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#C4D0DD] pt-4 text-center text-xs text-[#657184] sm:flex-row sm:text-left sm:text-sm">
          <p>Copyright © 2026 BlueChip North LLC</p>
          <a href="https://codes-inc.com/" target="_blank" rel="noreferrer" aria-label="Codesinc, designed and hosted by Codesinc"><img src="/images/codesinc-logo.png" alt="Designed and hosted by Codesinc" className="h-9 w-auto object-contain" /></a>
          <p>Powered by BlueChip North LLC</p>
        </div>
      </div>
    </footer>
  );
}
