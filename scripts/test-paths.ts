import assert from 'node:assert/strict';
import { withBase } from '../src/lib/paths.ts';

const base = '/AWSCertificationsWiki';

assert.equal(withBase('/', base), '/AWSCertificationsWiki/');
assert.equal(withBase('', base), '/AWSCertificationsWiki/');
assert.equal(withBase('/certifications/', base), '/AWSCertificationsWiki/certifications/');
assert.equal(withBase('certifications', base), '/AWSCertificationsWiki/certifications');
assert.equal(withBase('/AWSCertificationsWiki/certifications/', base), '/AWSCertificationsWiki/certifications/');
assert.equal(withBase('/AWSCertificationsWiki', base), '/AWSCertificationsWiki');
assert.equal(withBase('//certifications//saa-c03/', base), '/AWSCertificationsWiki/certifications/saa-c03/');
assert.equal(withBase('/vouchers-discounts/', '/'), '/vouchers-discounts/');
assert.equal(withBase('vouchers-discounts', ''), '/vouchers-discounts');
assert.equal(withBase('/x/', '/AWSCertificationsWiki/'), '/AWSCertificationsWiki/x/');
assert.equal(withBase('https://aws.amazon.com/certification/', base), 'https://aws.amazon.com/certification/');

console.log('withBase tests passed (11 assertions)');
