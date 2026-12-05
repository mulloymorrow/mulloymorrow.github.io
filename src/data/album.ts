// The Adventures album's cover and a few more photos, read from its share link when the site
// is built (Google Photos can't be embedded). Fetched once per build and shared by the
// Beyond Work page and the homepage teaser. If Google doesn't answer, photos is empty.
export const albumUrl = 'https://photos.app.goo.gl/HWs7ZUXZayy6RWZV6';

export interface Album { title: string | null; photos: string[] }

async function load(): Promise<Album> {
  let photos: string[] = [];
  let title: string | null = null;
  try {
    const res = await fetch(albumUrl, {
      redirect: 'follow',
      signal: AbortSignal.timeout(10000),
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; mulloymorrow.com site build)', 'accept-language': 'en-US' },
    });
    if (res.ok) {
      const html = await res.text();
      const t = html.match(/<meta[^>]+property="og:title"[^>]+content="([^"]+)"/i);
      if (t) title = t[1].replace(/&amp;/g, '&').replace(/&#39;/g, "'");
      const cover = html.match(/<meta[^>]+property="og:image"[^>]+content="(https:\/\/lh\d\.googleusercontent\.com\/[^"=]+)/i);
      // Shared-album photos appear in the page as lh3.googleusercontent.com/pw/… addresses.
      const found = [...html.matchAll(/https:\/\/lh\d\.googleusercontent\.com\/pw\/[A-Za-z0-9_-]{20,}/g)].map((m) => m[0]);
      photos = [...new Set([...(cover ? [cover[1]] : []), ...found])].slice(0, 5);
    }
  } catch (err) {
    console.warn('[album] fetch failed:', (err as Error).message);
  }
  console.log(`[album] photos found: ${photos.length}`);
  return { title, photos };
}

let cached: Promise<Album> | undefined;
export function getAlbum(): Promise<Album> {
  return (cached ??= load());
}

/** Photo address at a given crop size. */
export const sized = (url: string, w: number, h: number) => `${url}=w${w}-h${h}-c`;

/** Cross-fade keyframes: each of n photos shows for 1/n of the cycle. */
export function fadeKeyframes(name: string, n: number): string {
  if (n < 2) return '';
  const slot = 100 / n;
  const fade = slot * 0.15;
  return `@keyframes ${name} { 0% { opacity: 0; } ${fade.toFixed(2)}% { opacity: 1; } ${slot.toFixed(2)}% { opacity: 1; } ${(slot + fade).toFixed(2)}% { opacity: 0; } 100% { opacity: 0; } }`;
}
