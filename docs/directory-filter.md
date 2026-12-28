# Reusable directory filter

The Aanchal directory now uses a dependency-free, DOM-independent filter function. It works in a browser (through the `AanchalDirectory` global) or Node.js (CommonJS). It preserves the existing record order and does not mutate records.

```js
const { filterInitiatives } = require('./js/directory-filter.js');
const records = [
  { name: 'Illustrative drive', city: 'Pune', isDemoSample: true,
    acceptedItems: ['Sweaters'], donationMethods: ['Collection Drive'] }
];
const results = filterInitiatives(records, {
  city: 'Pune',
  item: 'Winter',
  status: 'sample',
  query: 'sweater'
});
// results contains the illustrative drive
```

Supported options are `query`, `city`, `item`, `method`, and `status` (public or sample). Omitted options or `all` do not restrict matches. Query terms may match different searchable fields; every term must match. The predefined clothing-category patterns are deliberately simple and are not a substitute for checking the collecting organization's own acceptance policies.

Run regression tests: `node --test tests/directory-filter.test.cjs` (Node.js 20+).

This module is not yet published to a package registry. Repository usage terms apply; the owner should select an appropriate license before external package publication.
