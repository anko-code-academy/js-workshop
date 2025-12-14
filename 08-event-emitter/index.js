/**
 * Event Emitter Implementation
 *
 * A pub/sub event system similar to Node.js EventEmitter.
 */
class EventEmitter {
  constructor() {
    // TODO: Initialize event storage
    this.events = new Map();
  }

  /**
   * Register a listener for an event
   * @param {string} event - Event name
   * @param {Function} listener - Callback function
   * @returns {EventEmitter} this (for chaining)
   */
  on(event, listener) {
    // TODO: Implement on

    // Step 1: Get or create the listeners array for this event

    // Step 2: Add the listener to the array

    // Step 3: Return this for chaining

    if (typeof listener !== "function") {
      throw new TypeError("Listener must be a function");
    }

    let listeners = this.events.get(event);
    if (!listeners) {
      listeners = [];
      this.events.set(event, listeners);
    }

    listeners.push({ listener, once: false });

    return this;
  }

  /**
   * Remove a specific listener for an event
   * @param {string} event - Event name
   * @param {Function} listener - Callback to remove
   * @returns {EventEmitter} this (for chaining)
   */
  off(event, listener) {
    // TODO: Implement off

    // Step 1: Get the listeners array for this event

    // Step 2: Find and remove the listener
    // Note: Handle wrapped 'once' listeners

    // Step 3: Return this for chaining

    if (typeof listener !== "function") return this;

    const listeners = this.events.get(event);
    if (!listeners) return this;

    // Remove only the FIRST matching listener (exact function reference)
    for (let i = 0; i < listeners.length; i++) {
      if (listeners[i].listener === listener) {
        listeners.splice(i, 1);
        break; // Only remove the first occurrence
      }
    }

    // Clean up empty array
    if (listeners.length === 0) {
      this.events.delete(event);
    }

    return this;
  }

  /**
   * Emit an event, calling all registered listeners
   * @param {string} event - Event name
   * @param {...*} args - Arguments to pass to listeners
   * @returns {boolean} true if event had listeners
   */
  emit(event, ...args) {
    // TODO: Implement emit

    // Step 1: Get the listeners array for this event

    // Step 2: If no listeners, return false

    // Step 3: Call each listener with the arguments
    // Make a copy of the array to handle removals during emit

    // Step 4: Return true

    const listeners = this.events.get(event);
    if (!listeners || listeners.length === 0) {
      return false;
    }

    // Work on a copy to prevent issues with modifications during iteration
    const copy = listeners.slice();

    for (const entry of copy) {
      entry.listener.apply(this, args);

      // If it's a once listener, remove it after firing
      if (entry.once) {
        this.off(event, entry.listener);
      }
    }

    return true;
  }

  /**
   * Register a one-time listener
   * @param {string} event - Event name
   * @param {Function} listener - Callback function
   * @returns {EventEmitter} this (for chaining)
   */
  once(event, listener) {
    // TODO: Implement once

    // Step 1: Create a wrapper function that:
    //   - Removes itself after being called
    //   - Calls the original listener with arguments

    // Step 2: Store reference to original listener for 'off' to work

    // Step 3: Register the wrapper with 'on'

    // Step 4: Return this for chaining

    if (typeof listener !== "function") {
      throw new TypeError("Listener must be a function");
    }

    // We register the original listener directly with once: true
    // This way off(event, listener) can find and remove it by exact reference
    let listeners = this.events.get(event);
    if (!listeners) {
      listeners = [];
      this.events.set(event, listeners);
    }

    listeners.push({ listener, once: true });

    return this;
  }

  /**
   * Remove all listeners for an event (or all events)
   * @param {string} [event] - Event name (optional)
   * @returns {EventEmitter} this (for chaining)
   */
  removeAllListeners(event) {
    // TODO: Implement removeAllListeners

    // If event is provided, remove only that event's listeners
    // If no event, clear all events

    if (arguments.length === 0) {
      this.events.clear();
    } else {
      this.events.delete(event);
    }
    return this;
  }

  /**
   * Get array of listeners for an event
   * @param {string} event - Event name
   * @returns {Function[]} Array of listener functions
   */
  listeners(event) {
    // TODO: Implement listeners

    // Return copy of listeners array, or empty array if none

    const listeners = this.events.get(event);
    if (!listeners) return [];

    // Return a copy of the original listener functions
    return listeners.map((entry) => entry.listener);
  }

  /**
   * Get number of listeners for an event
   * @param {string} event - Event name
   * @returns {number} Listener count
   */
  listenerCount(event) {
    // TODO: Implement listenerCount

    const listeners = this.events.get(event);
    return listeners ? listeners.length : 0;
  }
}

module.exports = { EventEmitter };
