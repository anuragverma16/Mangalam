import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, MessageCircle, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

const FooterLink = ({ to, children }) => (
  <Link
    to={to}
    className="text-white/80 hover:text-gold transition-colors text-sm mb-3 block"
  >
    {children}
  </Link>
);

const FooterSection = ({ title, children }) => (
  <div>
    {title && <h4 className="font-semibold text-white mb-6 font-display text-lg">{title}</h4>}
    <div className="space-y-2">{children}</div>
  </div>
);

export const Footer = () => {
  return (
    <footer className="site-footer mt-16 text-white md:mt-20">
      {/* Newsletter Section */}
      <div className="footer-newsletter py-10 md:py-12">
        <div className="container">
          <div className="max-w-md">
            <h3 className="mb-2 font-display text-2xl font-bold text-white">Newsletter</h3>
            <p className="text-white/80 text-sm mb-4">
              Subscribe to get exclusive offers and fashion tips!
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="min-w-0 flex-1 rounded-full border border-white/20 bg-white px-4 py-3 text-sm text-dark-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gold"
                required
              />
              <button
                type="submit"
                className="btn btn-secondary px-6"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <FooterSection>
            <div className="mb-4">
              <img
                src={siteConfig.logo}
                alt="Mangalam"
                className="footer-logo mb-4 h-12 w-auto opacity-90"
              />
            </div>
            <p className="text-white/80 text-sm leading-relaxed mb-4">
              Thoughtfully selected fashion for women and kids, with quality you can trust.
            </p>
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white hover:text-gold transition-colors"
            >
              <Instagram size={20} />
              <span className="text-sm">Follow Us</span>
            </a>
          </FooterSection>

          {/* Shop Links */}
          <FooterSection title="Shop">
            <FooterLink to="/women">Women</FooterLink>
            <FooterLink to="/kids">Kids</FooterLink>
            <FooterLink to="/new-arrivals">New Arrivals</FooterLink>
            <FooterLink to="/offers">Offers</FooterLink>
          </FooterSection>

          {/* Support Links */}
          <FooterSection title="Support">
            <FooterLink to="/contact">Contact Us</FooterLink>
            <FooterLink to="/faq">FAQs</FooterLink>
            <FooterLink to="/shipping-policy">Shipping Policy</FooterLink>
            <FooterLink to="/return-refund-policy">Return & Exchange</FooterLink>
            <FooterLink to="/privacy-policy">Privacy Policy</FooterLink>
            <FooterLink to="/terms-and-conditions">Terms & Conditions</FooterLink>
          </FooterSection>

          {/* Contact Info */}
          <FooterSection title="Contact">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail size={16} className="mt-1 flex-shrink-0" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-white/80 hover:text-gold transition-colors text-sm break-all"
                >
                  {siteConfig.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={16} className="mt-1 flex-shrink-0" />
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="text-white/80 hover:text-gold transition-colors text-sm"
                >
                  {siteConfig.phone}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MessageCircle size={16} className="mt-1 flex-shrink-0" />
                <a
                  href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-gold transition-colors text-sm"
                >
                  WhatsApp
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span className="text-white/80 text-sm">{siteConfig.address}</span>
              </div>
            </div>
          </FooterSection>
        </div>

        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-white/70">
            <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <span>Secure &amp; Trusted Shopping</span>
              <ShieldCheck size={17} aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
