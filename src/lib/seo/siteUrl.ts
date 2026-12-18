const DEFAULT_SITE_URL = "http://localhost:3000";

const normalizeOrigin = (rawUrl: string): string =>
  rawUrl.trim().replace(/\/+$/, "");

/**
 * Resolves the canonical site origin on the server without trailing slashes.
 */
export const getSiteUrl = (): string => {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  }
  if (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL) {
    return normalizeOrigin(
      `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`,
    );
  }
  if (process.env.VERCEL_URL) {
    return normalizeOrigin(`https://${process.env.VERCEL_URL}`);
  }
  return DEFAULT_SITE_URL;
};

/**
 * Returns the host (domain + optional port) derived from the canonical site URL.
 */
export const getSiteHost = (): string => {
  try {
    return new URL(getSiteUrl()).host;
  } catch {
    return "localhost:3000";
  }
};
