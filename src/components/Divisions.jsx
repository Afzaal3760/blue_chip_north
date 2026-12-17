import { ArrowRight } from 'lucide-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const divisions = [
  {
    nameLine1: 'Level One',
    nameLine2: 'Media',
    logo: '/images/level-one-media-logo.png',
    description:
      'Provides creative marketing, branding, and digital media solutions to help businesses grow and connect with their audience.',
    href: '#contact',
  },
  {
    nameLine1: 'Bridge',
    nameLine2: 'Coaching 360',
    logo: '/images/bridge-coaching-360-logo.png',
    description:
      'Delivers professional coaching, training, and leadership development to unlock individual and business potential.',
    href: '#contact',
  },
];

function DivisionCard({ division, index = 0 }) {
  return (
    <motion.div
      key={division.nameLine1}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      className="flex min-h-[220px] flex-col justify-between rounded-3xl border-b-[8px] border-primary bg-white p-5 shadow-[0_24px_60px_rgba(0,0,0,0.22)] transition-transform duration-200 hover:-translate-y-1 sm:min-h-[230px] sm:p-6"
    >
      <div>
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="flex h-[68px] w-[90px] shrink-0 items-center justify-center">
            <img src={division.logo} alt={`${division.nameLine1} ${division.nameLine2}`} className="max-h-full max-w-full object-contain" />
          </div>
          <span className="h-12 w-px shrink-0 bg-primary/25" aria-hidden="true" />
          <h3 className="text-xl font-extrabold leading-[1.15] text-navy sm:text-[24px]">
            <span className="block">{division.nameLine1}</span>
            <span className="block">{division.nameLine2}</span>
          </h3>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-navy/85 sm:text-[15px]">{division.description}</p>
      </div>
      <div className="mt-5">
        <a href={division.href} className="inline-flex min-h-[44px] items-center gap-2.5 text-sm font-bold text-navy transition-opacity hover:opacity-80 sm:text-[15px]">
          <span>Learn More</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white shadow-sm"><ArrowRight className="h-4 w-4" /></span>
        </a>
      </div>
    </motion.div>
  );
}

export default function Divisions() {
  const [activeDivision, setActiveDivision] = useState(0);
  const showNextDivision = () => setActiveDivision((current) => (current + 1) % divisions.length);
  const showPreviousDivision = () => setActiveDivision((current) => (current - 1 + divisions.length) % divisions.length);

  return (
    <section
      id="divisions"
      className="relative overflow-hidden bg-navy py-14 sm:py-16"
    >
      {/* Background Photo with Bright Edges & Narrower Navy Center */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/divisions-bg.png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center brightness-110 contrast-[1.04]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, rgba(11,23,61,0.2) 0%, rgba(11,23,61,0.92) 30%, rgba(11,23,61,0.92) 70%, rgba(11,23,61,0.2) 100%)',
          }}
        />
      </div>

      {/* Pale Angled Bottom Band */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-0 w-full leading-none">
        <svg
          viewBox="0 0 1440 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block h-[110px] w-full sm:h-[160px] lg:h-[210px]"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 0L520 110H920L1440 0V160H0V0Z"
            fill="#DCEAFE"
            fillOpacity="0.85"
          />
          <path
            d="M0 32L520 128H920L1440 32V160H0V32Z"
            fill="#F4F7FC"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-pale sm:text-sm">
            — OUR DIVISIONS —
          </p>

          <h2 className="mt-3 text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-[46px]">
            <span className="block text-white">Two Specialized Divisions.</span>
            <span className="mt-1 block text-accent">
              One Powerful{' '}
              <span className="relative inline-block">
                Company.
                <svg
                  viewBox="0 0 210 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute -bottom-2 left-0 h-2.5 w-full text-accent"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10C58 3 145 2 207 8"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-[17px]">
            BlueChip North LLC operates through specialized divisions, each focused on
            delivering unique value, innovative solutions, and meaningful results.
          </p>
        </motion.div>

        <div className="mx-auto mt-8 max-w-[960px]">
          <div className="hidden gap-6 md:grid md:grid-cols-2">
            {divisions.map((division, index) => <DivisionCard key={division.nameLine1} division={division} index={index} />)}
          </div>

          <div className="md:hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeDivision}
                initial={{ opacity: 0, x: 42 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -42 }}
                transition={{ duration: 0.28, ease: 'easeInOut' }}
              >
                <DivisionCard division={divisions[activeDivision]} index={0} />
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 flex justify-end gap-3">
              <button type="button" onClick={showPreviousDivision} aria-label="Previous division" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-white/90 text-navy shadow-md transition-colors hover:bg-pale">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={showNextDivision} aria-label="Next division" className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white shadow-md transition-colors hover:bg-accent">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
