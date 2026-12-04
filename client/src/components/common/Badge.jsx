export const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default: 'bg-gray-200 text-dark-50',
    new: 'bg-blue-100 text-blue-800',
    sale: 'bg-status-error text-white',
    success: 'bg-status-success text-white',
    warning: 'bg-status-warning text-dark-50',
  };

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
