import { ChevronsRight, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const leftChecklist = [
  'Business Development',
  'Sales & Training',
  'Product Development',
];

const rightChecklist = [
  'Marketing Strategy',
  'Customer Retention',
  'Call Center Operations',
];

export default function MeetMike() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-br from-[#F4F7FC] via-[#EEF4FD] to-[#DDEAFD] pt-10 pb-14 sm:pt-12 sm:pb-16"
    >
      <div className="relative z-10 mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Overlapping Tall Oval (Pill) Photos */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative mx-auto flex w-full max-w-md items-center justify-center lg:col-span-5 lg:max-w-none"
          >
            <div className="relative h-[440px] w-full sm:h-[580px]">
              {/* Big Oval Photo (~340x560) */}
              <div className="absolute top-0 left-2 h-[370px] w-[230px] overflow-hidden rounded-full border-[8px] border-white shadow-[0_24px_60px_rgba(11,23,61,0.16)] sm:left-0 sm:h-[520px] sm:w-[320px] lg:h-[540px] lg:w-[330px]">
                <img
                  src="/images/mike-bridges.png"
                  alt="Mike Bridges, CEO of BlueChip North"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              {/* Small Overlapping Oval Photo (~260x420) */}
              <div className="absolute right-2 bottom-0 z-10 h-[280px] w-[175px] overflow-hidden rounded-full border-[8px] border-white shadow-[0_24px_60px_rgba(11,23,61,0.2)] sm:right-0 sm:h-[380px] sm:w-[240px] lg:h-[400px] lg:w-[250px]">
                <img
                  src="/images/customer-support-team.png"
                  alt="BlueChip North customer support team"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-navy/80 sm:text-sm">
              — ABOUT THE CEO
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[48px] lg:leading-[1.12]">
              Meet{' '}
              <span className="text-primary">
                Mike{' '}
                <span className="relative inline-block">
                  Bridges
                  <svg
                    viewBox="0 0 180 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute -bottom-2 left-0 h-2.5 w-full text-primary"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10C48 3 125 2 177 8"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-navy/75 sm:text-[18px]">
              A seasoned leader with 25+ years of experience in marketing and call center
              operations, Mike helps businesses unlock their full potential through strategic
              sales, marketing, and business development.
            </p>

            {/* Pale #EAF3FE rounded panel, thick blue left border, padding 28px */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="mt-7 rounded-2xl border-l-4 border-primary bg-pale p-7 shadow-sm"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-primary/20">
                <ul className="space-y-3.5 sm:pr-6">
                  {leftChecklist.map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: idx * 0.08 }}
                      whileHover={{ x: 4 }}
                      className="flex cursor-default items-center gap-2.5 text-base font-bold text-navy sm:text-[17px]"
                    >
                      <ChevronsRight className="h-5 w-5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>

                <ul className="space-y-3.5 sm:pl-6">
                  {rightChecklist.map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: (idx + 3) * 0.08 }}
                      whileHover={{ x: 4 }}
                      className="flex cursor-default items-center gap-2.5 text-base font-bold text-navy sm:text-[17px]"
                    >
                      <ChevronsRight className="h-5 w-5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <div className="mt-8">
              <a
                href="#contact"
                className="bc-ripple-cta inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(0,74,173,0.3)] transition-all hover:bg-accent hover:shadow-[0_14px_32px_rgba(0,136,255,0.4)] sm:text-base"
              >
                <span>Learn More About Mike</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
