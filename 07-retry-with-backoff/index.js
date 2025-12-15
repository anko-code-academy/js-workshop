/**
 * Retry with Backoff Implementation
 *
 * Retries a failing async operation with configurable backoff strategy.
 *
 * @param {Function} fn - Async function to retry
 * @param {Object} [options] - Retry options
 * @param {number} [options.maxRetries=3] - Maximum retry attempts
 * @param {number} [options.initialDelay=1000] - Initial delay in ms
 * @param {number} [options.maxDelay=30000] - Maximum delay cap in ms
 * @param {string} [options.backoff='exponential'] - Backoff strategy
 * @param {boolean} [options.jitter=false] - Add randomness to delay
 * @param {Function} [options.retryIf] - Function to decide if should retry
 * @param {Function} [options.onRetry] - Called before each retry
 * @returns {Promise} Result of fn or throws last error
 */
function retry(fn, options = {}) {
  const {
    maxRetries = 3,
    initialDelay = 1000,
    maxDelay = 30000,
    backoff = 'exponential',
    jitter = false,
    retryIf = () => true,
    onRetry = () => {}
  } = options;

  return new Promise((resolve, reject) => {
    let attempt = 0;

    const handleError = (error) => {
      const isLastAttempt = attempt >= maxRetries;
      const shouldRetry = retryIf(error);

      if (isLastAttempt || !shouldRetry) {
        reject(error);
        return;
      }

      // Call onRetry callback before waiting
      onRetry(error, attempt + 1);

      // Calculate delay
      let delay = calculateDelay(backoff, attempt + 1, initialDelay);

      // Apply maxDelay cap
      delay = Math.min(delay, maxDelay);

      // Apply jitter if enabled
      if (jitter) {
        delay = applyJitter(delay);
      }

      attempt++;

      // Wait before next attempt
      setTimeout(tryExecute, delay);
    };

    const tryExecute = () => {
      let result;
      try {
        result = fn();
      } catch (error) {
        handleError(error);
        return;
      }

      // Handle both sync and async results
      Promise.resolve(result).then(resolve, handleError);
    };

    // Start execution immediately
    tryExecute();
  });
}

/**
 * Calculate delay based on backoff strategy
 *
 * @param {string} strategy - 'fixed', 'linear', or 'exponential'
 * @param {number} attempt - Current attempt number (1-based)
 * @param {number} initialDelay - Base delay in ms
 * @returns {number} Calculated delay in ms
 */
function calculateDelay(strategy, attempt, initialDelay) {
  switch (strategy) {
    case 'fixed':
      return initialDelay;
    case 'linear':
      return initialDelay * attempt;
    case 'exponential':
      return initialDelay * Math.pow(2, attempt - 1);
    default:
      return initialDelay;
  }
}

/**
 * Apply jitter to delay
 *
 * @param {number} delay - Base delay in ms
 * @returns {number} Delay with random jitter (0-25% added)
 */
function applyJitter(delay) {
  return delay * (1 + Math.random() * 0.25);
}

/**
 * Helper: Sleep for specified milliseconds
 *
 * @param {number} ms - Milliseconds to sleep
 * @returns {Promise} Resolves after delay
 */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = { retry, calculateDelay, applyJitter, sleep };
