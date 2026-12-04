import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { categories } from '../../config/siteConfig';
import { useLocation } from 'react-router-dom';

export const Navbar = () => {
  const location = useLocation();
  return (
    <nav className="site-nav hidden border-b border-[#f0eee8] bg-white lg:block">
      <div className="container">
        <div className="flex items-center justify-center gap-0 xl:gap-1">
          {/* Home Link */}
          <Link
            to="/"
            className={`nav-link px-3 xl:px-5 py-3 xl:py-[15px] text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${location.pathname === '/' ? 'active' : ''}`}
          >
            Home
          </Link>

          {categories.map(category => (
            category.subcategories.length === 0 ? (
              <Link
                key={category.id}
                to={category.path}
                className={`nav-link px-3 xl:px-5 py-3 xl:py-[15px] text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${location.pathname.startsWith(category.path) ? 'active' : ''}`}
              >
                {category.name}
              </Link>
            ) : (
            <div
              key={category.id}
              className="relative group"
            >
              <Link
                to={category.path}
                className={`nav-link px-3 xl:px-5 py-3 xl:py-[15px] text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${location.pathname.startsWith(category.path) ? 'active' : ''}`}
              >
                {category.name}
                <ChevronDown size={12} className="opacity-50 group-hover:opacity-100 transition-opacity" />
              </Link>

              {/* Dropdown Menu */}
              <div
                className="invisible absolute left-0 top-full z-30 mt-0 min-w-48 rounded-b-xl border border-[#eeeae2] bg-white py-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 xl:min-w-52"
              >
                {category.subcategories.map((sub, idx) => (
                  <Link
                    key={sub.path}
                    to={sub.path}
                    className={`block px-4 xl:px-5 py-2 xl:py-2.5 text-xs xl:text-sm text-text-primary transition-colors hover:bg-bg-secondary hover:text-primary ${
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

          <Link
            to="/new-arrivals"
            className={`nav-link px-3 xl:px-5 py-3 xl:py-[15px] text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${location.pathname === '/new-arrivals' ? 'active' : ''}`}
          >
            New Arrivals
          </Link>

          <Link
            to="/offers"
            className={`nav-link nav-offer px-3 xl:px-5 py-3 xl:py-[15px] text-xs xl:text-sm font-semibold transition-colors whitespace-nowrap ${location.pathname === '/offers' ? 'active' : ''}`}
          >
            Offers
          </Link>

          <Link
            to="/about"
            className={`nav-link px-3 xl:px-5 py-3 xl:py-[15px] text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${location.pathname === '/about' ? 'active' : ''}`}
          >
            About Us
          </Link>

          <Link
            to="/contact"
            className={`nav-link px-3 xl:px-5 py-3 xl:py-[15px] text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${location.pathname === '/contact' ? 'active' : ''}`}
          >
            Contact Us
          </Link>
        </div>
      </div>
    </nav>
  );
};
