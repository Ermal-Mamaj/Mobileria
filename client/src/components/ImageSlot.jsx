import { useState } from 'react';
import './ImageSlot.css';
import { sizedUrl, srcSetFor } from '../lib/imageUrl.js';

// `priority` marks the one image that's on screen at first paint — the hero.
// It must load eagerly: lazy-loading the largest visible element would delay
// the very thing the visitor is waiting for. Everything else (grid tiles,
// gallery, images further down the page) defers until it's near the viewport.
//
// `sizes` tells the browser how wide the slot is, so it picks the smallest
// photo from `srcset` that still looks sharp (see lib/imageUrl.js). If a
// resized copy ever fails to load, the original URL is used instead.
export default function ImageSlot({ src, placeholder = 'Foto', alt, className = '', dark = false, priority = false, sizes = '100vw' }) {
  const [failed, setFailed] = useState(null);
  if (src) {
    const useOriginal = failed === src;
    const srcSet = useOriginal ? undefined : srcSetFor(src);
    return (
      <img
        src={useOriginal ? src : sizedUrl(src, 1200) || src}
        srcSet={srcSet}
        sizes={srcSet ? sizes : undefined}
        alt={alt ?? placeholder}
        decoding="async"
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        draggable={false}
        onError={useOriginal ? undefined : () => setFailed(src)}
        className={`image-slot image-slot--filled ${dark ? 'image-slot--filled-dark' : ''} ${className}`}
      />
    );
  }
  return (
    <div className={`image-slot image-slot--empty ${dark ? 'image-slot--dark' : ''} ${className}`}>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
      <span className="image-slot__caption">{placeholder}</span>
    </div>
  );
}
