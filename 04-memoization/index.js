/**
 * Memoization Implementation
 *
 * Creates a memoized version of a function that caches results based on arguments.
 *
 * @param {Function} fn - The function to memoize
 * @param {Object} [options] - Optional configuration
 * @param {number} [options.maxSize] - Maximum number of cached entries
 * @param {number} [options.ttl] - Time-to-live for cache entries in milliseconds
 * @param {Function} [options.keyGenerator] - Custom function to generate cache keys
 * @returns {Function} Memoized function with cache control methods
 */
function memoize(fn, options = {}) {
  const { maxSize, ttl, keyGenerator } = options;
  const cache = new Map();

  const defaultKeyGenerator = (args) => JSON.stringify(args);
  const getKey = keyGenerator || defaultKeyGenerator;

  function memoized(...args) {
    const key = getKey(args);

    if (cache.has(key)) {
      const entry = cache.get(key);

      // Check TTL expiration
      if (ttl && Date.now() - entry.timestamp > ttl) {
        cache.delete(key);
      } else {
        return entry.value;
      }
    }

    // Call original function
    const result = fn.apply(this, args);

    // Evict oldest if maxSize reached
    if (maxSize && cache.size >= maxSize) {
      const oldestKey = cache.keys().next().value;
      cache.delete(oldestKey);
    }

    // Store result with timestamp
    cache.set(key, { value: result, timestamp: Date.now() });

    return result;
  }

  memoized.cache = {
    clear: () => cache.clear(),
    delete: (key) => cache.delete(key),
    has: (key) => cache.has(key),
    get size() {
      return cache.size;
    },
  };

  return memoized;
}

module.exports = { memoize };
