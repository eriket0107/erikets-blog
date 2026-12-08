import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

const getConfiguredOrigin = (): string => {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  if (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "";
};

const getServerOrigin = (): string => getConfiguredOrigin();

const getClientOrigin = (): string =>
  getConfiguredOrigin() || window.location.origin;

/**
 * Resolves the site origin without SSR/client hydration mismatches.
 */
export const useSiteOrigin = (): string =>
  useSyncExternalStore(emptySubscribe, getClientOrigin, getServerOrigin);
