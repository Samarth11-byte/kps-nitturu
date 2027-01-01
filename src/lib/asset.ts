/** Prefix a file in public/ with the site's base path, so it works under a subpath. */
export function asset(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}
