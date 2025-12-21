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
    // TODO: Initialize the queue
    // Step 1: Extract options with defaults
    // this.concurrency = options.concurrency || 1;
    // this.autoStart = options.autoStart !== false;
    // Step 2: Initialize internal state
    // this.queue = [];        // Pending tasks
    // this.running = 0;       // Currently running count
    // this.paused = false;    // Paused state
    // this.emptyCallbacks = []; // Callbacks for empty event

    const { concurrency = 1, autoStart = true } = options;
    this.concurrency = concurrency;
    this.autoStart = autoStart;

    this.queue = [];
    this.running = 0;
    this.paused = false;
    this.emptyCallbacks = [];
  }

  /**
   * Add a task to the queue
   * @param {Function} task - Async function to execute
   * @param {Object} [options] - Task options
   * @param {number} [options.priority=0] - Task priority (higher = sooner)
   * @returns {Promise} Resolves when task completes
   */
  add(task, options = {}) {
    // TODO: Implement add

    // Step 1: Create a new Promise and store its resolve/reject

    // Step 2: Create task entry with: task, priority, resolve, reject

    // Step 3: Add to queue (consider priority ordering)

    // Step 4: Try to process if autoStart and not paused

    // Step 5: Return the promise
    const { priority = 0 } = options;

    return new Promise((resolve, reject) => {
      const taskEntry = { task, priority, resolve, reject };

      this.queue.push(taskEntry);

      this.queue.sort((a, b) => b.priority - a.priority);

      if (!this.paused && this.autoStart) this._process();
    });

    //return Promise.resolve(); // Replace with your implementation
  }

  /**
   * Start processing the queue
   */
  start() {
    // TODO: Implement start
    // Set paused to false and trigger processing
    this.paused = false;
    this._process();
  }

  /**
   * Pause the queue (running tasks will complete)
   */
  pause() {
    // TODO: Implement pause
    // Set paused to true
    this.paused = true;
  }

  /**
   * Clear all pending tasks
   */
  clear() {
    // TODO: Implement clear
    // Empty the queue array
    // Optionally: reject pending promises with an error
    this.queue = [];
  }

  /**
   * Register callback for when queue becomes empty
   * @param {Function} callback - Called when queue is empty
   */
  onEmpty(callback) {
    // TODO: Implement onEmpty
    // Store callback to be called when size becomes 0 and nothing running
    if (this.queue.length === 0 && this.running === 0) {
      callback();
    }
  }

  /**
   * Number of pending tasks
   * @returns {number}
   */
  get size() {
    // TODO: Return queue length
    //throw new Error("Not implemented");
    return this.queue.length;
  }

  /**
   * Number of currently running tasks
   * @returns {number}
   */
  get pending() {
    // TODO: Return running count
    //throw new Error("Not implemented");
    return this.running;
  }

  /**
   * Whether queue is paused
   * @returns {boolean}
   */
  get isPaused() {
    // TODO: Return paused state
    //throw new Error("Not implemented");
    return this.paused;
  }

  /**
   * Internal: Process next tasks from queue
   * @private
   */
  _process() {
    // TODO: Implement _process
    // Step 1: Check if we can run more tasks
    // - Not paused
    // - Running count < concurrency
    // - Queue has items
    // Step 2: Take task from queue (respect priority)
    // Step 3: Increment running count
    // Step 4: Execute task and handle result
    // - On success: resolve the task's promise
    // - On error: reject the task's promise
    // - Always: decrement running, call _process again, check if empty
    if (this.paused) return;
    while (this.running < this.concurrency && this.queue.length > 0) {
      const taskEntry = this.queue.shift();
      this.running++;
      Promise.resolve()
        .then(() => taskEntry.task())
        .then(value => taskEntry.resolve(value))
        .catch(err => taskEntry.reject(err))
        .finally(() => {
          this.running--;
          this._process();
          this._checkEmpty();
        });
    }
  }

  /**
   * Internal: Check and trigger empty callbacks
   * @private
   */
  _checkEmpty() {
    // TODO: If queue is empty and nothing running, call empty callbacks
    if (this.running === 0 && this.queue.length === 0) {
      this.emptyCallbacks.forEach((fn) => fn());
    }
  }
}

module.exports = { AsyncQueue };
