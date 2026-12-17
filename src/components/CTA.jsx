import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CTA() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail('');
  };

  return (
    <section className="relative z-10 bg-white px-4 pt-8 pb-0 sm:px-6 sm:pt-10">
      <div className="relative z-10 mx-auto max-w-[1200px] translate-y-[31px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="relative isolate overflow-hidden rounded-[1.35rem] bg-[#0A2342] px-5 py-10 text-center shadow-[0_18px_42px_rgba(11,23,61,0.12)] sm:px-14 sm:py-11 lg:px-24 lg:py-12"
        >
          <svg className="pointer-events-none absolute inset-0 -z-10 h-full w-full" viewBox="0 0 1200 330" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-50 0C80 25 135 110 235 139C310 161 375 122 425 93C370 174 300 218 224 198C120 170 43 98-50 75V0Z" fill="#10345D" />
            <path d="M-60 120C70 145 145 234 245 255C320 271 368 236 421 206C365 278 298 318 222 296C120 267 36 204-60 190V120Z" fill="#0D3058" />
            <path d="M-60 227C32 244 115 300 190 330H-60V227Z" fill="#10406F" />
          </svg>
          <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/3 opacity-40" style={{ backgroundImage: 'radial-gradient(#1265a6 1px, transparent 1px)', backgroundSize: '12px 12px', maskImage: 'linear-gradient(to left, black, transparent)' }} />
          <h2 className="mx-auto max-w-3xl text-2xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-3xl lg:text-[36px]">
            Let Me Help You Overshoot Your Goals in the Right Ways.
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
            Let’s find the right sales, marketing, and customer support for your goals.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-5 flex max-w-[430px] flex-col gap-2 rounded-2xl border border-white/25 bg-white/10 p-1.5 backdrop-blur-sm sm:flex-row sm:items-center sm:gap-1 sm:rounded-full"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (sent) setSent(false);
              }}
              placeholder="Work email address"
              aria-label="Work email address"
              className="min-h-[40px] flex-1 rounded-full bg-transparent px-4 py-2 text-xs text-white placeholder-slate-300 outline-none"
            />
            <button
              type="submit"
              className="bc-ripple-cta inline-flex min-h-[38px] shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-accent"
            >
              <span>{sent ? 'Conversation Started' : 'Start Conversation'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
