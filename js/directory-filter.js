/* Aanchal directory filtering: pure, dependency-free functions for browsers and Node. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AanchalDirectory = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function normalize(value) {
    return String(value ?? '')
      .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }

  const clothingPatterns = {
    everyday: /\b(?:everyday|daily wear|casual|shirts?|trousers?|pants?|kurt[ai]s?|cotton clothing)\b/,
    winter: /\b(?:winter|wooll?ens?|jackets?|sweaters?|cardigans?|coats?|hoodies|shawls?|thermal|blankets?|quilts?|mufflers?)\b/,
    blanket: /\b(?:blankets?|quilts?)\b/,
    kids: /\b(?:kids|children|infants?|school bags?|school clothes|school kits?)\b/,
    sarees: /\b(?:sarees?|saris?|dhotis?|ethnic wear)\b/,
    footwear: /\b(?:footwear|shoes?|sandals?)\b/
  };

  const list = value => Array.isArray(value) ? value : [];
  const selected = value => {
    const v = normalize(value);
    return v && v !== 'all' ? v : '';
  };

  /** Filter records without mutating them; all selected criteria must match. */
  function filterInitiatives(records, options = {}) {
    if (!Array.isArray(records)) throw new TypeError('records must be an array');
    const query = normalize(options.query).split(/\s+/).filter(Boolean);
    const city = selected(options.city);
    const item = selected(options.item);
    const method = selected(options.method);
    const status = selected(options.status);
    return records.filter(record => {
      if (!record || typeof record !== 'object') return false;
      const recordCity = normalize(record.city);
      const area = normalize(record.serviceArea);
      if (city === 'pan india' && recordCity !== city) return false;
      if (city && city !== 'pan india') {
        const areaIncludesCity = (' ' + area + ' ').includes(' ' + city + ' ');
        if (recordCity !== city && recordCity !== 'pan india' && !areaIncludesCity) return false;
      }
      if (status === 'sample' && record.isDemoSample !== true) return false;
      if (status === 'public' && record.isDemoSample !== false) return false;
      if (method && !list(record.donationMethods).some(m => normalize(m).includes(method))) return false;
      const items = list(record.acceptedItems).map(normalize);
      if (item && !items.some(i => Object.hasOwn(clothingPatterns, item)
        ? clothingPatterns[item].test(i)
        : i.includes(item))) return false;
      if (query.length) {
        const corpus = normalize([
          record.name, record.city, record.serviceArea, record.tagline,
          record.description, ...list(record.acceptedItems), ...list(record.donationMethods)
        ].join(' '));
        if (!query.every(term => corpus.includes(term))) return false;
      }
      return true;
    });
  }

  return Object.freeze({ filterInitiatives, normalize });
});
