const normalizeBase = (base: string): string => {
  const trimmed = base.trim();
  if (!trimmed || trimmed === '/') return '';
  return '/' + trimmed.replace(/^\/+/, '').replace(/\/+$/, '');
};

/**
 * Prefix an internal path with the configured site base.
 * Handles missing/duplicate leading slashes, trailing slashes and paths that
 * already include the base, so it never double-prefixes.
 *
 * Keep the BASE_URL property access inline: Vite replaces this expression at
 * build time. The try/catch keeps this module importable under plain Node.
 */
const safeBase = (): string => {
  try {
    return import.meta.env['BASE_URL'] ?? '/';
  } catch {
    return '/';
  }
};

export const withBase = (
  path: string,
  base: string = safeBase()
): string => {
  const normalizedBase = normalizeBase(base);
  let normalizedPath = (path ?? '').trim();

  if (/^[a-z][a-z\d+.-]*:\/\//i.test(normalizedPath)) return normalizedPath;

  if (!normalizedPath || normalizedPath === '/') {
    return normalizedBase + '/';
  }

  normalizedPath = '/' + normalizedPath.replace(/^\/+/, '');
  normalizedPath = normalizedPath.replace(/\/{2,}/g, '/');

  if (
    normalizedBase &&
    (normalizedPath === normalizedBase ||
      normalizedPath.startsWith(normalizedBase + '/'))
  ) {
    return normalizedPath;
  }

  return normalizedBase + normalizedPath;
};
