export const Input = ({
  label,
  error,
  required = false,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-dark-50 mb-2">
          {label}
          {required && <span className="text-status-error ml-1">*</span>}
        </label>
      )}
      <input
        className={`w-full px-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-50 transition-all ${
          error ? 'border-status-error' : ''
        } ${className}`}
        {...props}
      />
      {error && (
        <p className="text-status-error text-sm mt-1">{error}</p>
      )}
    </div>
  );
};

export const TextArea = ({
  label,
  error,
  required = false,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-dark-50 mb-2">
          {label}
          {required && <span className="text-status-error ml-1">*</span>}
        </label>
      )}
      <textarea
        className={`w-full px-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-50 transition-all resize-none ${
          error ? 'border-status-error' : ''
        } ${className}`}
        {...props}
      />
      {error && (
        <p className="text-status-error text-sm mt-1">{error}</p>
      )}
    </div>
  );
};

export const Select = ({
  label,
  error,
  options = [],
  required = false,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-dark-50 mb-2">
          {label}
          {required && <span className="text-status-error ml-1">*</span>}
        </label>
      )}
      <select
        className={`w-full px-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-50 transition-all ${
          error ? 'border-status-error' : ''
        } ${className}`}
        {...props}
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-status-error text-sm mt-1">{error}</p>
      )}
    </div>
  );
};
