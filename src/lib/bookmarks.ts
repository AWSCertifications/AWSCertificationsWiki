import { withBase } from './paths.ts';

export const BOOKMARK_STORAGE_KEY = 'awscert_bookmarks_v1';
export const BOOKMARKS_CHANGED_EVENT = 'awscert:bookmarks-changed';
export const MAX_BOOKMARKS = 100;

export interface Bookmark {
  url: string;
  title: string;
  addedAt: string;
}

type BookmarkStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

const getStorage = (): BookmarkStorage | null => {
  if (typeof window === 'undefined') return null;

  try {
    return window.localStorage ?? null;
  } catch {
    return null;
  }
};

const isSafeUrl = (url: string): boolean => {
  if (url.startsWith('/')) return !url.startsWith('//');

  try {
    const { protocol } = new URL(url);
    return protocol === 'https:' || protocol === 'http:';
  } catch {
    return false;
  }
};

const cleanTitle = (value: string | undefined, url: string): string => {
  const title = (value ?? '').replace(/\s+/g, ' ').trim();
  if (title) return title.slice(0, 160);

  try {
    const path = new URL(url, 'https://bookmarks.invalid').pathname;
    const segment = path.split('/').filter(Boolean).pop();
    if (segment) return decodeURIComponent(segment).slice(0, 160);
  } catch {
    // Fall through to the URL itself.
  }

  return url;
};

export const normalizeBookmarkUrl = (url: string, base?: string): string => {
  const trimmed = (url ?? '').trim();
  if (!trimmed) return '';

  const normalized = withBase(trimmed, base);
  return isSafeUrl(normalized) ? normalized : '';
};

const parseEntry = (value: unknown, base?: string): Bookmark | null => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;

  const record = value as Record<string, unknown>;
  if (typeof record.url !== 'string' || typeof record.addedAt !== 'string') {
    return null;
  }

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

  window.dispatchEvent(
    new CustomEvent<Bookmark[]>(BOOKMARKS_CHANGED_EVENT, { detail: bookmarks }),
  );
};

export const getBookmarks = (base?: string): Bookmark[] => {
  const storage = getStorage();
  if (!storage) return [];

  try {
    return parseBookmarks(storage.getItem(BOOKMARK_STORAGE_KEY), base);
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
    if (key === BOOKMARK_STORAGE_KEY) emit();
  };

  window.addEventListener(BOOKMARKS_CHANGED_EVENT, emit);
  window.addEventListener('storage', onStorage);

  return () => {
    window.removeEventListener(BOOKMARKS_CHANGED_EVENT, emit);
    window.removeEventListener('storage', emit);
  };
};
