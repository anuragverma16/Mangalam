import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { categories } from '../../config/siteConfig';

const AnimatedNavLink = ({ to, active, offer = false, children }) => {
  const prefersReducedMotion = useReducedMotion();
  const className = `nav-link relative px-3 py-3 text-xs font-medium whitespace-nowrap transition-colors xl:px-5 xl:py-[15px] xl:text-sm ${offer ? 'nav-offer' : ''} ${active ? 'active' : ''}`;

  return (
    <Link to={to} className={className} aria-current={active ? 'page' : undefined}>
      {children}
      {active && (
        <motion.span
          layoutId="navbar-active-indicator"
          className={`absolute inset-x-3 bottom-0 h-[2px] rounded-full xl:inset-x-5 ${offer ? 'bg-[#a13f2d]' : 'bg-[#c6a64d]'}`}
          transition={prefersReducedMotion
            ? { duration: 0.01 }
            : { type: 'spring', stiffness: 420, damping: 34 }}
        />
      )}
    </Link>
  );
};

export const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="site-nav hidden border-b border-[#f0eee8] bg-white lg:block">
      <div className="container">
        <div className="flex items-center justify-center gap-0 xl:gap-1">
          <AnimatedNavLink
            to="/"
            active={location.pathname === '/'}
          >
            Home
          </AnimatedNavLink>

          {categories.map(category => (
            category.subcategories.length === 0 ? (
              <AnimatedNavLink
                key={category.id}
                to={category.path}
                active={location.pathname.startsWith(category.path)}
              >
                {category.name}
              </AnimatedNavLink>
            ) : (
              <div key={category.id} className="group relative">
                <AnimatedNavLink
                  to={category.path}
                  active={location.pathname.startsWith(category.path)}
                >
                  {category.name}
                  <ChevronDown size={12} className="transition-opacity group-hover:opacity-100" />
                </AnimatedNavLink>

                <div className="invisible absolute left-0 top-full z-30 mt-0 min-w-48 rounded-b-xl border border-[#eeeae2] bg-white py-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 xl:min-w-52">
                  {category.subcategories.map((sub, idx) => (
                    <Link
                      key={sub.path}
                      to={sub.path}
                      className={`block px-4 py-2 text-xs text-text-primary transition-colors hover:bg-bg-secondary hover:text-primary xl:px-5 xl:py-2.5 xl:text-sm ${
                        idx !== category.subcategories.length - 1 ? 'border-b border-border/50' : ''
                      }`}
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              </div>
            )
          ))}

          <AnimatedNavLink
            to="/offers"
            active={location.pathname === '/offers'}
            offer
          >
            Offers
          </AnimatedNavLink>

          <AnimatedNavLink
            to="/about"
            active={location.pathname === '/about'}
          >
            About Us
          </AnimatedNavLink>

          <AnimatedNavLink
            to="/contact"
            active={location.pathname === '/contact'}
          >
            Contact Us
          </AnimatedNavLink>
        </div>
      </div>
    </nav>
  );
};
