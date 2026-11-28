export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://extracode.online"
).replace(/\/$/, "");

export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? "Pixelshelf";

/** hreflang alternates for a path that exists in both languages (path starts with "/" or is "") */
export const langAlternates = (path: string) => ({
  ar: `/ar${path}`,
  en: `/en${path}`,
  "x-default": `/ar${path}`,
});
