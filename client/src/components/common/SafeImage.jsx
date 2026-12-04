import { useEffect, useState } from 'react';

const isUploadedProductImage = (src) =>
  typeof src === 'string' &&
  /^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\//.test(src);

export const SafeImage = ({ src, alt = '', onError, className = '', loading, ...props }) => {
  const [imageSrc, setImageSrc] = useState(isUploadedProductImage(src) ? src : '');
  useEffect(() => {
    setImageSrc(isUploadedProductImage(src) ? src : '');
  }, [src]);

  const handleError = () => {
    setImageSrc('');
    onError?.();
  };

  if (!imageSrc) {
    return (
      <div
        className={className}
        role="img"
        aria-label={alt ? `${alt} image unavailable` : 'Product image unavailable'}
        {...props}
      />
    );
  }

  return <img src={imageSrc} alt={alt} onError={handleError} loading={loading} className={className} {...props} />;
};
