import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, RefreshCcw, ShieldCheck, Truck } from 'lucide-react';
import { ProductGrid } from '../components/product/ProductGrid';
import { Button } from '../components/common/Button';
import { getFeaturedProducts, getNewArrivals, getBestSellers, getProductsOnSale } from '../data/catalog';
import { categories } from '../config/siteConfig';
import { useProducts } from '../context/ProductsContext';

const benefits = [
  { icon: Truck, title: 'Free shipping', description: 'On orders above ₹500' },
  { icon: RefreshCcw, title: 'Easy returns', description: '7-day return window' },
  { icon: BadgeCheck, title: 'Quality you can trust', description: 'Thoughtful everyday style' },
  { icon: ShieldCheck, title: 'Secure checkout', description: 'Shop with confidence' },
];

const SectionTitle = ({ children, subtitle }) => (
  <div className="section-heading mb-9 text-center md:mb-11">
    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary/70">Mangalam collection</p>
    <h2 className="font-display text-3xl font-semibold text-text-primary md:text-4xl">{children}</h2>
    {subtitle && <p className="mx-auto mt-3 max-w-xl text-sm text-text-secondary md:text-base">{subtitle}</p>}
    <span className="mx-auto mt-5 block h-[2px] w-12 bg-gold" />
  </div>
);

const CollectionHeading = ({ title, to }) => (
  <div className="mb-6 flex items-end justify-between gap-4 md:mb-8">
    <div><p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary/65">Curated for you</p><h2 className="font-display text-2xl font-semibold text-text-primary md:text-3xl">{title}</h2></div>
    <Link to={to} className="group inline-flex shrink-0 items-center gap-2 pb-1 text-sm font-semibold text-primary">View all <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></Link>
  </div>
);

export const Home = () => {
  const { products } = useProducts();

  return (
  <div className="home-page bg-bg-primary">
    <section className="home-hero relative overflow-hidden">
      <div className="container relative z-10 grid min-h-auto grid-cols-1 items-center gap-6 py-8 md:grid-cols-[0.9fr_1.1fr] md:gap-10 md:min-h-[520px] md:py-12 lg:min-h-[620px] lg:py-16">
        <div className="max-w-xl py-4 text-white order-2 md:order-1">
          <span className="mb-3 md:mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 md:px-4 md:py-2 text-[8px] md:text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90">Mangalam · New season edit</span>
          <h1 className="mb-3 md:mb-5 font-display text-2xl md:text-4xl lg:text-6xl font-semibold leading-[1.08] text-white">Everyday style, <span className="text-[#e6c879]">beautifully</span> yours.</h1>
          <p className="mb-6 md:mb-8 max-w-lg text-sm md:text-base leading-6 md:leading-7 text-white/75 md:text-lg">Discover elegant women's fashion for every day and every special occasion.</p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-2 md:gap-3">
            <Link to="/new-arrivals" className="w-full sm:w-auto"><Button variant="secondary" size="lg" className="rounded-full px-5 md:px-7 w-full sm:w-auto text-sm md:text-base">Shop new arrivals <ArrowRight size={16} className="ml-2" /></Button></Link>
            <Link to="/offers" className="w-full sm:w-auto"><Button className="rounded-full border border-white/50 bg-white/5 px-5 md:px-7 text-white hover:bg-white hover:text-primary w-full sm:w-auto text-sm md:text-base" size="lg">Explore offers</Button></Link>
          </div>
          <div className="mt-6 md:mt-9 flex items-center gap-4 text-xs text-white/70 md:text-sm"><span className="h-px w-10 bg-[#d4af37]" />Women's Fashion Collection</div>
        </div>
        <div className="relative order-1 mx-auto flex min-h-[280px] w-full max-w-xl items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#0a5b43] via-[#073c30] to-[#092d25] p-8 text-center shadow-xl md:order-2 md:min-h-[420px] md:rounded-[2rem]">
          <div className="absolute h-56 w-56 rounded-full border border-[#e6c879]/20 md:h-80 md:w-80" />
          <div className="absolute h-40 w-40 rounded-full border border-[#e6c879]/25 md:h-64 md:w-64" />
          <div className="relative">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#e6c879]">The Mangalam edit</p>
            <p className="mt-4 font-display text-4xl font-semibold text-white md:text-6xl">Made for<br />your moments</p>
            <span className="mx-auto mt-6 block h-px w-14 bg-[#e6c879]" />
            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-white/65">Women · Kids · Everyday style</p>
          </div>
        </div>
      </div>
      <div className="hero-orb hero-orb-one" /><div className="hero-orb hero-orb-two" />
    </section>

    <section className="container section-spacing">
      <SectionTitle subtitle="Explore our curated women's fashion collection.">Find your style</SectionTitle>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 md:gap-7">
        {categories.map((category) => (
          <Link key={category.id} to={category.path}>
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
        ))}
      </div>
    </section>

    <section className="bg-bg-secondary"><div className="container section-spacing"><SectionTitle subtitle="Fresh finds to make getting dressed feel special.">Just arrived</SectionTitle><ProductGrid products={getNewArrivals(products)} columns={4} /><div className="mt-9 text-center"><Link to="/new-arrivals"><Button variant="outline" className="rounded-full px-7">View all new arrivals <ArrowRight size={16} className="ml-2" /></Button></Link></div></div></section>

    <section className="bg-bg-secondary"><div className="container section-spacing"><CollectionHeading title="Women's fashion" to="/women" /><ProductGrid products={getFeaturedProducts(products).filter((p) => p.category === 'women').slice(0, 4)} columns={4} /></div></section>
    <section className="bg-bg-secondary"><div className="container section-spacing"><SectionTitle subtitle="The pieces our customers come back for.">Best sellers</SectionTitle><ProductGrid products={getBestSellers(products)} columns={4} /></div></section>
    <section className="container section-spacing"><SectionTitle subtitle="A little more style for a little less.">Offers worth a look</SectionTitle><ProductGrid products={getProductsOnSale(products)} columns={4} /></section>

    <section className="benefit-strip py-10 md:py-12"><div className="container"><div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">{benefits.map(({ icon: Icon, title, description }) => <div key={title} className="flex items-center gap-4 lg:justify-center"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#e6c879]"><Icon size={21} strokeWidth={1.7} /></span><div><h3 className="mb-0.5 font-body text-sm font-semibold text-white">{title}</h3><p className="text-xs text-white/65">{description}</p></div></div>)}</div></div></section>

    <section className="container py-14 md:py-20"><div className="newsletter-panel mx-auto max-w-5xl rounded-3xl px-5 py-10 text-center md:px-12 md:py-14"><p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-primary/70">A note from Mangalam</p><h2 className="font-display text-3xl font-semibold text-text-primary md:text-4xl">A little style in your inbox</h2><p className="mx-auto mb-7 mt-3 max-w-lg text-sm text-text-secondary md:text-base">Get first looks at new arrivals, seasonal edits and offers picked for you.</p><form className="mx-auto flex max-w-lg flex-col gap-3 sm:flex-row" onSubmit={(e) => e.preventDefault()}><input type="email" placeholder="Your email address" aria-label="Email address" className="min-w-0 flex-1 rounded-full border border-border bg-white px-5 py-3 text-sm outline-none transition focus:border-primary" required /><Button type="submit" className="rounded-full px-7">Join the list <ArrowRight size={16} className="ml-2" /></Button></form></div></section>
  </div>
  );
};
