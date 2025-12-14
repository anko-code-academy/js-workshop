/**
 * Async Queue Implementation
 *
 * A queue that processes async tasks with concurrency control.
 */
class AsyncQueue {
  /**
   * Create an async queue
   * @param {Object} options - Queue options
   * @param {number} [options.concurrency=1] - Maximum concurrent tasks
   * @param {boolean} [options.autoStart=true] - Start processing immediately
   */
  constructor(options = {}) {
    this.concurrency = options.concurrency || 1;
    this.autoStart = options.autoStart !== false;

    this._queue = []; // Pending task entries
    this._running = 0; // Currently running tasks
    this._paused = !this.autoStart; // Start paused only if autoStart=false
    this._emptyCallbacks = []; // onEmpty callbacks
  }

  /**
   * Add a task to the queue
   * @param {Function} task - Async function to execute
   * @param {Object} [options] - Task options
   * @param {number} [options.priority=0] - Task priority (higher = sooner)
   * @returns {Promise} Resolves when task completes
   */
  add(task, options = {}) {
    const priority = options.priority ?? 0;

    return new Promise((resolve, reject) => {
      const entry = { task, priority, resolve, reject };

      // Insert in priority order (higher priority first)
      const insertIndex = this._queue.findIndex((e) => e.priority < priority);
      if (insertIndex === -1) {
        this._queue.push(entry);
      } else {
        this._queue.splice(insertIndex, 0, entry);
      }

      if (!this._paused) {
        this._process();
      }
    });
  }

  start() {
    if (this._paused) {
      this._paused = false;
      this._process();
    }
  }

  pause() {
    this._paused = true;
  }

  /**
   * Clear all pending tasks
   * Rejects their promises with a CancellationError-like error
   */
  clear() {
    const cancelError = new Error("Task cancelled: queue cleared");
    cancelError.name = "CancellationError";

    // This is the key line:

    while (this._queue.length > 0) {
      const entry = this._queue.shift();
      entry.reject(cancelError);
    }

    this._checkEmpty();
  }

  onEmpty(callback) {
    if (typeof callback !== "function") {
      throw new TypeError("Callback must be a function");
    }
    this._emptyCallbacks.push(callback);
  }

  get size() {
    return this._queue.length;
  }

  get pending() {
    return this._running;
  }

  get isPaused() {
    return this._paused;
  }

  /**
   * Internal: Start as many tasks as possible
   * @private
   */
  _process() {
    while (this._running < this.concurrency && this._queue.length > 0) {
      const entry = this._queue.shift();
      this._running++;

      Promise.resolve()
        .then(() => entry.task())
        .then((result) => {
          entry.resolve(result);
          this._running--;
        })
        .catch((error) => {
          entry.reject(error);
          this._running--;
        })
        .finally(() => {
          if (!this._paused) {
            this._process();
          }
          this._checkEmpty();
        });
    }
  }

  /**
   * Internal: Trigger onEmpty callbacks exactly once when queue becomes empty
   * @private
   */
  _checkEmpty() {
    if (this.size === 0 && this._running === 0) {
      const callbacks = this._emptyCallbacks;
      this._emptyCallbacks = []; // clear so called only once per drain

      callbacks.forEach((cb) => {
        try {
          cb();
        } catch (err) {
          console.error("Error in onEmpty callback:", err);
        }
      });
    }
  }
}

module.exports = { AsyncQueue };
