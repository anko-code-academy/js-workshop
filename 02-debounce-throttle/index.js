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
  // TODO: Implement debounce

  // Step 1: Create a variable to store the timeout ID
  let timeoutID = null;
  // Step 2: Create the debounced function that:
  //   - Clears any existing timeout
  //   - Sets a new timeout to call fn after delay
  //   - Preserves `this` context and arguments
  const debounced = function (...args) {
    const context = this;
    if (timeoutID !== null) {
      clearTimeout(timeoutID);
    }

    timeoutID = setTimeout(() => {
      fn.apply(context, args);
      timeoutID = null;
    }, delay);
  };
  // Step 3: Add a cancel() method to clear pending timeout
  debounced.cancel = function () {
    if (timeoutID !== null) {
      clearTimeout(timeoutID);
      timeoutID = null;
    }
  };
  // Step 4: Return the debounced function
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
  // TODO: Implement throttle

  // Step 1: Create variables to track:
  //   - Whether we're currently in a throttle period
  //   - The timeout ID for cleanup
  let lastCall = 0;
  let timeoutID = null;
  // Step 2: Create the throttled function that:
  //   - If not throttling, execute fn immediately and start throttle period
  //   - If throttling, ignore the call
  //   - Preserves `this` context and arguments
  const throttled = function (...args) {
    const context = this;
    const now = Date.now();

    if (now - lastCall >= limit) {
      fn.apply(context, args);
      lastCall = now;

      if (timeoutID !== null) {
        clearTimeout(timeoutID);
        timeoutID = null;
      }
      return;
    }

    clearTimeout(timeoutID);
    timeoutID = setTimeout(() => {
      fn.apply(context, args);
      lastCall = Date.now();
      timeoutID = null;
    }, limit - (now - lastCall));
  };
  // Step 3: Add a cancel() method to reset throttle state
  throttled.cancel = function () {
    if (timeoutID !== null) {
      clearTimeout(timeoutID);
      timeoutID = null;
    }
    lastCall = 0;
  };
  // Step 4: Return the throttled function
  return throttled;
}

module.exports = { debounce, throttle };
