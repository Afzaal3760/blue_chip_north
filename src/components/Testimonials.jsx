import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Barbara',
    state: 'Texas',
    avatar: '/images/client-1.jpg',
    quote:
      'BlueChip North LLC has been a game-changer for our business. Their customer service and marketing strategies increased our brand visibility and customer loyalty.”',
  },
  {
    name: 'Roger',
    state: 'California',
    avatar: '/images/client-2.jpg',
    quote:
      'Their dedication to business development is exceptional. Their innovative approach has significantly boosted our sales performance and customer retention.”',
  },
  {
    name: 'Arthur',
    state: 'Vermont',
    avatar: '/images/client-3.jpg',
    quote:
      '‘A truly exceptional experience. Their welcome calls, customer relations, and tailored strategies helped us unlock our business’s full potential.”',
  },
  {
    name: 'Elena',
    state: 'Florida',
    avatar: '/images/client-4.jpg',
    quote:
      'Working with BlueChip North transformed our outbound sales pipeline. Their team is responsive, strategic, and consistently delivers measurable growth.”',
  },
  {
    name: 'Marcus',
    state: 'New York',
    avatar: '/images/client-5.jpg',
    quote:
      'Their quality control and customer retention specialists helped us reduce churn and elevate our client onboarding experience from day one.”',
  },
  {
    name: 'Richard',
    state: 'Illinois',
    avatar: '/images/client-6.jpg',
    quote:
      'Mike and his team bring unmatched leadership and practical marketing execution. We saw stronger customer engagement within the first quarter.”',
  },
];

const marqueeItems = [...testimonials, ...testimonials];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#F4F7FC] pt-20 pb-28 sm:pt-24 sm:pb-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
            — TESTIMONIALS
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            What Our Clients <span className="text-primary">Say</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy/75 sm:text-[17px]">
            Real feedback from businesses that have grown and succeeded with BlueChip North LLC.
          </p>
        </motion.div>
      </div>

      {/* Auto-Scrolling Marquee (Pauses on Hover) */}
      <div className="relative mt-12 w-full">
        <div className="animate-testimonial-scroll flex w-max gap-6 px-4">
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="flex w-[320px] shrink-0 flex-col justify-between rounded-2xl border-b-[6px] border-primary bg-gradient-to-b from-white to-[#F4F8FF] p-7 shadow-[0_12px_35px_rgba(11,23,61,0.08)] transition-transform duration-200 hover:-translate-y-1 sm:w-[370px]"
            >
              <div>
                {/* Bright Blue Quote Icon */}
                <div className="text-4xl font-black leading-none text-accent select-none">
                  &ldquo;
                </div>

                <p className="mt-3 text-[15px] leading-relaxed text-navy/85">
                  {item.quote}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-200/80 pt-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="h-12 w-12 shrink-0 rounded-full object-cover object-top shadow-sm"
                    />
                    <div>
                      <p className="text-sm font-bold text-navy">{item.name}</p>
                      <p className="text-xs font-medium text-navy/60">{item.state}</p>
                    </div>
                  </div>

                  <span className="h-7 w-px bg-slate-200" aria-hidden="true" />

                  <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Bottom Wave */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-0 w-full leading-none">
        <img
          src="/images/testimonials-wave.png"
          alt=""
          aria-hidden="true"
          className="block h-auto w-full object-cover object-bottom"
        />
      </div>
    </section>
  );
}
