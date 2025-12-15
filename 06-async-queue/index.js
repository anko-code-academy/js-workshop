/**
 * Async Queue Implementation
 *
 * A queue that processes async tasks with concurrency control.
 */
class AsyncQueue {
  constructor(options = {}) {
    this.concurrency = options.concurrency || 1;
    this.autoStart = options.autoStart !== false;
    this.queue = [];
    this.running = 0;
    this.paused = !this.autoStart;
    this.emptyCallbacks = [];
  }

  add(task, options = {}) {
    const priority = options.priority || 0;

    return new Promise((resolve, reject) => {
      const entry = { task, priority, resolve, reject };

      // Insert in priority order (higher priority first)
      let inserted = false;
      for (let i = 0; i < this.queue.length; i++) {
        if (priority > this.queue[i].priority) {
          this.queue.splice(i, 0, entry);
          inserted = true;
          break;
        }
      }
      if (!inserted) {
        this.queue.push(entry);
      }

      this._process();
    });
  }

  start() {
    this.paused = false;
    this._process();
  }

  pause() {
    this.paused = true;
  }

  clear() {
    this.queue = [];
  }

  onEmpty(callback) {
    this.emptyCallbacks.push(callback);
  }

  get size() {
    return this.queue.length;
  }

  get pending() {
    return this.running;
  }

  get isPaused() {
    return this.paused;
  }

  _process() {
    while (!this.paused && this.running < this.concurrency && this.queue.length > 0) {
      const entry = this.queue.shift();
      this.running++;

      Promise.resolve()
        .then(() => entry.task())
        .then(
          (result) => {
            this.running--;
            entry.resolve(result);
            this._process();
            this._checkEmpty();
          },
          (error) => {
            this.running--;
            entry.reject(error);
            this._process();
            this._checkEmpty();
          },
        );
    }
  }

  _checkEmpty() {
    if (this.queue.length === 0 && this.running === 0) {
      this.emptyCallbacks.forEach((cb) => cb());
    }
  }
}

module.exports = { AsyncQueue };
