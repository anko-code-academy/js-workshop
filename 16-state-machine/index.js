/**
 * State Machine Implementation
 */
class StateMachine {
  /**
   * Create a state machine
   * @param {Object} config - Machine configuration
   * @param {string} config.initial - Initial state
   * @param {Object} config.states - State definitions
   * @param {Object} [config.context] - Initial context data
   */
  constructor(config) {
    // TODO: Implement constructor
    // Step 1: Validate config has initial and states
    // Step 2: Store configuration
    // this.config = config;
    // this.currentState = config.initial;
    // this.context = config.context || {};
    // Step 3: Validate initial state exists in states

    if (!config || typeof config !== "object") {
      throw new Error("Config must be an object");
    }
    if (!config.initial || typeof config.initial !== "string") {
      throw new Error('Config must have a valid "initial" state');
    }
    if (!config.states || typeof config.states !== "object") {
      throw new Error('Config must have a "states" object');
    }
    if (!config.states[config.initial]) {
      throw new Error(
        `Initial state "${config.initial}" not defined in states`
      );
    }

    this._config = config;
    this._currentState = config.initial;
    this._context = config.context ? { ...config.context } : {};
  }

  /**
   * Get current state
   * @returns {string}
   */
  get state() {
    // TODO: Return current state
    return this._currentState;
  }

  /**
   * Attempt a state transition
   * @param {string} event - Event name
   * @param {Object} [payload] - Optional data for the transition
   * @returns {boolean} Whether transition was successful
   */
  transition(event, payload) {
    // TODO: Implement transition

    // Step 1: Get current state config

    // Step 2: Check if event is valid for current state
    // Return false if not

    // Step 3: Get transition config (can be string or object)
    // If string: target = transition
    // If object: { target, guard, action }

    // Step 4: Check guard if present
    // If guard returns false, return false

    // Step 5: Update state to target

    // Step 6: Call action if present

    // Step 7: Return true

    const currentStateConfig = this._config.states[this._currentState];
    if (!currentStateConfig || !currentStateConfig.on) {
      return false;
    }

    const transitionConfig = currentStateConfig.on[event];
    if (!transitionConfig) {
      return false;
    }

    let target;
    let guard;
    let action;

    if (typeof transitionConfig === "string") {
      target = transitionConfig;
    } else if (typeof transitionConfig === "object") {
      target = transitionConfig.target;
      guard = transitionConfig.guard;
      action = transitionConfig.action;
    } else {
      return false;
    }

    if (!target || !this._config.states[target]) {
      return false;
    }

    if (guard && typeof guard === "function") {
      try {
        if (!guard(this._context, payload)) {
          return false;
        }
      } catch (err) {
        console.error("Guard threw an error:", err);
        return false;
      }
    }

    this._currentState = target;

    if (action && typeof action === "function") {
      try {
        action(this._context, payload);
      } catch (err) {
        console.error("Action threw an error:", err);
      }
    }

    return true;
  }

  /**
   * Check if a transition is possible
   * @param {string} event - Event name
   * @returns {boolean}
   */
  can(event) {
    // TODO: Implement can

    // Check if event exists for current state
    // Check guard if present

    const currentStateConfig = this._config.states[this._currentState];
    if (!currentStateConfig || !currentStateConfig.on) {
      return false;
    }

    const transitionConfig = currentStateConfig.on[event];
    if (!transitionConfig) {
      return false;
    }

    let target;
    let guard;

    if (typeof transitionConfig === "string") {
      target = transitionConfig;
    } else if (typeof transitionConfig === "object") {
      target = transitionConfig.target;
      guard = transitionConfig.guard;
    } else {
      return false;
    }

    if (!target || !this._config.states[target]) {
      return false;
    }

    if (guard && typeof guard === "function") {
      try {
        return guard(this._context);
      } catch (err) {
        console.error("Guard threw an error:", err);
        return false;
      }
    }

    return true;
  }

  /**
   * Get available transitions from current state
   * @returns {string[]} Array of event names
   */
  getAvailableTransitions() {
    // TODO: Implement getAvailableTransitions

    // Return array of event names from current state's 'on' config

    const currentStateConfig = this._config.states[this._currentState];
    if (!currentStateConfig || !currentStateConfig.on) {
      return [];
    }

    return Object.keys(currentStateConfig.on).filter((event) =>
      this.can(event)
    );
  }

  /**
   * Get the context data
   * @returns {Object}
   */
  getContext() {
    // TODO: Return context
    return { ...this._context };
  }

  /**
   * Update context data
   * @param {Object|Function} updater - New context or updater function
   */
  updateContext(updater) {
    // TODO: Implement updateContext
    // If updater is function: this.context = updater(this.context)
    // If updater is object: merge with existing context
    if (typeof updater === "function") {
      this._context = updater(this._context);
    } else if (typeof updater === "object" && updater !== null) {
      this._context = { ...this._context, ...updater };
    } else {
      throw new Error("Updater must be an object or function");
    }
  }

  /**
   * Check if machine is in a final state (no transitions out)
   * @returns {boolean}
   */
  isFinal() {
    // TODO: Check if current state has no transitions
    const currentStateConfig = this._config.states[this._currentState];
    return (
      !currentStateConfig ||
      !currentStateConfig.on ||
      Object.keys(currentStateConfig.on).length === 0
    );
  }

  /**
   * Reset machine to initial state
   * @param {Object} [newContext] - Optional new context
   */
  reset(newContext) {
    // TODO: Reset to initial state
    // Optionally reset context
    this._currentState = this._config.initial;
    if (newContext !== undefined) {
      this._context =
        newContext && typeof newContext === "object" ? { ...newContext } : {};
    } else {
      this._context = this._config.context ? { ...this._config.context } : {};
    }
  }
}

/**
 * Create a state machine factory
 *
 * @param {Object} config - Machine configuration
 * @returns {Function} Factory function that creates machines
 */
function createMachine(config) {
  // TODO: Implement createMachine

  // Return a function that creates new StateMachine instances
  // with the given config

  if (!config || typeof config !== "object") {
    throw new Error("Config must be an object");
  }
  if (!config.initial || typeof config.initial !== "string") {
    throw new Error('Config must have a valid "initial" state');
  }
  if (!config.states || typeof config.states !== "object") {
    throw new Error('Config must have a "states" object');
  }

  return function (initialContext) {
    const fullConfig = {
      ...config,
      context: initialContext || config.context,
    };
    return new StateMachine(fullConfig);
  };
}

module.exports = { StateMachine, createMachine };
