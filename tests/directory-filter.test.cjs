'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { filterInitiatives, normalize } = require('../js/directory-filter.js');
const { INITIATIVES_DATA } = require('../data/initiatives.js');
const ids = options => filterInitiatives(INITIATIVES_DATA, options).map(r => r.id);

test('no filters returns all records in original order, without mutation', () => {
  const snapshot = JSON.stringify(INITIATIVES_DATA);
  const actual = filterInitiatives(INITIATIVES_DATA);
  assert.deepEqual(actual, INITIATIVES_DATA);
  assert.notEqual(actual, INITIATIVES_DATA);
  assert.equal(JSON.stringify(INITIATIVES_DATA), snapshot);
});
test('normalization handles punctuation, diacritics, and case', () => {
  assert.equal(normalize('  PÚNE—NCR  '), 'pune ncr');
});
test('winter includes sweaters and jackets even without the word winter', () => {
  const records = [{ acceptedItems: ['Sweaters'] }, { acceptedItems: ['Jackets'] }, { acceptedItems: ['Socks'] }];
  assert.equal(filterInitiatives(records, { item: 'Winter' }).length, 2);
  assert.ok(ids({ item: 'Winter' }).includes('init-07'));
});
test('everyday includes shirts and trousers; blankets include quilts', () => {
  assert.ok(ids({ item: 'Everyday' }).includes('init-10'));
  assert.equal(filterInitiatives([{ acceptedItems: ['Quilts'] }], { item: 'Blanket' }).length, 1);
});
test('kids includes children and infant apparel', () => {
  assert.ok(ids({ item: 'Kids' }).includes('init-02'));
  assert.ok(ids({ item: 'Kids' }).includes('init-05'));
});
test('public and sample filters never overlap', () => {
  const publicIds = ids({status: 'public'});
  const sampleIds = ids({status: 'sample'});
  assert.equal(publicIds.length, 8);
  assert.equal(sampleIds.length, 2);
  assert.equal(publicIds.some(id => sampleIds.includes(id)), false);
});
test('missing verification flags are not treated as public', () => {
  assert.deepEqual(filterInitiatives([{}], {status: 'public'}), []);
});
test('national hub filter selects national records only', () => {
  assert.deepEqual(ids({city: 'Pan-India'}), ['init-01','init-02']);
});
test('municipal filter includes nationwide rows and city matches', () => {
  const pune = ids({city: 'Pune'});
  for (const id of ['init-01','init-02','init-05','init-08']) assert.ok(pune.includes(id));
  assert.equal(pune.includes('init-06'), false);
});
test('city matches complete words, not arbitrary substrings', () => {
  assert.deepEqual(filterInitiatives([{ city: 'Other', serviceArea: 'Puner' }], {city: 'Pune'}), []);
});
test('multiple criteria and multi-word search combine with AND', () => {
  assert.deepEqual(ids({city: 'Pune', status: 'sample', item: 'Everyday', method: 'Collection Drive', query: 'cotton pune'}), ['init-08']);
  assert.deepEqual(ids({status: 'public', query: 'South Campus Student'}), []);
});
test('methods are searchable and missing optional fields are safe', () => {
  assert.ok(ids({query: 'courier', method: 'Courier'}).includes('init-01'));
  assert.deepEqual(filterInitiatives([null, {}, {name: 'Example'}], {query: 'example'}), [{name: 'Example'}]);
  assert.throws(() => filterInitiatives(null), TypeError);
});
