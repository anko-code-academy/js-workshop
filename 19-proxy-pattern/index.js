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
      if (validators[prop] && !validators[prop](value)) {
        throw new Error(`Invalid value for ${prop}: ${value}`);
      }
      obj[prop] = value;
      return true;
    },

    get(obj, prop) {
      // TODO: Implement get trap
      // Broken: returns wrong value
      return obj[prop];
      //return "NOT_IMPLEMENTED";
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
    get(obj, prop) {
      // TODO: Log 'get' and return value
      const value = obj[prop];
      logger('get', prop, value);
      return value;
      //throw new Error("Not implemented");
    },

    set(obj, prop, value) {
      // TODO: Log 'set' and set value
      logger('set', prop, value);
      obj[prop] = value;
      return true;
      //throw new Error("Not implemented");
    },

    deleteProperty(obj, prop) {
      // TODO: Log 'delete' and delete property
      logger('delete', prop);
      return delete obj[prop];
      //throw new Error("Not implemented");
    },

    has(obj, prop) {
      // TODO: Log 'has' and return result
      logger('has', prop);
      return prop in obj;
      //throw new Error("Not implemented");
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
  // const cache = new Map();
  const cache = new Map();

  return new Proxy(target, {
    get(obj, prop) {
      // TODO: Implement get trap

      // If prop is in methodNames and is a function:
      //   Return a wrapped function that:
      //   - Creates cache key from arguments
      //   - Returns cached result if exists
      //   - Otherwise, calls original, caches, and returns

      // Otherwise, return property normally

      const orig = obj[prop];
      if (methodNames.includes(prop) && typeof orig === 'function') {
        return function (...args) {
          const key = JSON.stringify(args);
          if (!cache.has(prop)) cache.set(prop, new Map());
          const methodCache = cache.get(prop);
          if (methodCache.has(key)) return methodCache.get(key);
          const result = orig.apply(obj, args);
          methodCache.set(key, result);
          return result;
        };
      }
      return orig;
      //throw new Error("Not implemented");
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
    get(obj, prop) {
      // TODO: Check if prop is in readable
      // Throw if not allowed
      // Broken: returns wrong value
      if (!readable.includes(prop)) throw new Error(`Property ${prop} not readable`);
      return obj[prop];
      //return "NOT_IMPLEMENTED";
    },

    set(obj, prop, value) {
      // TODO: Check if prop is in writable
      // Throw if not allowed
      // Broken: doesn't actually set
      if (!writable.includes(prop)) throw new Error(`Property ${prop} not writable`);
      obj[prop] = value;
      return true;
    },

    deleteProperty(obj, prop) {
      // TODO: Only allow if in writable
      // Broken: doesn't delete
      if (!writable.includes(prop)) throw new Error(`Property ${prop} not deletable`);
      return delete obj[prop];
      //return true;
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
      get(obj, prop) {
        // TODO: Load instance on first access
        // if (!loaded) { instance = loader(); loaded = true; }
        // return instance[prop]
        if (!loaded) {
          instance = loader();
          loaded = true;
        }
        return instance[prop];
        //throw new Error("Not implemented");
      },

      set(obj, prop, value) {
        // TODO: Load instance if needed, then set
        if (!loaded) {
          instance = loader();
          loaded = true;
        }
        instance[prop] = value;
        return true;
        //throw new Error("Not implemented");
      },
    },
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
    set(obj, prop, value) {
      // TODO: Call onChange(prop, value, oldValue) on change
      const oldValue = obj[prop];
      obj[prop] = value;
      onChange(prop, value, oldValue);
      return true;
      //throw new Error("Not implemented");
    },

    deleteProperty(obj, prop) {
      // TODO: Call onChange on delete
      const oldValue = obj[prop];
      const deleted = delete obj[prop];
      if (deleted) onChange(prop, undefined, oldValue);
      return deleted;
      //throw new Error("Not implemented");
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
