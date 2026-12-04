import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { ProductGrid } from '../components/product/ProductGrid';
import { Button } from '../components/common/Button';
import { getNewArrivals } from '../data/catalog';
import { categories } from '../config/siteConfig';
import { useProducts } from '../context/ProductsContext';

const homeSlides = [
  {
    src: '/img1.avif',
    alt: 'Model wearing a yellow kurta with a green dupatta',
    title: 'Everyday elegance, reimagined',
    description: 'Comfort and color for all the moments in between.',
  },
  {
    src: '/img2.webp',
    alt: 'Colorful new kurta designs on a clothing rack',
    title: 'A little color goes a long way',
    description: 'Find the styles that feel unmistakably you.',
  },
  {
    src: '/img3.webp',
    alt: "Kurta sets and women's clothing displayed in store",
    title: 'Made for your moments',
    description: 'Thoughtful details, beautiful days.',
  },
  {
    src: '/img4.avif',
    alt: 'Mangalam fashion collection',
    title: 'Discover your next favorite',
    description: 'Fresh looks, selected with care.',
  },
];

const HomeCarousel = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || isHovered || hasFocus) return undefined;

    const intervalId = window.setInterval(() => {
      setSlideDirection(1);
      setActiveSlide((current) => (current + 1) % homeSlides.length);
    }, 4600);

    return () => window.clearInterval(intervalId);
  }, [activeSlide, hasFocus, isHovered, prefersReducedMotion]);

  const showPrevious = useCallback(() => {
    setSlideDirection(-1);
    setActiveSlide((current) => (current - 1 + homeSlides.length) % homeSlides.length);
  }, []);
  const showNext = useCallback(() => {
    setSlideDirection(1);
    setActiveSlide((current) => (current + 1) % homeSlides.length);
  }, []);

  const slideVariants = {
    enter: (direction) => ({
      opacity: 0,
      x: prefersReducedMotion ? 0 : direction * 56,
      scale: prefersReducedMotion ? 1 : 0.985,
    }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (direction) => ({
      opacity: 0,
      x: prefersReducedMotion ? 0 : direction * -56,
      scale: prefersReducedMotion ? 1 : 0.985,
    }),
  };

  return (
    <div
      className="container pb-8 pt-4 sm:pb-10 sm:pt-7"
      role="region"
      aria-label="Featured fashion images"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocus(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') showPrevious();
        if (event.key === 'ArrowRight') showNext();
      }}
    >
      <div className="relative h-[510px] overflow-hidden rounded-2xl bg-[#183d31] shadow-[0_24px_70px_rgba(20,40,28,0.2)] sm:h-[550px] sm:rounded-3xl lg:h-[590px]">
        <motion.img
          key={`background-${activeSlide}`}
          src={homeSlides[activeSlide].src}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-45 blur-3xl"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.18 }}
          animate={{ opacity: 0.45, scale: 1.1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#183b2c]/60 via-[#354a34]/45 to-[#4a5034]/65" />

        <AnimatePresence initial={false} custom={slideDirection} mode="sync">
          <motion.div
            key={activeSlide}
            custom={slideDirection}
            variants={slideVariants}
            initial={prefersReducedMotion ? false : 'enter'}
            animate="center"
            exit="exit"
            transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
            drag={prefersReducedMotion ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(_event, info) => {
              if (info.offset.x < -70) showNext();
              if (info.offset.x > 70) showPrevious();
            }}
            className="absolute inset-0 grid grid-rows-[minmax(0,1fr)_auto] items-center gap-3 px-11 pb-5 pt-4 sm:px-16 sm:pb-7 lg:grid-cols-[1.25fr_0.75fr] lg:grid-rows-1 lg:gap-8 lg:px-20 lg:py-10"
          >
            <motion.div
              className="relative mx-auto h-full min-h-0 w-full max-w-[560px] overflow-hidden rounded-xl border border-white/50 bg-[#f7f3e8] shadow-[0_20px_55px_rgba(0,0,0,0.28)] sm:rounded-2xl lg:max-w-none"
              initial={prefersReducedMotion ? false : { y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.7, delay: prefersReducedMotion ? 0 : 0.08 }}
            >
              <img
                src={homeSlides[activeSlide].src}
                alt={homeSlides[activeSlide].alt}
                className="h-full w-full select-none object-contain"
                draggable="false"
              />
            </motion.div>
            <motion.div
              className="relative z-10 rounded-xl border border-[#e9dfc2] bg-[#fbf8ee]/95 px-4 py-3 text-center shadow-lg backdrop-blur-sm sm:rounded-2xl sm:px-6 sm:py-5 lg:px-8 lg:py-9 lg:text-left"
              initial={prefersReducedMotion ? false : { y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.65, delay: prefersReducedMotion ? 0 : 0.18 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`caption-${activeSlide}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
                >
                  <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#a17d2d] sm:text-[10px]">
                    The Mangalam edit
                  </p>
                  <h2 className="mt-1 font-display text-xl font-semibold leading-tight text-[#064e3b] sm:text-2xl lg:mt-3 lg:text-4xl">
                    {homeSlides[activeSlide].title}
                  </h2>
                  <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-[#59675d] sm:text-sm lg:mx-0 lg:mt-3 lg:text-base">
                    {homeSlides[activeSlide].description}
                  </p>
                </motion.div>
              </AnimatePresence>
              <Link
                to="/new-arrivals"
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#064e3b] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#043d2e] focus-visible:outline-[#064e3b] sm:mt-4 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                Explore new arrivals <ArrowRight size={15} />
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={showPrevious}
          aria-label="Show previous image"
          className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white backdrop-blur transition hover:bg-black/55 focus-visible:outline-white sm:left-5 sm:h-12 sm:w-12"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          onClick={showNext}
          aria-label="Show next image"
          className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white backdrop-blur transition hover:bg-black/55 focus-visible:outline-white sm:right-5 sm:h-12 sm:w-12"
        >
          <ChevronRight size={22} />
        </button>

      </div>

      <div className="mt-4 flex justify-center gap-2" role="group" aria-label="Choose a slide">
        {homeSlides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => {
              setSlideDirection(index >= activeSlide ? 1 : -1);
              setActiveSlide(index);
            }}
            aria-label={`Show image ${index + 1}`}
            aria-current={index === activeSlide ? 'true' : undefined}
            className={`h-2.5 rounded-full transition-all duration-500 focus-visible:outline-offset-4 ${
              index === activeSlide ? 'w-8 bg-primary' : 'w-2.5 bg-primary/30 hover:bg-primary/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const SectionTitle = ({ children, subtitle }) => (
  <div className="section-heading mb-9 text-center md:mb-11">
    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary/70">Mangalam collection</p>
    <h2 className="font-display text-3xl font-semibold text-text-primary md:text-4xl">{children}</h2>
    {subtitle && <p className="mx-auto mt-3 max-w-xl text-sm text-text-secondary md:text-base">{subtitle}</p>}
    <span className="mx-auto mt-5 block h-[2px] w-12 bg-gold" />
  </div>
);

const Reveal = ({ children, delay = 0 }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
};

export const Home = () => {
  const { products } = useProducts();
  const availableCategories = categories.filter((category) =>
    products.some((product) => product.category === category.id)
  );

  return (
  <div className="home-page bg-bg-primary">
    <HomeCarousel />

    {availableCategories.length > 0 && (
      <section className="container section-spacing">
        <Reveal>
          <SectionTitle subtitle="Browse women's fashion and the latest arrivals.">Collections</SectionTitle>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-7">
            {availableCategories.map((category, index) => (
              <Reveal key={category.id} delay={index * 0.12}>
                <Link to={category.path}>
                  <div className="category-tile group relative aspect-[4/5] overflow-hidden rounded-2xl">
                    <div className="flex h-full flex-col justify-between rounded-2xl border border-[#e9e4d7] bg-gradient-to-br from-[#faf8f1] via-white to-[#edf3ee] p-6 transition-shadow group-hover:shadow-lg md:p-8">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d4af37]/50 text-primary"><ArrowRight size={20} /></span>
                      <div className="flex items-end justify-between gap-3">
                        <div><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary/65">Explore collection</p><span className="mt-1 block font-display text-3xl font-semibold text-text-primary md:text-4xl">{category.name}</span></div>
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white transition-transform group-hover:translate-x-1"><ArrowRight size={18} /></span>
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>
    )}

    <section className="bg-bg-secondary">
      <div className="container section-spacing">
        <Reveal>
          <SectionTitle subtitle="Fresh finds to make getting dressed feel special.">New arrivals</SectionTitle>
          <ProductGrid products={getNewArrivals(products)} columns={4} />
          <div className="mt-9 text-center">
            <Link to="/new-arrivals">
              <Button variant="outline" className="rounded-full px-7">
                View all new arrivals <ArrowRight size={16} className="ml-2" />
              </Button>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  </div>
  );
};
