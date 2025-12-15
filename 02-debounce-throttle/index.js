/**
 * Debounce Implementation
 *
 * Creates a debounced function that delays invoking `fn` until after `delay`
 * milliseconds have elapsed since the last time the debounced function was called.
 *
 * @param {Function} fn - The function to debounce
 * @param {number} delay - The delay in milliseconds
 * @returns {Function} The debounced function with a cancel() method
 */
function debounce(fn, delay) {
  let timeoutId = null;

  function debounced(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  }

  debounced.cancel = function () {
    clearTimeout(timeoutId);
    timeoutId = null;
  };

  return debounced;
}

/**
 * Throttle Implementation
 *
 * Creates a throttled function that only invokes `fn` at most once per
 * every `limit` milliseconds.
 *
 * @param {Function} fn - The function to throttle
 * @param {number} limit - The time limit in milliseconds
 * @returns {Function} The throttled function with a cancel() method
 */
function throttle(fn, limit) {
  let isThrottling = false;
  let timeoutId = null;

  function throttled(...args) {
    if (!isThrottling) {
      fn.apply(this, args);
      isThrottling = true;
      timeoutId = setTimeout(() => {
        isThrottling = false;
      }, limit);
    }
  }

  throttled.cancel = function () {
    clearTimeout(timeoutId);
    isThrottling = false;
    timeoutId = null;
  };

  return throttled;
}

module.exports = { debounce, throttle };
