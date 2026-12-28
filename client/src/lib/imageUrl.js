// Responsive photo URLs.
//
// A phone showing a product card ~180px wide was downloading the same
// 1200–2400px original as a desktop hero (400KB+ each), and it could only start
// after the API answered. Asking for the width the slot really needs makes
// the photos several times lighter, so they appear much sooner.
//
//   - CB2 / Adobe Scene7 URLs (the current test photos) resize on their own
//     server: we just change `wid` (and `hei`, keeping the ratio) and ask for WebP.
//   - Photos uploaded from the CMS live on Vercel Blob. In production they go
//     through Vercel's image optimizer (`/_vercel/image`, configured under
//     "images" in vercel.json), which resizes, converts and caches them.
//   - Anything else (local files, other hosts) is used as it is.

export const WIDTHS = [480, 828, 1200, 1920];

const SCENE7 = /^https:\/\/(cb2\.scene7\.com|images\.cb2\.com)\/is\/image\//;
const BLOB = /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//i;

export function sizedUrl(src, width) {
  if (!src) return null;
  if (SCENE7.test(src)) {
    const url = new URL(src);
    const w0 = Number(url.searchParams.get('wid')) || 0;
    const h0 = Number(url.searchParams.get('hei')) || 0;
    url.searchParams.set('wid', String(width));
    if (w0 && h0) url.searchParams.set('hei', String(Math.round((h0 * width) / w0)));
    url.searchParams.set('fmt', 'webp');
    url.searchParams.set('qlt', '80');
    return url.toString();
  }
  if (import.meta.env.PROD && BLOB.test(src)) {
    return `/_vercel/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
  }
  return null;
}

// `srcset` for an <img>, or undefined when the source can't be resized.
export function srcSetFor(src) {
  const parts = WIDTHS.map((w) => {
    const u = sizedUrl(src, w);
    return u ? `${u} ${w}w` : null;
  }).filter(Boolean);
  return parts.length ? parts.join(', ') : undefined;
}
