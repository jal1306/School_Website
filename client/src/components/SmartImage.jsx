import { useState, useEffect } from 'react';

const DEFAULT_FALLBACK = '/uploads/seed/hero-campus.jpg';

export default function SmartImage({
  src,
  alt = 'School image',
  fallbackSrc = DEFAULT_FALLBACK,
  className = '',
  ...props
}) {
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc);

  useEffect(() => {
    setCurrentSrc(src || fallbackSrc);
  }, [src, fallbackSrc]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }
      }}
      {...props}
    />
  );
}
