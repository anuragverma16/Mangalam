import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export const Header = ({ isMenuOpen, onMenuToggle }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const searchForm = (className = '') => (
    <form onSubmit={handleSearch} className={className}>
      <div className={`flex flex-1 items-center rounded-full border bg-[#faf9f6] shadow-sm transition-all ${
        isSearchFocused ? 'border-primary ring-2 ring-primary/10' : 'border-[#e9e6df] hover:border-primary/40'
      }`}>
        <Search size={16} className="ml-4 shrink-0 text-text-secondary" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setIsSearchFocused(true)}
          onBlur={() => setIsSearchFocused(false)}
          placeholder="Search clothing, styles and more"
          aria-label="Search clothing, styles and more"
          className="w-full min-w-0 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-gray-400"
        />
        <button
          type="submit"
          className="mr-2 shrink-0 p-2 text-primary transition-colors hover:text-primary/80"
          aria-label="Search"
        >
          <Search size={16} />
        </button>
      </div>
    </form>
  );

  return (
    <header className="site-header sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur-xl">
      <div className="container">
        <div className="flex items-center justify-between gap-3 py-2.5 sm:py-3 lg:gap-4 lg:py-4">
          {/* Logo */}
          <Link to="/" className="flex h-10 shrink-0 items-center sm:h-12 lg:h-14">
            <img
              src={siteConfig.logo}
              alt="Mangalam"
              className="h-full w-auto max-w-[145px] object-contain sm:max-w-[175px] lg:max-w-[210px]"
            />
          </Link>

          {searchForm('hidden max-w-2xl flex-1 px-4 lg:flex lg:px-8')}

          {/* Mobile Menu Button */}
          <button
            onClick={onMenuToggle}
            className="rounded-full p-2 text-text-primary transition-colors hover:bg-bg-secondary hover:text-primary lg:hidden"
            aria-label="Menu"
            aria-expanded={isMenuOpen}
            title="Menu"
          >
            <Menu size={20} strokeWidth={1.5} />
          </button>
        </div>
        {searchForm('pb-3 lg:hidden')}
      </div>
    </header>
  );
};
