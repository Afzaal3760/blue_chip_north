import { Clock, Layers, Building2, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
  {
    value: '25+',
    label: 'Years of leadership experience',
    icon: Clock,
    raised: false,
    variant: 'pale',
  },
  {
    value: '08',
    label: 'Business growth services',
    icon: Layers,
    raised: true,
    variant: 'white',
  },
  {
    value: '02',
    label: 'Specialized divisions',
    icon: Building2,
    raised: false,
    variant: 'pale',
  },
  {
    value: '06',
    label: 'Areas of expertise',
    icon: Star,
    raised: true,
    variant: 'accent',
  },
];

export default function Stats() {
  return (
    <section id="stats" className="relative overflow-hidden bg-navy py-20 sm:py-24">
      {/* Subtle Background Wave Lines */}
      <svg
        viewBox="0 0 1440 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-70 sm:block"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-40 250C220 120 460 110 720 220C980 330 1220 310 1480 180"
          stroke="#93C5FD"
          strokeOpacity="0.62"
          strokeWidth="1.2"
        />
        <path
          d="M-40 290C220 160 460 150 720 260C980 370 1220 350 1480 220"
          stroke="#93C5FD"
          strokeOpacity="0.48"
          strokeWidth="1.2"
        />
        <path
          d="M-40 330C220 200 460 190 720 300C980 410 1220 390 1480 260"
          stroke="#93C5FD"
          strokeOpacity="0.36"
          strokeWidth="1.2"
        />
      </svg>
      <svg
        viewBox="0 0 390 1100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-70 sm:hidden"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M-90 235C35 150 120 175 205 238C280 294 350 295 480 220" stroke="#93C5FD" strokeOpacity=".48" strokeWidth="1.5" />
        <path d="M-95 273C30 188 115 213 200 276C275 332 345 333 475 258" stroke="#93C5FD" strokeOpacity=".36" strokeWidth="1.5" />
        <path d="M-100 311C25 226 110 251 195 314C270 370 340 371 470 296" stroke="#93C5FD" strokeOpacity=".26" strokeWidth="1.5" />
        <path d="M-100 815C20 735 110 750 205 818C292 880 360 872 480 804" stroke="#93C5FD" strokeOpacity=".34" strokeWidth="1.5" />
        <path d="M-105 853C15 773 105 788 200 856C287 918 355 910 475 842" stroke="#93C5FD" strokeOpacity=".24" strokeWidth="1.5" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1060px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-pale/80 sm:text-sm">
            — BLUECHIP NORTH AT A GLANCE
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Experience behind the growth.
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const isAccent = stat.variant === 'accent';
            const isWhite = stat.variant === 'white';

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 48, scale: 0.92, rotateX: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: 'spring', stiffness: 115, damping: 16, mass: 0.85, delay: index * 0.14 }}
                whileHover={{ y: -12, scale: 1.045, rotateX: 2, transition: { type: 'spring', stiffness: 300, damping: 18 } }}
                className={`group rounded-2xl p-6 transform-gpu transition-shadow duration-300 hover:shadow-[0_28px_60px_rgba(0,136,255,0.32)] ${
                  stat.raised ? 'lg:-mt-6' : 'lg:mt-2'
                } ${
                  isAccent
                    ? 'bg-accent text-white shadow-[0_18px_40px_rgba(0,136,255,0.35)] hover:shadow-[0_24px_50px_rgba(0,136,255,0.5)]'
                    : isWhite
                    ? 'bg-white text-navy shadow-[0_16px_38px_rgba(0,0,0,0.22)] hover:shadow-[0_24px_50px_rgba(0,136,255,0.2)]'
                    : 'bg-[#DFEDFF] text-navy shadow-[0_16px_38px_rgba(0,0,0,0.2)] hover:shadow-[0_24px_50px_rgba(0,136,255,0.22)]'
                }`}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6 ${
                    isAccent
                      ? 'bg-white text-navy'
                      : 'bg-accent text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </div>

                <p
                  className={`mt-5 text-4xl font-extrabold tracking-tight ${
                    isAccent ? 'text-white' : 'text-navy'
                  }`}
                >
                  {stat.value}
                </p>

                <p
                  className={`mt-2 text-sm font-medium leading-snug ${
                    isAccent ? 'text-white/95' : 'text-navy/75'
                  }`}
                >
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

