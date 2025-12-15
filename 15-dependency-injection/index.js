/**
 * Dependency Injection Container Implementation
 */
class Container {
  constructor() {
    // TODO: Initialize registry
    this.registry = new Map();
  }

  /**
   * Register a class with the container
   * @param {string} name - Service name
   * @param {Function} Class - Constructor function
   * @param {string[]} [dependencies=[]] - Names of dependencies
   * @param {Object} [options={}] - Registration options
   * @param {boolean} [options.singleton=false] - Whether to create singleton
   */
  register(name, Class, dependencies = [], options = {}) {
    // TODO: Implement register
    // Store in registry:
    // { type: 'class', Class, dependencies, singleton, instance: null }

    if (typeof name !== "string" || !name) {
      throw new Error("Service name must be a non-empty string");
    }
    if (typeof Class !== "function") {
      throw new Error("Class must be a function");
    }

    this.registry.set(name, {
      type: "class",
      value: Class,
      dependencies: dependencies || [],
      singleton: !!options.singleton,
      instance: null,
    });

    return this;
  }

  /**
   * Register an existing instance
   * @param {string} name - Service name
   * @param {*} instance - Instance to register
   */
  registerInstance(name, instance) {
    // TODO: Implement registerInstance
    // Store in registry:
    // { type: 'instance', instance }

    if (typeof name !== "string" || !name) {
      throw new Error("Service name must be a non-empty string");
    }

    this.registry.set(name, {
      type: "instance",
      instance,
    });

    return this;
  }

  /**
   * Register a factory function
   * @param {string} name - Service name
   * @param {Function} factory - Factory function
   * @param {string[]} [dependencies=[]] - Names of dependencies
   * @param {Object} [options={}] - Registration options
   */
  registerFactory(name, factory, dependencies = [], options = {}) {
    // TODO: Implement registerFactory
    // Store in registry:
    // { type: 'factory', factory, dependencies, singleton, instance: null }

    if (typeof name !== "string" || !name) {
      throw new Error("Service name must be a non-empty string");
    }
    if (typeof factory !== "function") {
      throw new Error("Factory must be a function");
    }

    this.registry.set(name, {
      type: "factory",
      value: factory,
      dependencies: dependencies || [],
      singleton: !!options.singleton,
      instance: null,
    });

    return this;
  }

  /**
   * Resolve a service by name
   * @param {string} name - Service name
   * @param {Set} [resolutionStack] - Stack for circular dependency detection
   * @returns {*} The resolved instance
   */
  resolve(name, resolutionStack = new Set()) {
    // TODO: Implement resolve

    // Step 1: Check if service is registered
    // Throw error if not found

    // Step 2: Check for circular dependencies
    // If name is already in resolutionStack, throw error

    // Step 3: Get registration from registry

    // Step 4: Handle different types:

    // For 'instance':
    //   - Return the stored instance

    // For 'class' or 'factory':
    //   - If singleton and instance exists, return instance
    //   - Add name to resolutionStack
    //   - Resolve all dependencies recursively
    //   - Create instance (new Class(...deps) or factory(...deps))
    //   - Remove name from resolutionStack
    //   - If singleton, cache instance
    //   - Return instance

    // Broken: returns undefined (causes test assertions to fail)
    if (typeof name !== "string" || !name) {
      throw new Error("Service name must be a non-empty string");
    }
    if (typeof factory !== "function") {
      throw new Error("Factory must be a function");
    }

    this.registry.set(name, {
      type: "factory",
      value: factory,
      dependencies: dependencies || [],
      singleton: !!options.singleton,
      instance: null,
    });

    return this;
  }

  /**
   * Resolve a service by name
   * @param {string} name - Service name
   * @param {Set} [resolutionStack] - Stack for circular dependency detection
   * @returns {*} The resolved instance
   */
  resolve(name, resolutionStack = new Set()) {
    if (typeof name !== "string" || !name) {
      throw new Error("Service name must be a non-empty string");
    }

    const registration = this.registry.get(name);

    if (!registration) {
      throw new Error(`Service "${name}" not registered`);
    }

    if (registration.type === "instance") {
      return registration.instance;
    }

    if (resolutionStack.has(name)) {
      throw new Error(
        `Circular dependency detected: ${[...resolutionStack, name].join(
          " -> "
        )}`
      );
    }

    if (registration.singleton && registration.instance !== null) {
      return registration.instance;
    }

    resolutionStack.add(name);
    const deps = (registration.dependencies || []).map((depName) =>
      this.resolve(depName, resolutionStack)
    );
    resolutionStack.delete(name);

    let instance;
    if (registration.type === "class") {
      instance = new registration.value(...deps);
    } else {
      instance = registration.value(...deps);
    }

    if (registration.singleton) {
      registration.instance = instance;
    }

    return instance;
  }

  /**
   * Check if a service is registered
   * @param {string} name - Service name
   * @returns {boolean}
   */
  has(name) {
    // TODO: Implement has
    return this.registry.has(name);
  }

  /**
   * Unregister a service
   * @param {string} name - Service name
   * @returns {boolean} true if was registered
   */
  unregister(name) {
    // TODO: Implement unregister
    return this.registry.delete(name);
  }

  /**
   * Clear all registrations
   */
  clear() {
    // TODO: Implement clear
    this.registry.clear();
  }

  /**
   * Get all registered service names
   * @returns {string[]}
   */
  getRegistrations() {
    // TODO: Implement getRegistrations
    return Array.from(this.registry.keys());
  }
}

/**
 * Create a child container that inherits from parent
 *
 * @param {Container} parent - Parent container
 * @returns {Container} Child container
 */
function createChildContainer(parent) {
  // TODO: Implement createChildContainer

  // Create a new container that:
  // - First checks its own registry
  // - Falls back to parent for unregistered services
  if (!(parent instanceof Container)) {
    throw new Error("Parent must be a Container instance");
  }

  const child = new Container();
  // Override resolve to check parent...
  const originalResolve = child.resolve.bind(child);
  child.resolve = function (name, resolutionStack = new Set()) {
    if (child.has(name)) {
      return originalResolve(name, resolutionStack);
    }
    return parent.resolve(name, resolutionStack);
  };

  child.has = function (name) {
    return child.registry.has(name) || parent.has(name);
  };

  child.getRegistrations = function () {
    return Array.from(
      new Set([...child.registry.keys(), ...parent.getRegistrations()])
    );
  };

  return child;
}

// Example classes for testing
class Logger {
  constructor() {
    this.logs = [];
  }

  log(message) {
    this.logs.push(message);
  }

  getLogs() {
    return [...this.logs];
  }
}

class Database {
  constructor(logger) {
    this.logger = logger;
    this.connected = false;
  }

  connect() {
    this.logger.log("Database connected");
    this.connected = true;
  }

  query(sql) {
    this.logger.log(`Query: ${sql}`);
    return [];
  }
}

class UserRepository {
  constructor(database, logger) {
    this.database = database;
    this.logger = logger;
  }

  findById(id) {
    this.logger.log(`Finding user ${id}`);
    return this.database.query(`SELECT * FROM users WHERE id = ${id}`);
  }
}

class UserService {
  constructor(userRepository, logger) {
    this.userRepository = userRepository;
    this.logger = logger;
  }

  getUser(id) {
    this.logger.log(`Getting user ${id}`);
    return this.userRepository.findById(id);
  }
}

module.exports = {
  Container,
  createChildContainer,
  Logger,
  Database,
  UserRepository,
  UserService,
};
