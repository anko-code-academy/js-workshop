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
  if (typeof value !== "object" || value === null) {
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
    const clone = new Map();
    visited.set(value, clone);
    for (const [k, v] of value) {
      clone.set(deepClone(k, visited), deepClone(v, visited));
    }
    return clone;
  }

  // Step 6: Handle Set objects
  // Create a new Set and deep clone each value
  if (value instanceof Set) {
    const clone = new Set();
    visited.set(value, clone);
    for (const item of value) {
      clone.add(deepClone(item, visited));
    }
    return clone;
  }

  // Step 7: Handle Arrays
  // Create a new array and deep clone each element
  if (Array.isArray(value)) {
    const clone = [];
    visited.set(value, clone);
    for (let i = 0; i < value.length; i++) {
      clone[i] = deepClone(value[i], visited);
    }
    return clone;
  }

  // Step 8: Handle plain Objects
  // Create a new object and deep clone each property
  const clone = {};
  visited.set(value, clone);
  for (const key in value) {
    if (Object.prototype.hasOwnProperty.call(value, key)) {
      clone[key] = deepClone(value[key], visited);
    }
  }

  const everyKeys = Object.getOwnPropertyNames(value);
  for (const key of everyKeys) {
    if (!(key in clone)) {
      const desc = Object.getOwnPropertyDescriptor(value, key);
      Object.defineProperty(clone, key, {
        ...desc,
        value: deepClone(decs.value, visited),
      });
    }
  }
  return clone;
}

module.exports = { deepClone };
