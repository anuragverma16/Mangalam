import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

const Reveal = ({ children, delay = 0 }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
};

const values = [
  { icon: Sparkles, title: 'Thoughtful style', description: 'Pieces chosen to make everyday dressing feel special.' },
  { icon: Leaf, title: 'Quality you can trust', description: 'Careful attention to comfort, fabric and finish.' },
  { icon: Heart, title: 'Customer first', description: 'Friendly, personal help whenever you need us.' },
  { icon: ShieldCheck, title: 'Confident shopping', description: 'A straightforward experience from browsing to checkout.' },
];

export const About = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <main className="overflow-hidden bg-[#fffefa]">
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#062f25] via-[#064e3b] to-[#183d31] py-16 text-white sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute -right-28 -top-40 -z-10 h-[28rem] w-[28rem] rounded-full border border-[#e6c879]/20" />
        <div className="pointer-events-none absolute -right-12 -top-24 -z-10 h-[22rem] w-[22rem] rounded-full border border-[#e6c879]/15" />
        <motion.div
          className="container relative text-center"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.75, ease: 'easeOut' }}
        >
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#e6c879] sm:text-xs">
            A little more about us
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Style with a sense <span className="text-[#e6c879]">of belonging.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            {siteConfig.tagline}. Thoughtfully selected fashion, warm service, and pieces for the moments that matter.
          </p>
          <div className="mx-auto mt-7 h-px w-14 bg-[#e6c879]" />
        </motion.div>
      </section>

      <div className="container py-14 sm:py-16 lg:py-20">
        <section className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#a17d2d]">Our story</p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-[#064e3b] sm:text-4xl">
              A collection made for real life.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#59675d] sm:text-base">
              Mangalam is a fashion destination for women’s clothing and new arrivals. We believe great style should feel comfortable, personal, and easy to make your own.
            </p>
            <p className="mt-4 text-sm leading-7 text-[#59675d] sm:text-base">
              From timeless favorites to fresh finds, each collection is selected with care so you can discover something that feels just right for your day.
            </p>
            <Link
              to="/women"
              className="mt-7 inline-flex items-center gap-2 font-semibold text-[#064e3b] transition-colors hover:text-[#a17d2d]"
            >
              Explore the collection <ArrowRight size={17} />
            </Link>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative overflow-hidden rounded-3xl border border-[#e9e2d2] bg-gradient-to-br from-[#f7f3e8] via-white to-[#eaf1eb] p-7 shadow-[0_20px_55px_rgba(27,52,36,0.08)] sm:p-10">
              <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#064e3b] text-[#e6c879]">
                <Heart size={21} />
              </span>
              <p className="font-display text-2xl font-semibold leading-snug text-[#064e3b] sm:text-3xl">
                “Fashion should help you feel like the best version of yourself.”
              </p>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#a17d2d]">
                The Mangalam promise
              </p>
              <div className="pointer-events-none absolute -bottom-16 -right-12 h-48 w-48 rounded-full border border-[#c6a64d]/25" />
            </div>
          </Reveal>
        </section>

        <section className="mt-16 grid gap-5 md:mt-20 md:grid-cols-2 md:gap-6">
          {[
            {
              eyebrow: 'Why we are here',
              title: 'Our mission',
              description: 'To bring quality fashion within reach and help every customer find pieces that feel comfortable, beautiful, and truly their own.',
            },
            {
              eyebrow: 'Where we are going',
              title: 'Our vision',
              description: 'To grow into a much-loved fashion destination, known for thoughtful collections, dependable quality, and personal service.',
            },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 0.1}>
              <article className="h-full rounded-2xl border border-[#e9e2d2] bg-white p-6 shadow-[0_8px_28px_rgba(27,52,36,0.05)] transition-transform duration-300 hover:-translate-y-1 sm:p-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a17d2d]">{item.eyebrow}</p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#064e3b]">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-[#59675d]">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </section>

        <section className="mt-16 grid gap-4 sm:grid-cols-2 md:mt-20 md:gap-6">
          {[
            {
              title: "Women's fashion",
              description: 'Sarees, kurtis, dresses, and ethnic wear selected for your wardrobe.',
              path: '/women',
              action: 'Explore women’s styles',
            },
            {
              title: 'New arrivals',
              description: 'Discover the latest styles and fresh additions to the collection.',
              path: '/new-arrivals',
              action: 'See what’s new',
            },
          ].map((collection, index) => (
            <Reveal key={collection.title} delay={index * 0.1}>
              <Link
                to={collection.path}
                className="group flex h-full flex-col rounded-2xl border border-[#e9e2d2] bg-gradient-to-br from-[#fbf9f2] to-[#edf4ef] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a17d2d]">Explore Mangalam</p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#064e3b]">{collection.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#59675d]">{collection.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#064e3b] transition-colors group-hover:text-[#a17d2d]">
                  {collection.action} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </section>

        <section className="mt-16 md:mt-20">
          <Reveal>
            <div className="mb-8 text-center">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#a17d2d]">What guides us</p>
              <h2 className="font-display text-3xl font-semibold text-[#064e3b] sm:text-4xl">Our values</h2>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, description }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <article className="h-full rounded-2xl border border-[#e9e2d2] bg-[#fbf9f2] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#c6a64d]/60 hover:shadow-lg sm:p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e9f1eb] text-[#064e3b]">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-[#064e3b]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#59675d]">{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mt-16 overflow-hidden rounded-3xl bg-gradient-to-r from-[#064e3b] to-[#0b6048] px-6 py-9 text-white shadow-[0_18px_48px_rgba(6,78,59,0.18)] sm:px-10 sm:py-11 md:mt-20 md:flex md:items-center md:justify-between md:gap-8">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e6c879]">Come say hello</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">Find your next favorite.</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">
              Visit us in Rewa or get in touch with our team. We would love to help.
            </p>
            <div className="mt-5 space-y-2 border-t border-white/15 pt-4 text-sm text-white/75">
              <p>{siteConfig.address} · PIN {siteConfig.pincode}</p>
              <p>Every day, {siteConfig.openingTime} – {siteConfig.closingTime}</p>
              <p className="flex flex-wrap gap-x-4 gap-y-1">
                <a className="transition-colors hover:text-[#e6c879]" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                <a className="transition-colors hover:text-[#e6c879]" href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="mt-6 inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#e6c879] px-6 py-3 text-sm font-semibold text-[#173c2e] transition-colors hover:bg-white md:mt-0"
          >
            Contact us <ArrowRight size={16} />
          </Link>
        </section>
      </div>
    </main>
  );
};
