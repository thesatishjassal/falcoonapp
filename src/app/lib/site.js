export const SITE_URL = "https://www.falcoon.in";

export function absoluteUrl(path = "/") {
  if (path === "/") return SITE_URL;
  return new URL(path, SITE_URL).toString();
}
