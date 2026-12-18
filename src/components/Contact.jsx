import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'We learn about your goals',
  },
  {
    number: '02',
    title: 'We identify the support you need',
  },
  {
    number: '03',
    title: 'We outline a practical next step',
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please fill in your name, work email, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }

    setError('');
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-white py-16 sm:py-20">
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Dark Navy Rounded Form Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="rounded-[1.35rem] bg-gradient-to-br from-navy via-[#12345B] to-[#0755BD] p-6 text-white shadow-[0_24px_60px_rgba(11,23,61,0.22)] sm:p-7">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/20 text-accent">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-white">
                    Message Received
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-300">
                    Thank you for reaching out. Our team will review your message and follow up shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="bc-ripple-cta mt-6 min-h-[44px] rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-200"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Full name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className="mt-2 min-h-[44px] w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder-blue-100/60 outline-none transition-colors focus:border-sky-300 focus:bg-white/15 focus:ring-2 focus:ring-sky-300/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-200"
                    >
                      Work email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className="mt-2 min-h-[44px] w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder-blue-100/60 outline-none transition-colors focus:border-sky-300 focus:bg-white/15 focus:ring-2 focus:ring-sky-300/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-slate-200"
                    >
                      Comment for message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={2}
                      placeholder="Write here"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, message: e.target.value }))
                      }
                      className="mt-1.5 h-[76px] min-h-[76px] max-h-[76px] w-full resize-none rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-blue-100/60 outline-none transition-all duration-300 focus:border-sky-300 focus:bg-white/15 focus:ring-2 focus:ring-sky-300/20"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-rose-300" role="alert">
                      {error}
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.045, boxShadow: '0 14px 32px rgba(0,74,173,0.42)' }}
                    whileTap={{ scale: 0.96 }}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 240, damping: 16, delay: 0.35 }}
                    className="bc-ripple-cta group inline-flex min-h-[44px] items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(0,74,173,0.3)] transition-shadow duration-300 hover:shadow-[0_14px_32px_rgba(0,74,173,0.42)]"
                  >
                    <span>Submit</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="h-[2px] w-9 origin-left bg-primary sm:w-11"
              />
              <span>Contact Us</span>
            </div>
            <h2 className="mt-3 max-w-xl text-3xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-4xl lg:text-[42px]">
              Let&apos;s talk about your next move.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">Tell us what you’re working toward. We’ll help you identify where the right sales, marketing, or customer support can make a difference.</p>

            <div className="mt-6 space-y-2">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 28, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ type: 'spring', stiffness: 115, damping: 17, delay: index * 0.17 }}
                  whileHover={{ y: -4, x: 4, scale: 1.01, backgroundColor: '#EAF3FE', borderColor: '#B9D5F5', boxShadow: '0 16px 30px rgba(0, 74, 173, 0.14)', transition: { type: 'spring', stiffness: 280, damping: 20 } }}
                  className="group flex cursor-default items-center gap-4 rounded-2xl border border-slate-100 bg-[#F4F7FC] p-5 transition-colors duration-300 hover:border-[#B9D5F5] hover:bg-[#EAF3FE]"
                >
                  <motion.span
                    initial={{ scale: 0.4, rotate: -35 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 13, delay: 0.12 + index * 0.17 }}
                    whileHover={{ scale: 1.12, rotate: -8 }}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-extrabold text-white shadow-[0_4px_12px_rgba(0,74,173,0.24)] transition-colors duration-300 group-hover:bg-accent group-hover:shadow-[0_8px_20px_rgba(0,136,255,0.35)]"
                  >
                    {step.number}
                  </motion.span>
                  <p className="text-base font-bold text-navy">{step.title}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

