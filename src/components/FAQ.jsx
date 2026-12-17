import { useState } from 'react';
import { Plus, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqItems = [
  {
    number: '01',
    question: 'What does BlueChip North do?',
    answer:
      'BlueChip North LLC provides strategic sales, marketing, customer service, and business development solutions designed to help companies grow, scale, and retain customers.',
  },
  {
    number: '02',
    question: 'Can I get help with just one area of my business?',
    answer: 'Yes. Tell us where you need support, and we can discuss a scope focused on that area.',
  },
  {
    number: '03',
    question: 'Can you help with customer onboarding and retention?',
    answer:
      'Yes. Our Welcome Calls, Customer Relations, and Retention Specialists work directly with your customers to build trust from day one and improve long-term loyalty.',
  },
  {
    number: '04',
    question: 'How are your two divisions different?',
    answer:
      'Level One Media focuses on creative marketing, branding, and digital media, while Bridge Coaching 360 delivers leadership development, coaching, and team training.',
  },
  {
    number: '05',
    question: 'How do I get started?',
    answer:
      'Simply reach out through our contact form or start a conversation below. We will learn about your goals and outline a practical next step.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <section
      id="faq"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#F1F7FF] via-[#E8F2FF] to-[#DDEBFC] py-16 sm:py-20"
    >
      <svg className="pointer-events-none absolute inset-0 -z-10 h-full w-full" viewBox="0 0 1440 600" fill="none" preserveAspectRatio="none" aria-hidden="true">
        <path d="M850 -30C1110 8 1180 150 1460 185V0H850Z" fill="#B9D8FA" fillOpacity=".68" />
        <path d="M850 -18C1110 20 1180 162 1460 197" stroke="white" strokeWidth="5" strokeOpacity=".8" />
        <path d="M-30 500C250 420 350 635 720 590C1050 550 1230 400 1470 460V620H-30Z" fill="#A9D0F8" fillOpacity=".76" />
        <path d="M-30 474C250 394 350 609 720 564C1050 524 1230 374 1470 434" stroke="white" strokeWidth="5" strokeOpacity=".82" />
      </svg>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
              â€” FAQ
            </p>
            <h2 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[58px]">
              Frequently asked questions.
            </h2>

            <p className="mt-5 max-w-sm text-lg leading-relaxed text-[#455979]">What to know before working with BlueChip North.</p>

            <motion.div
              whileHover={{ y: -6, scale: 1.015, boxShadow: '0 20px 44px rgba(11,23,61,0.14)' }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              className="group mt-6 rounded-2xl bg-white p-6 shadow-[0_12px_35px_rgba(11,23,61,0.07)]"
            >
              <p className="text-base font-bold text-navy">
                Still have a question?
              </p>
              <a
                href="#contact"
                className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-primary transition-opacity hover:opacity-80"
              >
                <span>Contact our team</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Accordion */}
          <div className="space-y-3.5 pt-4 lg:col-span-8 lg:pt-8">
            {faqItems.map((item, idx) => {
              const isOpen = openIndex === idx;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 22, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ type: 'spring', stiffness: 115, damping: 18, delay: idx * 0.09 }}
                  whileHover={{ y: -2, transition: { duration: 0.18 } }}
                  className={`overflow-hidden rounded-[1.35rem] border bg-white/80 shadow-[0_5px_18px_rgba(11,23,61,0.035)] backdrop-blur-sm transition-colors duration-300 ${isOpen ? 'border-primary' : 'border-[#dce1e8]'}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex min-h-[68px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white sm:px-6"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                          isOpen
                            ? 'bg-[#008cff] text-navy'
                            : 'bg-[#d5ebff] text-navy'
                        }`}
                      >
                        {item.number}
                      </span>
                      <span className="text-sm font-bold text-navy sm:text-base">
                        {item.question}
                      </span>
                    </div>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d5ebff] text-navy">
                      {isOpen ? (
                        <X className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pt-0 pb-5 pl-[61px] text-sm leading-relaxed text-[#5c687e] sm:pl-[61px] sm:text-base">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
