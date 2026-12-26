import React, { useEffect, useState } from 'react';
import type { DeviceType } from '../../types/store';

interface DeviceVisualProps {
  deviceType?: DeviceType;
  imageUrl?: string;
  alt?: string;
  finishHex?: string;
  screenHex?: string;
  className?: string;
  priority?: boolean;
}

const DEFAULT_FALLBACK_PHOTO = '/images/iphone-15-pro.png';

export const DeviceVisual: React.FC<DeviceVisualProps> = ({
  deviceType,
  imageUrl,
  alt = 'Certified refurbished hardware',
  className = 'w-full h-full',
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [imageUrl]);

  const fallbackPhoto =
    deviceType === 'laptop' ? '/images/macbook-pro.jpg' : DEFAULT_FALLBACK_PHOTO;
  const src = !failed && imageUrl ? imageUrl : fallbackPhoto;
  const isCutout = src.endsWith('.png');

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`${className} ${
        isCutout ? 'object-contain bg-white p-2' : 'object-cover'
      } object-center select-none`}
    />
  );
};
