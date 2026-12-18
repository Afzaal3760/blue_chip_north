import { ArrowRight, PlayCircle, ChartNoAxesColumnIncreasing, UsersRound, Headphones, Layers3, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const miniFeatures = [
  { label: 'Grow Sales', icon: ChartNoAxesColumnIncreasing },
  { label: 'Generate Leads', icon: UsersRound },
  { label: 'Support Customers', icon: Headphones },
  { label: 'Scale Operations', icon: Layers3 },
];

const chartBars = [28, 40, 36, 56, 68, 84];

export default function Hero() {
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const videoRef = useRef(null);

  const closeOverview = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setIsOverviewOpen(false);
  };

  useEffect(() => {
    if (!isOverviewOpen) return undefined;
    const onKeyDown = (event) => { if (event.key === 'Escape') closeOverview(); };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOverviewOpen]);

  return (
    <>
    <section
      id="home"
      className="relative flex items-center overflow-hidden bg-gradient-to-br from-[#F4F7FC] via-[#EEF4FD] to-[#BFD7F9] pt-36 pb-28 sm:pt-40 sm:pb-32 lg:min-h-[760px] lg:pt-44 lg:pb-40"
    >
      {/* Right Full-Bleed Photo with Smooth Gradient Mask (Desktop) */}
      <div
        className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[58%]"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 28%, black 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 28%, black 100%)',
        }}
      >
        <img
          src="/images/hero.png"
          alt="BlueChip North customer support team"
          className="h-full w-full object-cover object-right brightness-110 contrast-[1.04]"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-7 bg-primary" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy/80 sm:text-sm">
                BLUECHIP NORTH LLC
              </p>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.35] tracking-tight text-navy sm:text-4xl lg:text-[44px] xl:text-[50px]">
              <span className="lg:whitespace-nowrap">Your Strategic Partner for</span>{' '}
              <span className="mt-3 block text-primary">
                Business{' '}
                <span className="relative inline-block">
                  Growth
                  <svg
                    viewBox="0 0 220 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute -bottom-3 left-2 h-2.5 w-[calc(100%-16px)] text-primary"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 12C58 3 150 2 217 10"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-navy/75 sm:text-[17px]">
              Sales, Marketing, and Business Development solutions that help your business grow,
              scale and retain customers.
            </p>

            {/* CTA Buttons */}
            <div className="mt-7 flex w-full max-w-[400px] flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#services"
                className="bc-ripple-cta inline-flex min-h-[58px] w-full items-center justify-center gap-2.5 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(0,74,173,0.28)] transition-all hover:bg-accent hover:shadow-[0_12px_28px_rgba(0,136,255,0.38)] sm:w-auto"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button type="button" onClick={() => setIsOverviewOpen(true)} className="inline-flex min-h-[58px] w-full items-center justify-center gap-2.5 rounded-full border border-slate-300 bg-transparent px-6 py-3.5 text-sm font-semibold text-navy transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-[#E4F0FF] hover:text-navy hover:shadow-[0_8px_20px_rgba(11,23,61,0.1)] sm:w-auto">
                <PlayCircle className="h-4 w-4 text-navy" />
                <span>Watch Overview</span>
              </button>
            </div>

            {/* 4 Mini Features */}
            <div className="mt-10 grid max-w-[520px] grid-cols-2 gap-y-4 sm:grid-cols-4 sm:divide-x sm:divide-slate-300/70">
              {miniFeatures.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="flex flex-col items-center justify-center px-1.5 text-center"
                >
                  <Icon className="h-5 w-5 text-primary" strokeWidth={1.8} />
                  <span className="mt-2 text-xs font-medium text-navy/85">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Mobile Photo + Floating Growth Card */}
          <div className="relative lg:col-span-5 lg:min-h-[420px]">
            {/* Mobile / Tablet Photo */}
            {/* Floating Growth Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: [0, -10, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.2 },
                y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="mt-4 mx-auto hidden w-68 sm:w-72 lg:mt-2 lg:-ml-20 lg:mr-auto lg:block xl:-ml-24"
            >
              <img
                src="/images/growth-card.png"
                alt="Business Growth +76%"
                className="w-full h-auto rounded-2xl shadow-[0_18px_45px_rgba(11,23,61,0.12)]"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Pale Wave at Hero Bottom */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-20 w-full leading-none">
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block h-[56px] w-full sm:h-[72px] lg:h-[90px]"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 18C320 74 680 82 1040 42C1220 22 1340 16 1440 28V90H0V18Z"
            fill="#C7DDFB"
            fillOpacity="0.65"
          />
          <path
            d="M0 36C340 82 700 84 1060 48C1235 30 1350 26 1440 38V90H0V36Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
      <AnimatePresence>
      {isOverviewOpen && (
        <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md sm:p-6" role="dialog" aria-modal="true" aria-label="BlueChip North overview video" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeOverview}>
          <motion.div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/15" initial={{ opacity: 0, scale: 0.94, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 8 }} transition={{ duration: 0.22, ease: 'easeOut' }} onClick={(event) => event.stopPropagation()}>
            <button type="button" onClick={closeOverview} aria-label="Close overview video" className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><X className="h-5 w-5" /></button>
            <video ref={videoRef} src="/videos/overview.mp4" controls autoPlay playsInline className="aspect-video w-full bg-black object-contain" />
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </>
  );
}
