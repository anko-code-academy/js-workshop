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
  // TODO: Implement retry with backoff

  const runner = (async () => {
    const {
      maxRetries = 3,
      initialDelay = 1000,
      maxDelay = 30000,
      backoff = "exponential",
      jitter = false,
      retryIf = () => true,
      onRetry = () => {},
    } = options;

    let lastError;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error;

        if (attempt >= maxRetries || !retryIf(error)) {
          throw error;
        }

        onRetry(error, attempt + 1);

        let delay = calculateDelay(backoff, attempt + 1, initialDelay);
        delay = Math.min(delay, maxDelay);
        if (jitter) {
          delay = applyJitter(delay);
        }

        await sleep(delay);
      }
    }
    throw lastError;
  })();

  // Step 2: Initialize attempt counter and last error

  // Step 3: Loop up to maxRetries + 1 (initial attempt + retries)

  // Step 4: Try to execute fn
  // - On success: return result
  // - On error: check if should retry

  // Step 5: If should retry:
  // - Call onRetry callback
  // - Calculate delay based on backoff strategy
  // - Apply maxDelay cap
  // - Apply jitter if enabled
  // - Wait for delay
  // - Continue to next attempt

  // Step 6: If all retries exhausted, throw last error
  runner.catch(() => {});
  return runner;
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
  // TODO: Implement delay calculation

  // Fixed: delay = initialDelay
  // Linear: delay = initialDelay * attempt
  // Exponential: delay = initialDelay * 2^(attempt-1)

  switch (strategy) {
    case "fixed":
      return initialDelay;

    case "linear":
      return initialDelay * attempt;

    case "exponential":
    default:
      return initialDelay * Math.pow(2, attempt - 1);
  }
}

/**
 * Apply jitter to delay
 *
 * @param {number} delay - Base delay in ms
 * @returns {number} Delay with random jitter (0-25% added)
 */
function applyJitter(delay) {
  // TODO: Add 0-25% random jitter
  // return delay * (1 + Math.random() * 0.25);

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
