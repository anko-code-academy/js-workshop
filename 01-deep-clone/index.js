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
  // Step 1: Handle primitives (return as-is)
  if (value === null || typeof value !== 'object') {
    return value;
  }

  // Step 2: Check for circular references using the visited WeakMap
  if (visited.has(value)) {
    return visited.get(value);
  }

  // Step 3: Handle Date objects
  if (value instanceof Date) {
    return new Date(value.getTime());
  }

  // Step 4: Handle RegExp objects
  if (value instanceof RegExp) {
    return new RegExp(value.source, value.flags);
  }

  // Step 5: Handle Map objects
  if (value instanceof Map) {
    const clonedMap = new Map();
    visited.set(value, clonedMap);
    for (const [key, val] of value) {
      clonedMap.set(deepClone(key, visited), deepClone(val, visited));
    }
    return clonedMap;
  }

  // Step 6: Handle Set objects
  if (value instanceof Set) {
    const clonedSet = new Set();
    visited.set(value, clonedSet);
    for (const val of value) {
      clonedSet.add(deepClone(val, visited));
    }
    return clonedSet;
  }

  // Step 7: Handle Arrays
  if (Array.isArray(value)) {
    const clonedArray = [];
    visited.set(value, clonedArray);
    for (let i = 0; i < value.length; i++) {
      clonedArray[i] = deepClone(value[i], visited);
    }
    return clonedArray;
  }

  // Step 8: Handle plain Objects
  const clonedObj = {};
  visited.set(value, clonedObj);
  for (const key in value) {
    if (Object.prototype.hasOwnProperty.call(value, key)) {
      clonedObj[key] = deepClone(value[key], visited);
    }
  }
  return clonedObj;
}

module.exports = { deepClone };
