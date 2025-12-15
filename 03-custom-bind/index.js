/**
 * Custom Bind Implementation
 *
 * Creates a new function that, when called, has its `this` keyword set to
 * the provided context, with a given sequence of arguments preceding any
 * provided when the new function is called.
 *
 * @param {Function} fn - The function to bind
 * @param {*} context - The value to bind as `this`
 * @param {...*} boundArgs - Arguments to prepend to the bound function
 * @returns {Function} A new bound function
 */
function customBind(fn, context, ...boundArgs) {
  if (typeof fn !== "function") {
    throw new TypeError("customBind requires a function");
  }

  function boundFunction(...args) {
    const allArgs = [...boundArgs, ...args];

    // Check if called as constructor (with new)
    if (new.target) {
      return fn.apply(this, allArgs);
    }

    return fn.apply(context, allArgs);
  }

  // Preserve prototype for constructor usage
  if (fn.prototype) {
    boundFunction.prototype = Object.create(fn.prototype);
  }

  return boundFunction;
}

/**
 * BONUS: Prototype Method Implementation
 *
 * Add customBind to Function.prototype so it can be called as:
 * myFunction.customBind(context, ...args)
 */

// Uncomment and implement:
// Function.prototype.customBind = function(context, ...boundArgs) {
//   // Your implementation
// };

module.exports = { customBind };
