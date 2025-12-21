/**
 * Deep Clone Implementation
 *
 * Create a deep copy of any JavaScript value, including nested objects,
 * arrays, and special types like Date, RegExp, Map, and Set.
 *
 * @param {*} value - The value to clone
 * @param {WeakMap} [visited] - WeakMap to track circular references (used internally)
 * @returns {*} A deep clone of the input value
 */
function deepClone(value, visited = new WeakMap()) {
  // TODO: Implement deep cloning

  // Step 1: Handle primitives (return as-is)
  // Primitives: null, undefined, number, string, boolean, symbol, bigint

  if (value === null || typeof value !== 'object') {
    return value;
  }

  // Step 2: Check for circular references using the visited WeakMap
  // If we've seen this object before, return the cached clone
  
  if (visited.has(value)) {
    return visited.get(value);
  }
   
  // Step 3: Handle Date objects
  // Create a new Date with the same time value

  if (value instanceof Date) {
    return new Date(value.getTime());
  }

  // Step 4: Handle RegExp objects
  // Create a new RegExp with the same source and flags

  if (value instanceof RegExp) {
    return new RegExp(value.source, value.flags);
  }

  // Step 5: Handle Map objects
  // Create a new Map and deep clone each key-value pair

  if (value instanceof Map) {
    const result = new Map();
    visited.set(value, result);

    value.forEach((val, key) => {
      result.set(deepClone(key, visited), deepClone(val, visited))
    });

    return result;
  }

  // Step 6: Handle Set objects
  // Create a new Set and deep clone each value

  if (value instanceof Set) {
    const result = new Set();
    visited.set(value, result);

    value.forEach((val) => {
      result.add(deepClone(val, visited))
    });

    return result;
  }

  // Step 7: Handle Arrays
  // Create a new array and deep clone each element

  if (value instanceof Array) {
    const result = new Array();
    visited.set(value, result);

    for (let i = 0; i < value.length; i++) {
      result[i] = deepClone(value[i], visited);
    }

    return result;
  }

  // Step 8: Handle plain Objects
  // Create a new object and deep clone each property

  if (value instanceof Object) {
    const result = new Object();
    visited.set(value, result);

    for (const key in value) {
      result[key] = deepClone(value[key], visited);
    }

    return result;
  }
  
  //return undefined; // Broken: Replace with your implementation
}

module.exports = { deepClone };
