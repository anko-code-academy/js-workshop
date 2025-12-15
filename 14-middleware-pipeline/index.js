/**
 * Middleware Pipeline Implementation
 *
 * An Express/Koa-style middleware pipeline.
 */
class Pipeline {
  constructor() {
    // TODO: Initialize middleware array
    this.middleware = [];
  }

  /**
   * Add middleware to the pipeline
   * @param {Function} fn - Middleware function (ctx, next) => {}
   * @returns {Pipeline} this (for chaining)
   */
  use(fn) {
    // TODO: Implement use

    // Step 1: Validate fn is a function

    // Step 2: Add to middleware array

    // Step 3: Return this for chaining

    if (typeof fn !== "function") {
      throw new TypeError("Middleware must be a function");
    }
    this.middleware.push(fn);
    return this;
  }

  /**
   * Execute the pipeline with given context
   * @param {Object} context - Context object passed to all middleware
   * @returns {Promise} Resolves when pipeline completes
   */
  run(context) {
    // TODO: Implement run

    // Step 1: Create a dispatch function that:
    //   - Takes an index
    //   - Gets middleware at that index
    //   - If no middleware, resolve
    //   - Otherwise, call middleware with context and next function
    //   - next = () => dispatch(index + 1)

    // Step 2: Start dispatch at index 0

    // Step 3: Return promise for async support

    // Broken: rejects instead of resolving
    const middleware = this.middleware;

    function dispatch(index) {
      if (index >= middleware.length) {
        return Promise.resolve();
      }

      const fn = middleware[index];

      let called = false;
      const next = () => {
        if (called) {
          return Promise.reject(new Error("next() called multiple times"));
        }
        called = true;
        return dispatch(index + 1);
      };

      try {
        const result = fn(context, next);
        return Promise.resolve(result);
      } catch (err) {
        return Promise.reject(err);
      }
    }

    return dispatch(0);
  }

  /**
   * Compose middleware into a single function
   * @returns {Function} Composed middleware function
   */
  compose() {
    // TODO: Implement compose

    // Return a function that takes context and runs the pipeline

    return (context) => this.run(context);
  }
}

/**
 * Compose function (standalone)
 *
 * Composes an array of middleware into a single function.
 *
 * @param {Function[]} middleware - Array of middleware functions
 * @returns {Function} Composed function (context) => Promise
 */
function compose(middleware) {
  // TODO: Implement compose

  // Validate all items are functions

  // Return a function that:
  // - Takes context
  // - Creates dispatch(index) that calls middleware[index]
  // - Returns dispatch(0)

  middleware.forEach((fn) => {
    if (typeof fn !== "function") {
      throw new TypeError("Middleware must be composed of functions");
    }
  });

  return function (context) {
    function dispatch(index) {
      // TODO: Implement dispatch

      // Step 1: Get middleware at index
      // Step 2: If none, return resolved promise
      // Step 3: Create next function = () => dispatch(index + 1)
      // Step 4: Call middleware with (context, next)
      // Step 5: Return as promise

      // Broken: rejects instead of resolving
      if (index >= middleware.length) {
        return Promise.resolve();
      }

      const fn = middleware[index];

      // Prevent multiple calls to next()
      let called = false;
      const next = () => {
        if (called) {
          return Promise.reject(new Error("next() called multiple times"));
        }
        called = true;
        return dispatch(index + 1);
      };

      try {
        const result = fn(context, next);
        return Promise.resolve(result);
      } catch (err) {
        return Promise.reject(err);
      }
    }

    return dispatch(0);
  };
}

/**
 * Create a middleware that runs conditionally
 *
 * @param {Function} condition - (ctx) => boolean
 * @param {Function} middleware - Middleware to run if condition is true
 * @returns {Function} Conditional middleware
 */
function when(condition, middleware) {
  // TODO: Implement when

  // Return middleware that:
  // - Checks condition(ctx)
  // - If true, runs middleware
  // - If false, just calls next()
  if (typeof condition !== "function" || typeof middleware !== "function") {
    throw new TypeError("condition and middleware must be functions");
  }

  return (ctx, next) => {
    if (condition(ctx)) {
      return Promise.resolve(middleware(ctx, next));
    } else {
      return next();
    }
  };
}

/**
 * Create a middleware that handles errors
 *
 * @param {Function} errorHandler - (error, ctx) => {}
 * @returns {Function} Error handling middleware
 */
function errorMiddleware(errorHandler) {
  // TODO: Implement errorMiddleware

  // Return middleware that:
  // - Wraps next() in try/catch
  // - Calls errorHandler if error thrown
  if (typeof errorHandler !== "function") {
    throw new TypeError("Error handler must be a function");
  }

  return async (ctx, next) => {
    try {
      await next();
    } catch (err) {
      try {
        const result = errorHandler(err, ctx);
        await Promise.resolve(result);
      } catch (handlerErr) {
        throw handlerErr;
      }
    }
  };
}

module.exports = {
  Pipeline,
  compose,
  when,
  errorMiddleware,
};
