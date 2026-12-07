/**
 * Prefixes an internal absolute path with the site's configured base path
 * (e.g. "/ftkc" when deployed under wolfienet.com/ftkc, empty in local dev).
 * Astro's `base` config does NOT rewrite raw href/src strings in templates —
 * only its own asset pipeline and CSS url() references to public/ files.
 * Use this for every internal link, image, and file download.
 */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  if (path === "/") return base || "/";
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${cleanPath}`;
}
