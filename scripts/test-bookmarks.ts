import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  BOOKMARKS_CHANGED_EVENT,
  BOOKMARK_STORAGE_KEY,
  LEGACY_BOOKMARK_STORAGE_KEY,
  addBookmark,
  getBookmarks,
  isBookmarked,
  isBookmarkStorageAvailable,
  normalizeBookmarkUrl,
  parseBookmarks,
  removeBookmark,
  subscribeBookmarks,
  toggleBookmark,
} from '../src/lib/bookmarks.ts';
import type { Bookmark } from '../src/lib/bookmarks.ts';

const base = '/AWSCertificationsWiki';
let checks = 0;

const check = (assertion: () => void) => {
  assertion();
  checks += 1;
};

class MemoryStorage {
  private data = new Map<string, string>();

  get length() {
    return this.data.size;
  }

  clear() {
    this.data.clear();
  }

  getItem(name: string) {
    return this.data.get(name) ?? null;
  }

  key(index: number) {
    return Array.from(this.data.keys())[index] ?? null;
  }

  removeItem(name: string) {
    this.data.delete(name);
  }

  setItem(name: string, value: string) {
    this.data.set(name, String(value));
  }
}

interface TestWindow {
  localStorage?: Storage;
  dispatchEvent?: (event: Event) => boolean;
  addEventListener?: (type: string, listener: (event: Event) => void) => void;
  removeEventListener?: (type: string, listener: (event: Event) => void) => void;
}

const storage = new MemoryStorage();
const listeners = new Map<string, Set<(event: Event) => void>>();
const dispatched: Event[] = [];

const mockWindow: TestWindow = {
  localStorage: storage as unknown as Storage,
  dispatchEvent(event) {
    dispatched.push(event);
    for (const listener of listeners.get(event.type) ?? []) listener(event);
    return true;
  },
  addEventListener(type, listener) {
    const set = listeners.get(type) ?? new Set();
    set.add(listener);
    listeners.set(type, set);
  },
  removeEventListener(type, listener) {
    listeners.get(type)?.delete(listener);
  },
};

const globals = globalThis as unknown as { window?: TestWindow };

const installWindow = () => {
  globals.window = mockWindow;
  mockWindow.localStorage = storage as unknown as Storage;
};

const reset = () => {
  storage.clear();
  dispatched.length = 0;
};

// SSR safety: no window means no storage access and no throw.
delete globals.window;
check(() => assert.deepEqual(getBookmarks(), []));
check(() => assert.deepEqual(addBookmark('/ssr/', 'SSR'), []));
check(() => assert.equal(isBookmarkStorageAvailable(), false));
check(() => {
  const unsubscribe = subscribeBookmarks(() => {});
  unsubscribe();
});

installWindow();

// Add.
reset();
const added = addBookmark('/certifications/saa-c03/', '  AWS   SAA  ', base);
check(() => assert.equal(added.length, 1));
check(() => assert.equal(added[0]?.url, '/AWSCertificationsWiki/certifications/saa-c03/'));
check(() => assert.equal(added[0]?.title, 'AWS SAA'));
check(() => assert.match(added[0]?.addedAt ?? '', /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/));
check(() => assert.notEqual(storage.getItem(BOOKMARK_STORAGE_KEY), null));

// Duplicate prevention, including an already-base-prefixed URL.
const duplicated = addBookmark(
  '/AWSCertificationsWiki/certifications/saa-c03/',
  'Different title',
  base,
);
check(() => assert.equal(duplicated.length, 1));
check(() => assert.equal(duplicated[0]?.title, 'AWS SAA'));
check(() => assert.equal(isBookmarked('/certifications/saa-c03/', base), true));
check(() => assert.equal(isBookmarked('/AWSCertificationsWiki/certifications/saa-c03/', base), true));

// Remove by either URL form.
const removed = removeBookmark('/certifications/saa-c03/', base);
check(() => assert.equal(removed.length, 0));
check(() => assert.equal(isBookmarked('/AWSCertificationsWiki/certifications/saa-c03/', base), false));
check(() => assert.equal(storage.getItem(BOOKMARK_STORAGE_KEY), '[]'));

// Toggle.
check(() => assert.equal(toggleBookmark('/toggle/', 'Toggle', base).length, 1));
check(() => assert.equal(toggleBookmark('/toggle/', 'Toggle', base).length, 0));
check(() => assert.equal(toggleBookmark('/toggle/', 'Toggle', base).length, 1));
check(() => assert.equal(isBookmarked('/AWSCertificationsWiki/toggle/', base), true));
removeBookmark('/toggle/', base);

// Change notification (same tab).
let received: Bookmark[] | null = null;
const unsubscribe = subscribeBookmarks((bookmarks) => {
  received = bookmarks;
});
addBookmark('/notify/', 'Notify', base);
check(() => assert.equal((received as Bookmark[] | null)?.[0]?.url, '/AWSCertificationsWiki/notify/'));
check(() => assert.equal(dispatched.at(-1)?.type, BOOKMARKS_CHANGED_EVENT));
unsubscribe();
received = null;
addBookmark('/notify-2/', 'Notify 2', base);
check(() => assert.equal(received, null));
removeBookmark('/notify/', base);
removeBookmark('/notify-2/', base);

// Cross-tab storage events only react to the bookmark key.
let storageEvents = 0;
const unsubscribeStorage = subscribeBookmarks(() => {
  storageEvents += 1;
});
const storageEvent = new Event('storage');
Object.defineProperty(storageEvent, 'key', { value: BOOKMARK_STORAGE_KEY });
mockWindow.dispatchEvent?.(storageEvent);
check(() => assert.equal(storageEvents, 1));
const otherStorageEvent = new Event('storage');
Object.defineProperty(otherStorageEvent, 'key', { value: 'unrelated' });
mockWindow.dispatchEvent?.(otherStorageEvent);
check(() => assert.equal(storageEvents, 1));
unsubscribeStorage();
const afterUnsubscribe = new Event('storage');
Object.defineProperty(afterUnsubscribe, 'key', { value: BOOKMARK_STORAGE_KEY });
mockWindow.dispatchEvent?.(afterUnsubscribe);
check(() => assert.equal(storageEvents, 1));

// Corrupt or non-array JSON falls back to an empty list.
reset();
for (const corrupt of ['{not json', 'null', '{"url":"/x/"}', '"string"', '42']) {
  storage.setItem(BOOKMARK_STORAGE_KEY, corrupt);
  check(() => assert.deepEqual(getBookmarks(base), []));
}

// Partial corruption: keep valid unique entries, drop bad ones and unsafe schemes.
const mixed = [
  { url: '/one/', title: 'One', addedAt: '2026-01-02T03:04:05.000Z' },
  { url: '/AWSCertificationsWiki/one/', title: 'Duplicate', addedAt: '2026-01-02T03:04:05.000Z' },
  { url: 42, title: 'Bad URL', addedAt: '2026-01-02T03:04:05.000Z' },
  { url: '/no-date/', title: 'Bad date', addedAt: 'not-a-date' },
  { url: 'javascript://%0aalert(1)', title: 'Unsafe', addedAt: '2026-01-02T03:04:05.000Z' },
  { url: 'https://example.com/external/', title: 'External', addedAt: '2026-01-02T03:04:05.000Z' },
  { url: '//protocol-relative.example/', title: 'Protocol relative', addedAt: '2026-01-02T03:04:05.000Z' },
  null,
];
storage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(mixed));
const parsedMixed = getBookmarks(base);
check(() => assert.equal(parsedMixed.length, 1));
check(() => assert.equal(parsedMixed[0]?.url, '/AWSCertificationsWiki/one/'));
check(() => assert.equal(parsedMixed[0]?.title, 'One'));

// Existing new-key entries win over legacy data and legacy cleanup is best effort.
reset();
storage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify([{ url: '/current/', title: 'Current', addedAt: '2026-03-01T00:00:00.000Z' }]));
storage.setItem(LEGACY_BOOKMARK_STORAGE_KEY, JSON.stringify([{ url: '/stale-legacy/', title: 'Stale', addedAt: '2026-02-01T00:00:00.000Z' }]));
const currentWins = getBookmarks(base);
check(() => assert.equal(currentWins.length, 1));
check(() => assert.equal(currentWins[0]?.url, '/AWSCertificationsWiki/current/'));
check(() => assert.equal(storage.getItem(LEGACY_BOOKMARK_STORAGE_KEY), null));

// An explicit empty new-key list is authoritative: legacy bookmarks are never resurrected.
reset();
storage.setItem(BOOKMARK_STORAGE_KEY, '[]');
storage.setItem(LEGACY_BOOKMARK_STORAGE_KEY, JSON.stringify([{ url: '/old-only/', title: 'Old only', addedAt: '2026-02-01T00:00:00.000Z' }, { url: 'https://evil.example/x', title: 'Bad', addedAt: '2026-02-01T00:00:00.000Z' }]));
check(() => assert.deepEqual(getBookmarks(base), []));
check(() => assert.deepEqual(getBookmarks(base), []));
check(() => assert.notEqual(storage.getItem(LEGACY_BOOKMARK_STORAGE_KEY), null));

// Deleting the last bookmark persists [] and a reload stays empty even with legacy data present.
reset();
storage.setItem(LEGACY_BOOKMARK_STORAGE_KEY, JSON.stringify([{ url: '/deleted/', title: 'Deleted', addedAt: '2026-02-01T00:00:00.000Z' }]));
const only = addBookmark('/deleted/', 'Deleted', base);
check(() => assert.equal(only.length, 1));
const deleted = removeBookmark('/deleted/', base);
check(() => assert.deepEqual(deleted, []));
check(() => assert.equal(storage.getItem(BOOKMARK_STORAGE_KEY), '[]'));
check(() => assert.deepEqual(getBookmarks(base), []));

// Corrupt new-key JSON is authoritative and must not fall back to legacy data.
reset();
storage.setItem(BOOKMARK_STORAGE_KEY, '{broken new');
storage.setItem(LEGACY_BOOKMARK_STORAGE_KEY, JSON.stringify([{ url: '/legacy-should-not-return/', title: 'Legacy', addedAt: '2026-02-01T00:00:00.000Z' }]));
check(() => assert.deepEqual(getBookmarks(base), []));
check(() => assert.deepEqual(getBookmarks(base), []));

// Corrupt legacy JSON yields an empty list and does not throw.
reset();
storage.setItem(LEGACY_BOOKMARK_STORAGE_KEY, '{broken legacy');
check(() => assert.deepEqual(getBookmarks(base), []));

// A failed legacy persist retains the old key until migration can succeed.
reset();
const failPersist = new MemoryStorage();
const originalSetItem = failPersist.setItem.bind(failPersist);
let failOnce = true;
failPersist.setItem = (name: string, value: string) => {
  if (failOnce && name === BOOKMARK_STORAGE_KEY) {
    failOnce = false;
    throw new Error('temporary quota failure');
  }
  return originalSetItem(name, value);
};
failPersist.setItem(LEGACY_BOOKMARK_STORAGE_KEY, JSON.stringify([{ url: '/retry/', title: 'Retry', addedAt: '2026-02-01T00:00:00.000Z' }]));
mockWindow.localStorage = failPersist as unknown as Storage;
check(() => assert.deepEqual(getBookmarks(base), []));
check(() => assert.notEqual(failPersist.getItem(LEGACY_BOOKMARK_STORAGE_KEY), null));
const recovered = getBookmarks(base);
check(() => assert.equal(recovered[0]?.url, '/AWSCertificationsWiki/retry/'));
check(() => assert.equal(failPersist.getItem(LEGACY_BOOKMARK_STORAGE_KEY), null));
mockWindow.localStorage = storage as unknown as Storage;

// A failed readback leaves the legacy key intact and does not claim migration succeeded.
reset();
const readbackStorage = new MemoryStorage();
const normalSet = readbackStorage.setItem.bind(readbackStorage);
let corruptReadback = true;
readbackStorage.setItem = (name: string, value: string) => {
  normalSet(name, name === BOOKMARK_STORAGE_KEY && corruptReadback ? '[]' : value);
};
readbackStorage.setItem(LEGACY_BOOKMARK_STORAGE_KEY, JSON.stringify([{ url: '/readback/', title: 'Readback', addedAt: '2026-02-01T00:00:00.000Z' }]));
mockWindow.localStorage = readbackStorage as unknown as Storage;
check(() => assert.deepEqual(getBookmarks(base), []));
check(() => assert.notEqual(readbackStorage.getItem(LEGACY_BOOKMARK_STORAGE_KEY), null));
corruptReadback = false;
readbackStorage.removeItem(BOOKMARK_STORAGE_KEY);
const readbackRecovered = getBookmarks(base);
check(() => assert.equal(readbackRecovered[0]?.url, '/AWSCertificationsWiki/readback/'));
check(() => assert.equal(readbackStorage.getItem(LEGACY_BOOKMARK_STORAGE_KEY), null));
mockWindow.localStorage = storage as unknown as Storage;

// Legacy storage events also notify subscribers; unsubscribe removes both listeners.
let legacyEvents = 0;
const unsubscribeLegacy = subscribeBookmarks(() => { legacyEvents += 1; });
const legacyEvent = new Event('storage');
Object.defineProperty(legacyEvent, 'key', { value: LEGACY_BOOKMARK_STORAGE_KEY });
mockWindow.dispatchEvent?.(legacyEvent);
check(() => assert.equal(legacyEvents, 1));
unsubscribeLegacy();
const afterLegacyUnsub = new Event('storage');
Object.defineProperty(afterLegacyUnsub, 'key', { value: BOOKMARK_STORAGE_KEY });
mockWindow.dispatchEvent?.(afterLegacyUnsub);
check(() => assert.equal(legacyEvents, 1));

// Existing stored paths are migrated to the current base on read.
storage.setItem(
  BOOKMARK_STORAGE_KEY,
  JSON.stringify([{ url: '/legacy/', title: 'Legacy', addedAt: '2026-02-01T00:00:00.000Z' }]),
);
check(() => assert.equal(getBookmarks(base)[0]?.url, '/AWSCertificationsWiki/legacy/'));
check(() => assert.deepEqual(parseBookmarks('[]', base), []));

// Saved links are restricted to local wiki paths; external URLs are rejected.
reset();
const external = addBookmark('https://aws.amazon.com/certification/', 'AWS', base);
check(() => assert.deepEqual(external, []));
check(() => assert.equal(normalizeBookmarkUrl('https://aws.amazon.com/certification/', base), ''));
check(() => assert.equal(normalizeBookmarkUrl('//evil.example/path/', base), ''));
check(() => assert.equal(normalizeBookmarkUrl('javascript:alert(1)', base), ''));

// Traversal probes and repeatedly encoded dot segments are rejected.
for (const unsafe of [
  '/../OtherSite/',
  '/AWSCertificationsWiki/../OtherSite/',
  '/%2e%2e/OtherSite/',
  '/AWSCertificationsWiki/%2e%2e/OtherSite/',
  '/%2E%2E/OtherSite/',
  '/%2e./OtherSite/',
  '/.%2e/OtherSite/',
  '/%252e%252e/OtherSite/',
  '/%25252e%25252e/OtherSite/',
  '/certs/%2e%2e/%2e%2e/OtherSite/',
  '/bad%2fsegment/',
  '/bad%5csegment/',
  '/certs/./saa-c03/',
]) {
  check(() => assert.equal(normalizeBookmarkUrl(unsafe, base), ''));
  check(() => assert.equal(addBookmark(unsafe, 'Unsafe', base).length, 0));
}

// Valid internal certification, guide and archive bookmarks keep query strings and fragments.
for (const valid of [
  ['/certs/associate/solutions-architect-associate/', '/AWSCertificationsWiki/certs/associate/solutions-architect-associate/'],
  ['/guide/getting-started/?from=home#book', '/AWSCertificationsWiki/guide/getting-started/?from=home#book'],
  ['/certs/archive/security-specialty-scs-c02/', '/AWSCertificationsWiki/certs/archive/security-specialty-scs-c02/'],
  ['/AWSCertificationsWiki/certs/business/ai-business-strategist/', '/AWSCertificationsWiki/certs/business/ai-business-strategist/'],
] as const) {
  check(() => assert.equal(normalizeBookmarkUrl(valid[0], base), valid[1]));
}
const traversalAttempt = addBookmark('/../OtherSite/', 'Unsafe', base);
check(() => assert.deepEqual(traversalAttempt, []));

// The previous shared storage key migrates into the project-specific key.
reset();
storage.setItem(
  LEGACY_BOOKMARK_STORAGE_KEY,
  JSON.stringify([{ url: '/legacy-key/', title: 'Legacy key', addedAt: '2026-02-01T00:00:00.000Z' }]),
);
const migrated = getBookmarks(base);
check(() => assert.equal(migrated[0]?.url, '/AWSCertificationsWiki/legacy-key/'));
check(() => assert.notEqual(storage.getItem(BOOKMARK_STORAGE_KEY), null));
check(() => assert.equal(storage.getItem(LEGACY_BOOKMARK_STORAGE_KEY), null));
check(() =>
  assert.equal(JSON.parse(storage.getItem(BOOKMARK_STORAGE_KEY) ?? '[]')[0]?.url, '/AWSCertificationsWiki/legacy-key/'),
);

// Reading storage that throws is safe.
const readBlocked = new MemoryStorage();
readBlocked.getItem = () => {
  throw new Error('read blocked');
};
mockWindow.localStorage = readBlocked as unknown as Storage;
check(() => assert.deepEqual(getBookmarks(base), []));
check(() => assert.equal(isBookmarked('/one/', base), false));

// Writing storage that throws is safe and leaves the list unchanged.
const writeBlocked = new MemoryStorage();
writeBlocked.setItem = () => {
  throw new Error('quota exceeded');
};
mockWindow.localStorage = writeBlocked as unknown as Storage;
check(() => assert.deepEqual(addBookmark('/write-blocked/', 'Blocked', base), []));
check(() => assert.deepEqual(removeBookmark('/write-blocked/', base), []));
check(() => assert.equal(isBookmarkStorageAvailable(), false));

// Accessing localStorage itself can throw.
Object.defineProperty(mockWindow, 'localStorage', {
  configurable: true,
  get() {
    throw new Error('storage disabled');
  },
});
check(() => assert.deepEqual(getBookmarks(base), []));
check(() => assert.deepEqual(addBookmark('/disabled/', 'Disabled', base), []));
check(() => assert.equal(isBookmarkStorageAvailable(), false));
Object.defineProperty(mockWindow, 'localStorage', {
  configurable: true,
  writable: true,
  value: storage as unknown as Storage,
});

// No window at all (SSR or a browser with storage blocked entirely).
delete globals.window;
check(() => assert.deepEqual(getBookmarks(base), []));
check(() => assert.deepEqual(addBookmark('/offline/', 'Offline', base), []));
check(() => assert.deepEqual(toggleBookmark('/offline/', 'Offline', base), []));
check(() => assert.equal(isBookmarkStorageAvailable(), false));

// Keyboard/accessibility contract for the drawer and button markup.
// Native <dialog> supplies the modal focus trap; the component adds Escape
// handling, initial focus and focus restoration. These assertions fail if that
// contract is removed from the markup or client script.
const drawerSource = readFileSync(
  new URL('../src/components/BookmarksDrawer.astro', import.meta.url),
  'utf8',
);
const buttonSource = readFileSync(
  new URL('../src/components/BookmarkButton.astro', import.meta.url),
  'utf8',
);

check(() => assert.match(drawerSource, /<dialog/));
check(() => assert.match(drawerSource, /aria-modal="true"/));
check(() => assert.match(drawerSource, /aria-labelledby=/));
check(() => assert.match(drawerSource, /data-bookmarks-open/));
check(() => assert.match(drawerSource, /aria-expanded="false"/));
check(() => assert.match(drawerSource, /data-bookmarks-close/));
check(() => assert.match(drawerSource, /data-bookmarks-list/));
check(() => assert.match(drawerSource, /data-bookmarks-empty/));
check(() => assert.match(drawerSource, /showModal\(\)/));
check(() => assert.match(drawerSource, /addEventListener\('cancel'/));
check(() => assert.match(drawerSource, /key === 'Escape'/));
check(() => assert.match(drawerSource, /key !== 'Tab'/));
check(() => assert.match(drawerSource, /querySelectorAll<HTMLElement>/));
check(() => assert.match(drawerSource, /last\?\.focus\(\)/));
check(() => assert.match(drawerSource, /first\?\.focus\(\)/));
check(() => assert.match(drawerSource, /closeButton\?\.focus\(\)/));
check(() => assert.match(drawerSource, /dialog\.close\(\)/));
check(() => assert.match(drawerSource, /trigger\.focus\(\)/));
check(() => assert.match(buttonSource, /aria-pressed="false"/));
check(() => assert.match(buttonSource, /data-bookmark-button/));
check(() => assert.match(buttonSource, /data-bookmark-label/));
check(() => assert.match(buttonSource, /\bhidden\b/));
check(() => assert.match(buttonSource, /<noscript>/));

console.log(`bookmark tests passed (${checks} assertions)`);
