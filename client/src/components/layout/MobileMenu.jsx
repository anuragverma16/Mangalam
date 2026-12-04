import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, X, ChevronDown } from 'lucide-react';
import { categories } from '../../config/siteConfig';

export const MobileMenu = ({ isOpen, onClose }) => {
  const [expandedCategory, setExpandedCategory] = useState(null);
  const location = useLocation();

  const isActive = (path) => (
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Menu Sidebar */}
      <div
        className="mobile-menu-panel absolute left-0 top-0 h-full w-80 max-w-[calc(100vw-2rem)] overflow-y-auto bg-white shadow-lg"
        role="dialog"
        aria-modal="true"
        aria-label="Shop collections"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-white/95 p-4 backdrop-blur">
          <div>
            <p className="text-xs uppercase tracking-[.18em] text-text-secondary">MANGALAM</p>
            <h2 className="font-display text-lg font-bold">Shop collections</h2>
          </div>
          <button onClick={onClose} aria-label="Close menu" className="rounded-full p-2 text-dark-50 transition hover:bg-bg-secondary hover:text-primary">
            <X size={24} />
          </button>
        </div>

        <div className="p-4 space-y-1">
          <Link
            to="/"
            onClick={onClose}
            aria-current={isActive('/') ? 'page' : undefined}
            className={`flex items-center justify-between rounded-xl p-3 transition-colors hover:bg-bg-secondary hover:text-primary ${
              isActive('/') ? 'bg-[#edf4ef] font-semibold text-primary' : ''
            }`}
          >
            <span className="font-medium">Home</span>
            <ChevronRight size={20} />
          </Link>

          {categories.map(category => (
            category.subcategories.length === 0 ? (
              <Link
                key={category.id}
                to={category.path}
                onClick={onClose}
                aria-current={isActive(category.path) ? 'page' : undefined}
                className={`flex items-center justify-between rounded-xl p-3 transition-colors hover:bg-bg-secondary hover:text-primary ${
                  isActive(category.path) ? 'bg-[#edf4ef] font-semibold text-primary' : ''
                }`}
              >
                <span className="font-medium">{category.name}</span>
                <ChevronRight size={20} />
              </Link>
            ) : (
            <div key={category.id}>
              <button
                onClick={() => setExpandedCategory(
                  expandedCategory === category.id ? null : category.id
                )}
                className={`w-full flex items-center justify-between rounded-xl p-3 transition-colors hover:bg-bg-secondary hover:text-primary ${
                  isActive(category.path) ? 'bg-[#edf4ef] font-semibold text-primary' : ''
                }`}
              >
                <span className="font-medium">{category.name}</span>
                <ChevronDown
                  size={20}
                  className={`transition-transform ${
                    expandedCategory === category.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {expandedCategory === category.id && (
                <div className="ml-3 rounded-xl border-l border-gold/40 bg-bg-secondary/70 pl-2">
                  {category.subcategories.map(sub => (
                    <Link
                      key={sub.path}
                      to={sub.path}
                      onClick={onClose}
                      aria-current={location.pathname === sub.path ? 'page' : undefined}
                      className={`flex items-center gap-2 p-3 text-sm transition-colors hover:text-primary ${
                        location.pathname === sub.path ? 'font-semibold text-primary' : 'text-dark-100'
                      }`}
                    >
                      <ChevronRight size={16} />
                      {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            )
          ))}

          <Link
            to="/offers"
            onClick={onClose}
            aria-current={isActive('/offers') ? 'page' : undefined}
            className="flex items-center justify-between rounded-xl p-3 font-bold text-status-error transition-colors hover:bg-[#fbf0ed]"
          >
            <span>Offers</span>
            <ChevronRight size={20} />
          </Link>

          <hr className="my-4" />

          <Link
            to="/about"
            onClick={onClose}
            aria-current={isActive('/about') ? 'page' : undefined}
            className={`flex items-center justify-between rounded-xl p-3 transition-colors hover:bg-bg-secondary hover:text-primary ${
              isActive('/about') ? 'bg-[#edf4ef] font-semibold text-primary' : ''
            }`}
          >
            <span className="font-medium">About Us</span>
            <ChevronRight size={20} />
          </Link>

          <Link
            to="/contact"
            onClick={onClose}
            aria-current={isActive('/contact') ? 'page' : undefined}
            className={`flex items-center justify-between rounded-xl p-3 transition-colors hover:bg-bg-secondary hover:text-primary ${
              isActive('/contact') ? 'bg-[#edf4ef] font-semibold text-primary' : ''
            }`}
          >
            <span className="font-medium">Contact Us</span>
            <ChevronRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
};
