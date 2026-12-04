import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export const Breadcrumb = ({ items = [] }) => {
  return (
    <nav className="flex items-center space-x-2 py-4 text-sm">
      <Link to="/" className="text-primary-500 hover:underline">
        Home
      </Link>
      {items.map((item, index) => (
        <div key={index} className="flex items-center space-x-2">
          <ChevronRight size={16} className="text-dark-100" />
          {item.path ? (
            <Link to={item.path} className="text-primary-500 hover:underline">
              {item.label}
            </Link>
          ) : (
            <span className="text-dark-50">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
};
