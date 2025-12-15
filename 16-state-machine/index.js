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
    if (!config.initial || !config.states) {
      throw new Error("Config must have initial and states");
    }

    if (!config.states[config.initial]) {
      throw new Error(`Initial state '${config.initial}' not found in states`);
    }

    this.config = config;
    this.currentState = config.initial;
    this.context = config.context || {};
  }

  /**
   * Get current state
   * @returns {string}
   */
  get state() {
    return this.currentState;
  }

  /**
   * Attempt a state transition
   * @param {string} event - Event name
   * @param {Object} [payload] - Optional data for the transition
   * @returns {boolean} Whether transition was successful
   */
  transition(event, payload) {
    const stateConfig = this.config.states[this.currentState];

    // Check if event is valid for current state
    if (!stateConfig.on || !stateConfig.on[event]) {
      return false;
    }

    const transitionConfig = stateConfig.on[event];

    // Handle string or object transition
    let target, guard, action;
    if (typeof transitionConfig === "string") {
      target = transitionConfig;
    } else {
      target = transitionConfig.target;
      guard = transitionConfig.guard;
      action = transitionConfig.action;
    }

    // Check guard if present
    if (guard && !guard(this.context, payload)) {
      return false;
    }

    // Update state
    this.currentState = target;

    // Call action if present
    if (action) {
      action(this.context, payload);
    }

    return true;
  }

  /**
   * Check if a transition is possible
   * @param {string} event - Event name
   * @returns {boolean}
   */
  can(event) {
    const stateConfig = this.config.states[this.currentState];

    if (!stateConfig.on || !stateConfig.on[event]) {
      return false;
    }

    const transitionConfig = stateConfig.on[event];

    // Check guard if present
    if (typeof transitionConfig === "object" && transitionConfig.guard) {
      return transitionConfig.guard(this.context);
    }

    return true;
  }

  /**
   * Get available transitions from current state
   * @returns {string[]} Array of event names
   */
  getAvailableTransitions() {
    const stateConfig = this.config.states[this.currentState];

    if (!stateConfig.on) {
      return [];
    }

    return Object.keys(stateConfig.on);
  }

  /**
   * Get the context data
   * @returns {Object}
   */
  getContext() {
    return this.context;
  }

  /**
   * Update context data
   * @param {Object|Function} updater - New context or updater function
   */
  updateContext(updater) {
    if (typeof updater === "function") {
      this.context = updater(this.context);
    } else {
      this.context = { ...this.context, ...updater };
    }
  }

  /**
   * Check if machine is in a final state (no transitions out)
   * @returns {boolean}
   */
  isFinal() {
    const stateConfig = this.config.states[this.currentState];
    return !stateConfig.on || Object.keys(stateConfig.on).length === 0;
  }

  /**
   * Reset machine to initial state
   * @param {Object} [newContext] - Optional new context
   */
  reset(newContext) {
    this.currentState = this.config.initial;
    if (newContext !== undefined) {
      this.context = newContext;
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
  return () => new StateMachine(config);
}

module.exports = { StateMachine, createMachine };
