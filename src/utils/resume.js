import { PROFILE } from '../data/profile';

/**
 * Checks configured candidate resume paths and returns the first valid, non-HTML asset URL.
 */
export async function resolveAvailableResumeUrl(signal) {
  const candidates = [
    PROFILE.assets.resumePath,
    ...(PROFILE.assets.resumeFallbacks || []),
  ].filter(Boolean);

  for (const url of candidates) {
    try {
      const res = await fetch(url, { method: 'HEAD', signal });
      const contentType = res.headers.get('content-type') || '';
      const isHtmlFallback = contentType.includes('text/html');
      if (res.ok && !isHtmlFallback) {
        return url;
      }
    } catch (err) {
      if (err?.name === 'AbortError') throw err;
    }
  }

  return null;
}
