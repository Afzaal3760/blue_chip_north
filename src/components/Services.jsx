import {
  Headset,
  Layers,
  ShieldCheck,
  PhoneCall,
  Megaphone,
  Target,
  BarChart3,
  Users,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    title: 'Customer Service & Consulting',
    description: 'Professional support and expert guidance for your business.',
    icon: Headset,
  },
  {
    title: 'New Product Development',
    description: 'Turn ideas into market-ready products with expert support.',
    icon: Layers,
  },
  {
    title: 'Quality Control & Counseling',
    description: 'Ensure high standards and continuous improvement.',
    icon: ShieldCheck,
  },
  {
    title: 'Welcome Calls & Customer Relations',
    description: 'Build strong, lasting customer relationships from day one.',
    icon: PhoneCall,
  },
  {
    title: 'Marketing Management & Consulting',
    description: 'Strategic marketing solutions to grow your brand and reach.',
    icon: Megaphone,
  },
  {
    title: 'Sales & Sales Management',
    description: 'Drive revenue with a focused and results-oriented sales approach.',
    icon: Target,
  },
  {
    title: 'Business Development',
    description: 'Identify new opportunities and create sustainable business growth.',
    icon: BarChart3,
  },
  {
    title: 'Retention Specialists',
    description: 'Keep your customers engaged and loyal for long-term success.',
    icon: Users,
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white pt-12 pb-8 sm:pt-14 sm:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
            — WHAT WE DO
          </p>
          <h2 className="mt-2 text-2xl font-extrabold leading-[1.15] tracking-tight text-navy sm:text-3xl lg:text-[38px]">
            <span className="block">Business Development &amp;</span>
            <span className="block">
              Outsourcing <span className="text-primary">Services</span>
            </span>
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bc-what-card group relative flex flex-col justify-between rounded-2xl border border-dashed border-[#BFD7F9] bg-[#EAF3FE] p-5 pt-16 hover:-translate-y-1 hover:border-transparent focus-within:-translate-y-1 focus-within:border-transparent"
              >
                {/* 48px Overlapping Top-Left Icon Circle */}
                <div className="bc-what-card-icon absolute top-3 left-5 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent to-primary text-white shadow-md">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>

                <div>
                  <h3 className="text-[17px] font-bold leading-snug text-[#101b33]">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-700">
                    {service.description}
                  </p>
                </div>

                <a
                  href="#contact"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-primary"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white">
                    <ArrowRight className="h-3 w-3" />
                  </span>
                  <span>Learn More</span>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
