/**
 * Proxy Pattern Implementation
 */

/**
 * Create a validating proxy
 *
 * @param {Object} target - Target object
 * @param {Object} validators - Map of property name to validator function
 * @returns {Proxy} Proxy that validates on set
 */
function createValidatingProxy(target, validators) {
  // TODO: Implement validating proxy

  // Create a Proxy with a handler that:
  // - On 'set': check if validator exists for property
  //   - If validator returns false, throw Error
  //   - Otherwise, set the property
  // - On 'get': return property value normally

  return new Proxy(target, {
    set(obj, prop, value) {
      // TODO: Implement set trap
      // Check validators[prop](value) if validator exists
      // Throw if validation fails
      // Set property if passes

      // Broken: doesn't set at all (fails all tests)
      const validator = validators[prop];
      if (validator) {
        if (!validator(value)) {
          throw new Error(`Validation failed for property "${prop}"`);
        }
      }
      // No validator means no restriction – allow the set
      obj[prop] = value;
      return true;
    },

    get(obj, prop, receiver) {
      // TODO: Implement get trap
      // Broken: returns wrong value
      return Reflect.get(obj, prop, receiver);
    },
  });
}

/**
 * Create a logging proxy
 *
 * @param {Object} target - Target object
 * @param {Function} logger - Logging function (action, prop, value) => void
 * @returns {Proxy} Proxy that logs all operations
 */
function createLoggingProxy(target, logger) {
  // TODO: Implement logging proxy

  return new Proxy(target, {
    get(obj, prop, receiver) {
      // TODO: Log 'get' and return value
      const value = Reflect.get(obj, prop, receiver);
      logger("get", prop, value);
      return value;
    },

    set(obj, prop, value, receiver) {
      // TODO: Log 'set' and set value
      logger("set", prop, value);
      return Reflect.set(obj, prop, value, receiver);
    },

    deleteProperty(obj, prop) {
      // TODO: Log 'delete' and delete property
      const value = obj[prop];
      logger("delete", prop, value);
      return Reflect.deleteProperty(obj, prop);
    },

    has(obj, prop) {
      // TODO: Log 'has' and return result
      const result = prop in obj;
      logger("has", prop, result);
      return result;
    },
  });
}

/**
 * Create a caching proxy for methods
 *
 * @param {Object} target - Target object with methods
 * @param {string[]} methodNames - Names of methods to cache
 * @returns {Proxy} Proxy that caches method results
 */
function createCachingProxy(target, methodNames) {
  // TODO: Implement caching proxy

  // Create cache storage
  const cache = new Map();

  return new Proxy(target, {
    get(obj, prop, receiver) {
      // TODO: Implement get trap

      // If prop is in methodNames and is a function:
      //   Return a wrapped function that:
      //   - Creates cache key from arguments
      //   - Returns cached result if exists
      //   - Otherwise, calls original, caches, and returns

      // Otherwise, return property normally

      const value = Reflect.get(obj, prop, receiver);

      // If the property is one of the methods we want to cache and it's a function
      if (methodNames.includes(prop) && typeof value === "function") {
        return function (...args) {
          const cacheKey = `${prop}|${JSON.stringify(args)}`;

          if (cache.has(cacheKey)) {
            return cache.get(cacheKey);
          }

          const result = value.apply(this === receiver ? obj : this, args);
          cache.set(cacheKey, result);
          return result;
        };
      }

      return value;
    },
  });
}

/**
 * Create an access control proxy
 *
 * @param {Object} target - Target object
 * @param {Object} permissions - Access permissions
 * @param {string[]} permissions.readable - Properties that can be read
 * @param {string[]} permissions.writable - Properties that can be written
 * @returns {Proxy} Proxy that enforces access control
 */
function createAccessProxy(target, permissions) {
  // TODO: Implement access control proxy

  const { readable = [], writable = [] } = permissions;

  return new Proxy(target, {
    get(obj, prop, receiver) {
      // TODO: Check if prop is in readable
      // Throw if not allowed
      // Broken: returns wrong value
      if (!readable.includes(prop)) {
        throw new Error(`Access denied: cannot read property "${prop}"`);
      }
      return Reflect.get(obj, prop, receiver);
    },

    set(obj, prop, value, receiver) {
      // TODO: Check if prop is in writable
      // Throw if not allowed
      // Broken: doesn't actually set
      if (!writable.includes(prop)) {
        throw new Error(`Access denied: property "${prop}" is read-only`);
      }
      return Reflect.set(obj, prop, value, receiver);
    },

    deleteProperty(obj, prop) {
      // TODO: Only allow if in writable
      // Broken: doesn't delete
      if (!writable.includes(prop)) {
        throw new Error(`Access denied: cannot delete property "${prop}"`);
      }
      return Reflect.deleteProperty(obj, prop);
    },
  });
}

/**
 * Create a lazy loading proxy
 *
 * @param {Function} loader - Function that returns the real object
 * @returns {Proxy} Proxy that loads object on first access
 */
function createLazyProxy(loader) {
  // TODO: Implement lazy loading proxy

  let instance = null;
  let loaded = false;

  return new Proxy(
    {},
    {
      get(_, prop, receiver) {
        // TODO: Load instance on first access
        // if (!loaded) { instance = loader(); loaded = true; }
        // return instance[prop]
        if (!loaded) {
          instance = loader();
          loaded = true;
        }
        return Reflect.get(instance, prop, receiver);
      },

      set(_, prop, value, receiver) {
        // TODO: Load instance if needed, then set
        throw new Error("Not implemented");
      },
    }
  );
}

/**
 * Create an observable proxy
 *
 * @param {Object} target - Target object
 * @param {Function} onChange - Callback when property changes
 * @returns {Proxy} Proxy that notifies on changes
 */
function createObservableProxy(target, onChange) {
  // TODO: Implement observable proxy

  return new Proxy(target, {
    set(obj, prop, value, receiver) {
      // TODO: Call onChange(prop, value, oldValue) on change
      const oldValue = obj[prop];
      if (value !== oldValue) {
        const result = Reflect.set(obj, prop, value, receiver);
        onChange(prop, value, oldValue);
        return result;
      }
      return true;
    },

    deleteProperty(obj, prop) {
      // TODO: Call onChange on delete
      if (prop in obj) {
        const oldValue = obj[prop];
        const result = Reflect.deleteProperty(obj, prop);
        onChange(prop, undefined, oldValue);
        return result;
      }
      return true;
    },
  });
}

module.exports = {
  createValidatingProxy,
  createLoggingProxy,
  createCachingProxy,
  createAccessProxy,
  createLazyProxy,
  createObservableProxy,
};
