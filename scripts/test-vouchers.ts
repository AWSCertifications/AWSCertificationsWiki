import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BUILD_REFERENCE_DATE, BUILD_REFERENCE_ISO, BUILD_REFERENCE_TIMESTAMP } from '../src/data/build-reference.ts';
import { splitVouchersByExpiry, VOUCHERS, zonedTimeToUtcMs, type VoucherBuckets, type VoucherEntry } from '../src/data/vouchers.ts';

let checks = 0;
const check = (assertion: () => void) => {
  assertion();
  checks += 1;
};
const ids = (bucket: VoucherBuckets, key: keyof VoucherBuckets) => bucket[key].map((voucher) => voucher.id);
const at = (iso: string, list: readonly VoucherEntry[] = VOUCHERS) => splitVouchersByExpiry(list, new Date(iso));

check(() => assert.match(BUILD_REFERENCE_TIMESTAMP, /^\d{4}-\d{2}-\d{2}T/));
check(() => assert.equal(BUILD_REFERENCE_ISO, BUILD_REFERENCE_TIMESTAMP.slice(0, 10)));
check(() => assert.ok(!Number.isNaN(BUILD_REFERENCE_DATE.getTime())));

// Normal active day: only the conditional APCR offer is active.
const normal = at('2026-12-19T12:00:00Z');
check(() => assert.deepEqual(ids(normal, 'active'), ['apcr-2026']));
check(() => assert.deepEqual(ids(normal, 'redemption').sort(), ['cee-ai-get-certified-2026', 'q2-2026-professional-specialty-retake', 'reinvent-2026-in-person'].sort()));
check(() => assert.deepEqual(ids(normal, 'expired'), ['aif2cloud-2026']));

// APCR ends at 17:00 Pacific in standard time (UTC-8 = 2027-01-01T01:00:00Z).
check(() => assert.equal(zonedTimeToUtcMs('2026-12-31', '17:00', 'America/Los_Angeles'), Date.parse('2027-01-01T01:00:00.000Z')));
check(() => assert.deepEqual(ids(at('2026-12-31T16:30:00-08:00'), 'active'), ['apcr-2026']));
check(() => assert.deepEqual(ids(at('2027-01-01T00:59:59.999Z'), 'active'), ['apcr-2026']));
check(() => assert.deepEqual(ids(at('2027-01-01T01:00:00.000Z'), 'active'), []));
check(() => assert.ok(ids(at('2027-01-01T01:00:00.000Z'), 'expired').includes('apcr-2026')));
check(() => assert.ok(ids(at('2027-01-01T01:00:00.001Z'), 'expired').includes('apcr-2026')));

// Pacific daylight time is UTC-7; the conversion reflects the date's offset.
check(() => assert.equal(zonedTimeToUtcMs('2026-07-01', '17:00', 'America/Los_Angeles'), Date.parse('2026-07-02T00:00:00.000Z')));
check(() => assert.equal(zonedTimeToUtcMs('2026-12-31', '17:00', 'UTC'), Date.parse('2026-12-31T17:00:00.000Z')));
check(() => assert.equal(zonedTimeToUtcMs('not-a-date', '17:00', 'UTC'), null));
check(() => assert.equal(zonedTimeToUtcMs('2026-12-31', '25:00', 'UTC'), null));
check(() => assert.equal(zonedTimeToUtcMs('2026-12-31', '17:00', 'Mars/Olympus'), null));
check(() => assert.equal(zonedTimeToUtcMs('2026-12-31', '17:60', 'UTC'), null));
check(() => assert.equal(zonedTimeToUtcMs('2026-12-31', '7:00', 'UTC'), null));

// re:Invent expires exactly at 23:59 Pacific on 2027-01-31 (PST = 2027-02-01T07:59:00Z).
check(() => assert.equal(zonedTimeToUtcMs('2027-01-31', '23:59', 'America/Los_Angeles'), Date.parse('2027-02-01T07:59:00.000Z')));
check(() => assert.ok(ids(at('2027-02-01T07:58:59.999Z'), 'redemption').includes('reinvent-2026-in-person')));
check(() => assert.ok(ids(at('2027-02-01T07:59:00.000Z'), 'expired').includes('reinvent-2026-in-person')));
check(() => assert.ok(ids(at('2027-02-01T07:59:00.001Z'), 'expired').includes('reinvent-2026-in-person')));

// Q2 purchase deadline is 2026-06-30 at 16:00 UTC; redemption remains open afterwards.
check(() => assert.ok(ids(at('2026-04-14T23:59:00Z'), 'redemption').includes('q2-2026-professional-specialty-retake')));
check(() => assert.ok(ids(at('2026-04-15T00:00:00Z'), 'redemption').includes('q2-2026-professional-specialty-retake')));
check(() => assert.ok(ids(at('2026-06-30T15:59:59.999Z'), 'redemption').includes('q2-2026-professional-specialty-retake')));
check(() => assert.ok(ids(at('2026-06-30T16:00:00.000Z'), 'redemption').includes('q2-2026-professional-specialty-retake')));
check(() => assert.ok(ids(at('2026-12-31T23:59:00Z'), 'redemption').includes('q2-2026-professional-specialty-retake')));
check(() => assert.ok(ids(at('2027-04-30T23:59:00Z'), 'redemption').includes('q2-2026-professional-specialty-retake')));
check(() => assert.ok(ids(at('2027-05-01T00:00:00Z'), 'expired').includes('q2-2026-professional-specialty-retake')));

// Closed-to-new-purchases CEE voucher remains redeemable through 2027-01-30 date-only end of UTC day.
check(() => assert.ok(ids(at('2027-01-30T23:59:59.999Z'), 'redemption').includes('cee-ai-get-certified-2026')));
check(() => assert.ok(ids(at('2027-01-31T00:00:00.000Z'), 'expired').includes('cee-ai-get-certified-2026')));

// Active voucher with an exact purchase deadline closes at the exact UTC minute.
const apcr = VOUCHERS.find((voucher) => voucher.id === 'apcr-2026');
assert.ok(apcr);
const purchaseTimed: VoucherEntry = {
  ...apcr,
  startsAt: '2026-04-15',
  expiresAt: '2026-12-31',
  expiresAtTime: undefined,
  expiresAtTimeZone: undefined,
  purchaseDeadline: '2026-06-30',
  purchaseDeadlineTime: '16:00',
  purchaseDeadlineTimeZone: 'UTC',
};
check(() => assert.deepEqual(ids(at('2026-06-30T15:59:59.999Z', [purchaseTimed]), 'active'), ['apcr-2026']));
check(() => assert.deepEqual(ids(at('2026-06-30T16:00:00.000Z', [purchaseTimed]), 'active'), []));
check(() => assert.deepEqual(ids(at('2026-06-30T16:00:00.000Z', [purchaseTimed]), 'redemption'), ['apcr-2026']));
check(() => assert.deepEqual(ids(at('2026-06-30T16:00:00.001Z', [purchaseTimed]), 'redemption'), ['apcr-2026']));

// Date-only expiry remains open through the UTC day and closes at next UTC midnight.
const dateOnly: VoucherEntry = {
  ...apcr,
  startsAt: '2026-01-01',
  expiresAt: '2026-12-31',
  expiresAtTime: undefined,
  expiresAtTimeZone: undefined,
  purchaseDeadline: null,
  purchaseDeadlineTime: undefined,
  purchaseDeadlineTimeZone: undefined,
};
check(() => assert.deepEqual(ids(at('2026-12-31T23:59:59.999Z', [dateOnly]), 'active'), ['apcr-2026']));
check(() => assert.deepEqual(ids(at('2027-01-01T00:00:00.000Z', [dateOnly]), 'active'), []));
check(() => assert.deepEqual(ids(at('2027-01-01T00:00:00.000Z', [dateOnly]), 'expired'), ['apcr-2026']));

// Malformed explicit time or an invalid timezone makes an offer unverified, not date-only.
const invalidZone: VoucherEntry = { ...apcr, expiresAtTime: '17:00', expiresAtTimeZone: 'Mars/Olympus' };
const invalidTime: VoucherEntry = { ...apcr, expiresAtTime: '25:00', expiresAtTimeZone: 'UTC' };
const missingZone: VoucherEntry = { ...apcr, expiresAtTime: '17:00', expiresAtTimeZone: undefined };
const invalidPurchase: VoucherEntry = {
  ...purchaseTimed,
  purchaseDeadlineTimeZone: 'Mars/Olympus',
};
for (const invalidEntry of [invalidZone, invalidTime, missingZone, invalidPurchase]) {
  check(() => assert.deepEqual(ids(at('2026-12-19T12:00:00Z', [invalidEntry]), 'unverified'), ['apcr-2026']));
  check(() => assert.deepEqual(ids(at('2026-12-19T12:00:00Z', [invalidEntry]), 'active'), []));
}

// An upcoming active offer does not become active before its start day.
const future: VoucherEntry[] = [{ ...apcr, availabilityStatus: 'upcoming', startsAt: '2026-12-20', expiresAt: '2026-12-31', expiresAtTime: undefined, expiresAtTimeZone: undefined }];
check(() => assert.deepEqual(splitVouchersByExpiry(future, new Date('2026-12-19T23:59:59Z')).active, []));
check(() => assert.equal(splitVouchersByExpiry(future, new Date('2026-12-19T23:59:59Z')).upcoming.length, 1));
check(() => assert.equal(splitVouchersByExpiry(future, new Date('2026-12-20T00:00:00Z')).active.length, 1));

// All voucher pages and exports use the shared build reference instead of per-page clocks.
const voucherTable = readFileSync(new URL('../src/components/VoucherTable.astro', import.meta.url), 'utf8');
const markdownExport = readFileSync(new URL('../src/lib/markdown-export.ts', import.meta.url), 'utf8');
const pages = ['active', 'archive', 'index'].map((name) =>
  readFileSync(new URL(`../src/content/docs/vouchers/${name}.mdx`, import.meta.url), 'utf8')
);
check(() => assert.match(voucherTable, /BUILD_REFERENCE_DATE/));
check(() => assert.match(markdownExport, /BUILD_REFERENCE_DATE/));
for (const page of pages) {
  check(() => assert.doesNotMatch(page, /referenceDate=\{new Date\(\)\}/));
  check(() => assert.doesNotMatch(page, /new Date\(\)/));
}

// Invalid reference dates never activate an offer.
const invalid = splitVouchersByExpiry(VOUCHERS, new Date('not-a-date'));
check(() => assert.equal(invalid.active.length, 0));
check(() => assert.equal(invalid.redemption.length, 0));

console.log(`voucher tests passed (${checks} assertions)`);
