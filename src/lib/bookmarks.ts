import { withBase } from './paths.ts';

export const BOOKMARK_STORAGE_KEY = 'awscert_wiki_bookmarks_v2';
export const LEGACY_BOOKMARK_STORAGE_KEY = 'awscert_bookmarks_v1';
export const BOOKMARKS_CHANGED_EVENT = 'awscert:bookmarks-changed';
export const MAX_BOOKMARKS = 100;

export interface Bookmark {
  url: string;
  title: string;
  addedAt: string;
}

type BookmarkStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

const DUMMY_ORIGIN = 'https://wiki.local';
const UNSAFE_PATH_CHARS = /[\\\u0000-\u001f\u007f]/;

const getStorage = (): BookmarkStorage | null => {
  if (typeof window === 'undefined') return null;

  try {
    return window.localStorage ?? null;
  } catch {
    return null;
  }
};

const normalizeBasePath = (base?: string): string => {
  const root = withBase('/', base);
  return root === '/' ? '' : root.replace(/\/+$/, '');
};

const decodeRepeated = (segment: string): string | null => {
  let decoded = segment;
  for (let pass = 0; pass < 8; pass += 1) {
    let next: string;
    try {
      next = decodeURIComponent(decoded);
    } catch {
      return null;
    }
    if (next === decoded) return decoded;
    decoded = next;
    if (/[\u0000-\u001f\u007f/\\]/.test(decoded)) return null;
    if (pass === 7) return null;
  }
  return null;
};

const hasSafePathSegments = (path: string): boolean => {
  if (UNSAFE_PATH_CHARS.test(path) || !path.startsWith('/') || path.startsWith('//')) return false;

  for (const segment of path.split('/')) {
    if (!segment) continue;
    const decoded = decodeRepeated(segment);
    if (decoded === null || decoded === '.' || decoded === '..' || /[/\\]/.test(decoded)) {
      return false;
    }
  }
  return true;
};

export const normalizeBookmarkUrl = (url: string, base?: string): string => {
  const trimmed = (url ?? '').trim();
  if (!trimmed || /[?#]/.test(trimmed.split(/[?#]/, 1)[0] ?? '')) return '';

  const pathPart = trimmed.split(/[?#]/, 1)[0] ?? '';
  if (!hasSafePathSegments(pathPart)) return '';

  const withConfiguredBase = withBase(trimmed, base);
  let parsed: URL;
  try {
    parsed = new URL(withConfiguredBase, DUMMY_ORIGIN);
  } catch {
    return '';
  }

  if (parsed.origin !== DUMMY_ORIGIN) return '';
  if (UNSAFE_PATH_CHARS.test(parsed.pathname)) return '';
  if (!hasSafePathSegments(parsed.pathname)) return '';

  const normalizedBase = normalizeBasePath(base);
  if (
    normalizedBase &&
    parsed.pathname !== `${normalizedBase}/` &&
    !parsed.pathname.startsWith(`${normalizedBase}/`)
  ) {
    return '';
  }

  return `${parsed.pathname}${parsed.search}${parsed.hash}`;
};

const cleanTitle = (value: string | undefined, url: string): string => {
  const title = (value ?? '').replace(/\s+/g, ' ').trim();
  if (title) return title.slice(0, 160);

  const path = url.split(/[?#]/, 1)[0] ?? url;
  const segment = path.split('/').filter(Boolean).pop();
  if (segment) {
    try {
      return decodeURIComponent(segment).slice(0, 160);
    } catch {
      return segment.slice(0, 160);
    }
  }

  return url;
};

const parseEntry = (value: unknown, base?: string): Bookmark | null => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;

  const record = value as Record<string, unknown>;
  if (typeof record.url !== 'string' || typeof record.addedAt !== 'string') return null;

  const url = normalizeBookmarkUrl(record.url, base);
  const addedAt = new Date(record.addedAt);
  if (!url || Number.isNaN(addedAt.getTime())) return null;

  return {
    url,
    title: cleanTitle(typeof record.title === 'string' ? record.title : undefined, url),
    addedAt: addedAt.toISOString(),
  };
};

export const parseBookmarks = (raw: string | null, base?: string): Bookmark[] => {
  if (!raw) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }

  if (!Array.isArray(parsed)) return [];

  const seen = new Set<string>();
  const bookmarks: Bookmark[] = [];

  for (const entry of parsed) {
    const bookmark = parseEntry(entry, base);
    if (!bookmark || seen.has(bookmark.url)) continue;
    seen.add(bookmark.url);
    bookmarks.push(bookmark);
    if (bookmarks.length >= MAX_BOOKMARKS) break;
  }

  return bookmarks;
};

const persist = (bookmarks: Bookmark[]): boolean => {
  const storage = getStorage();
  if (!storage) return false;

  try {
    storage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(bookmarks));
    return true;
  } catch {
    return false;
  }
};

const notify = (bookmarks: Bookmark[]): void => {
  if (typeof window === 'undefined') return;
  if (typeof window.dispatchEvent !== 'function') return;

  window.dispatchEvent(new CustomEvent<Bookmark[]>(BOOKMARKS_CHANGED_EVENT, { detail: bookmarks }));
};

const removeLegacyBestEffort = (storage: BookmarkStorage): void => {
  try {
    storage.removeItem(LEGACY_BOOKMARK_STORAGE_KEY);
  } catch {
    // The new key is authoritative; leaving an old key behind cannot resurrect bookmarks.
  }
};

export const getBookmarks = (base?: string): Bookmark[] => {
  const storage = getStorage();
  if (!storage) return [];

  try {
    const currentRaw = storage.getItem(BOOKMARK_STORAGE_KEY);
    if (currentRaw !== null) {
      // Once the new key exists it is authoritative, including explicit empty or corrupt values.
      const current = parseBookmarks(currentRaw, base);
      if (current.length > 0) removeLegacyBestEffort(storage);
      return current;
    }

    const legacyRaw = storage.getItem(LEGACY_BOOKMARK_STORAGE_KEY);
    if (legacyRaw === null) return [];

    const migrated = parseBookmarks(legacyRaw, base);
    if (migrated.length === 0) return [];
    if (!persist(migrated)) return [];

    const persistedRaw = storage.getItem(BOOKMARK_STORAGE_KEY);
    if (persistedRaw === null) return [];

    const persisted = parseBookmarks(persistedRaw, base);
    const serializedMatches = persistedRaw === JSON.stringify(migrated);
    const valuesMatch =
      persisted.length === migrated.length &&
      persisted.every(
        (bookmark, index) =>
          bookmark.url === migrated[index]?.url &&
          bookmark.title === migrated[index]?.title &&
          bookmark.addedAt === migrated[index]?.addedAt
      );
    if (!serializedMatches || !valuesMatch) return [];

    removeLegacyBestEffort(storage);
    return persisted;
  } catch {
    return [];
  }
};

export const isBookmarkStorageAvailable = (): boolean => {
  const storage = getStorage();
  if (!storage) return false;

  try {
    const probe = `${BOOKMARK_STORAGE_KEY}:probe`;
    storage.setItem(probe, '1');
    storage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
};

export const addBookmark = (url: string, title: string, base?: string): Bookmark[] => {
  const existing = getBookmarks(base);
  const normalized = normalizeBookmarkUrl(url, base);
  if (!normalized) return existing;
  if (existing.some((bookmark) => bookmark.url === normalized)) return existing;

  const next = [
    { url: normalized, title: cleanTitle(title, normalized), addedAt: new Date().toISOString() },
    ...existing,
  ].slice(0, MAX_BOOKMARKS);

  if (!persist(next)) return existing;
  notify(next);
  return next;
};

export const removeBookmark = (url: string, base?: string): Bookmark[] => {
  const existing = getBookmarks(base);
  const normalized = normalizeBookmarkUrl(url, base);
  if (!normalized) return existing;

  const next = existing.filter((bookmark) => bookmark.url !== normalized);
  if (next.length === existing.length) return existing;
  if (!persist(next)) return existing;
  notify(next);
  return next;
};

export const toggleBookmark = (url: string, title: string, base?: string): Bookmark[] => {
  const normalized = normalizeBookmarkUrl(url, base);
  if (!normalized) return getBookmarks(base);
  return isBookmarked(normalized, base)
    ? removeBookmark(normalized, base)
    : addBookmark(normalized, title, base);
};

export const isBookmarked = (url: string, base?: string): boolean => {
  const normalized = normalizeBookmarkUrl(url, base);
  if (!normalized) return false;
  return getBookmarks(base).some((bookmark) => bookmark.url === normalized);
};

export const subscribeBookmarks = (listener: (bookmarks: Bookmark[]) => void): (() => void) => {
  if (typeof window === 'undefined') return () => {};
  if (typeof window.addEventListener !== 'function') return () => {};

  const emit = () => listener(getBookmarks());
  const onStorage = (event: StorageEvent) => {
    const { key } = event;
    if (key === BOOKMARK_STORAGE_KEY || key === LEGACY_BOOKMARK_STORAGE_KEY) emit();
  };

  window.addEventListener(BOOKMARKS_CHANGED_EVENT, emit);
  window.addEventListener('storage', onStorage);

  return () => {
    window.removeEventListener(BOOKMARKS_CHANGED_EVENT, emit);
    window.removeEventListener('storage', onStorage);
  };
};
