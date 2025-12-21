/**
 * Middleware Pipeline Implementation
 *
 * An Express/Koa-style middleware pipeline.
 */
class Pipeline {
  constructor() {
    // TODO: Initialize middleware array
    // this.middleware = [];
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

    if (typeof fn !== 'function') {
      throw new TypeError('Middleware must be a function');
    }
    this.middleware.push(fn);
    return this;
    //return null; // Broken: should return this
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

    const middleware = this.middleware;

    function dispatch(index) {
      const fn = middleware[index];
      if (!fn) return Promise.resolve();

      try {
        return Promise.resolve(
          fn(context, () => dispatch(index + 1))
        );
      } catch (err) {
        return Promise.reject(err);
      }
    }

    return dispatch(0);
    // Broken: rejects instead of resolving
    //return Promise.reject(new Error("Not implemented"));
  }

  /**
   * Compose middleware into a single function
   * @returns {Function} Composed middleware function
   */
  compose() {
    // TODO: Implement compose

    // Return a function that takes context and runs the pipeline

    if (!Array.isArray(middleware)) {
      throw new TypeError('Middleware must be an array');
    }

    for (const fn of middleware) {
      if (typeof fn !== 'function') {
        throw new TypeError('Middleware must be a functions');
      }
    }

    return function (context) {
      function dispatch(index) {
        const fn = middleware[index];
        if (!fn) return Promise.resolve();

        try {
          return Promise.resolve(
            fn(context, () => dispatch(index + 1))
          );
        } catch (err) {
          return Promise.reject(err);
        }
      }

      return dispatch(0);
    };
    //return (context) => this.run(context);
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

  return function (context) {
    function dispatch(index) {
      // TODO: Implement dispatch

      // Step 1: Get middleware at index
      // Step 2: If none, return resolved promise
      // Step 3: Create next function = () => dispatch(index + 1)
      // Step 4: Call middleware with (context, next)
      // Step 5: Return as promise

      const fn = middleware[index];
      if (!fn) return Promise.resolve();

      try {
        return Promise.resolve(
          fn(context, () => dispatch(index + 1))
        );
      } catch (err) {
        return Promise.reject(err);
      }
      // Broken: rejects instead of resolving
      //return Promise.reject(new Error("Not implemented"));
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

  return function (ctx, next) {
    if (condition(ctx)) {
      return middleware(ctx, next);
    }
    return next();
  };
  // return (ctx, next) => {
  //   throw new Error("Not implemented");
  // };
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

  return async function (ctx, next) {
    try {
      await next();
    } catch (err) {
      errorHandler(err, ctx);
    }
  };
  // return async (ctx, next) => {
  //   throw new Error("Not implemented");
  // };
}

module.exports = {
  Pipeline,
  compose,
  when,
  errorMiddleware,
};
