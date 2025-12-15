/**
 * Observable Implementation
 *
 * A simple Observable for reactive data streams.
 */
class Observable {
  /**
   * Create an Observable
   * @param {Function} subscribeFn - Function called with subscriber on subscribe
   */
  constructor(subscribeFn) {
    // TODO: Store the subscribe function
    this._subscribeFn = subscribeFn;
  }

  /**
   * Subscribe to the Observable
   * @param {Object|Function} observer - Observer object or next callback
   * @returns {Object} Subscription with unsubscribe method
   */
  subscribe(observer) {
    // TODO: Implement subscribe

    // Step 1: Normalize observer (handle function shorthand)
    // If observer is a function, wrap it: { next: observer }

    // Step 2: Create a subscriber object that:
    //   - Has next, error, complete methods
    //   - Tracks if completed/errored (stops accepting values)
    //   - Calls observer methods when appropriate

    // Step 3: Call the subscribe function with the subscriber

    // Step 4: Handle cleanup function returned by subscribeFn

    // Step 5: Return subscription object with unsubscribe method

    if (typeof observer === "function") {
      observer = { next: observer };
    }

    // Ensure observer has all methods (with no-ops for missing ones)
    const normalizedObserver = {
      next: observer.next || (() => {}),
      error: observer.error || (() => {}),
      complete: observer.complete || (() => {}),
    };

    // Internal subscriber that tracks state and forwards calls
    let isStopped = false;
    const subscriber = {
      next(value) {
        if (!isStopped) {
          normalizedObserver.next(value);
        }
      },
      error(err) {
        if (!isStopped) {
          isStopped = true;
          normalizedObserver.error(err);
        }
      },
      complete() {
        if (!isStopped) {
          isStopped = true;
          normalizedObserver.complete();
        }
      },
    };

    // Call the stored subscribe function with our subscriber
    const teardown = this._subscribeFn(subscriber);

    // Subscription object returned to the caller
    const subscription = {
      unsubscribe() {
        if (!isStopped) {
          isStopped = true;
          // If the source provided a cleanup function, call it
          if (typeof teardown === "function") {
            teardown();
          }
        }
      },
    };

    return subscription;
  }

  /**
   * Transform each emitted value
   * @param {Function} fn - Transform function
   * @returns {Observable} New Observable with transformed values
   */
  map(fn) {
    // TODO: Implement map operator

    // Return new Observable that:
    // - Subscribes to source (this)
    // - Calls fn on each value
    // - Emits transformed value

    const source = this;
    return new Observable((subscriber) => {
      return source.subscribe({
        next(value) {
          try {
            subscriber.next(fn(value));
          } catch (err) {
            subscriber.error(err);
          }
        },
        error(err) {
          subscriber.error(err);
        },
        complete() {
          subscriber.complete();
        },
      });
    });
  }

  /**
   * Filter emitted values
   * @param {Function} predicate - Filter function
   * @returns {Observable} New Observable with filtered values
   */
  filter(predicate) {
    // TODO: Implement filter operator

    // Return new Observable that:
    // - Subscribes to source (this)
    // - Only emits values where predicate returns true

    const source = this;
    return new Observable((subscriber) => {
      return source.subscribe({
        next(value) {
          try {
            if (predicate(value)) {
              subscriber.next(value);
            }
          } catch (err) {
            subscriber.error(err);
          }
        },
        error(err) {
          subscriber.error(err);
        },
        complete() {
          subscriber.complete();
        },
      });
    });
  }

  /**
   * Take only first n values
   * @param {number} count - Number of values to take
   * @returns {Observable} New Observable limited to count values
   */
  take(count) {
    // TODO: Implement take operator

    // Return new Observable that:
    // - Subscribes to source (this)
    // - Emits first `count` values
    // - Completes after `count` values

    if (count <= 0) {
      return new Observable((subscriber) => {
        subscriber.complete();
      });
    }

    const source = this;
    return new Observable((subscriber) => {
      let taken = 0;

      return source.subscribe({
        next(value) {
          if (taken < count) {
            subscriber.next(value);
            taken++;
            if (taken === count) {
              subscriber.complete();
            }
          }
        },
        error(err) {
          subscriber.error(err);
        },
        complete() {
          subscriber.complete();
        },
      });
    });
  }

  /**
   * Skip first n values
   * @param {number} count - Number of values to skip
   * @returns {Observable} New Observable that skips first count values
   */
  skip(count) {
    // TODO: Implement skip operator

    // Return new Observable that:
    // - Subscribes to source (this)
    // - Ignores first `count` values
    // - Emits remaining values

    if (count <= 0) {
      return this;
    }

    const source = this;
    return new Observable((subscriber) => {
      let skipped = 0;

      return source.subscribe({
        next(value) {
          if (skipped >= count) {
            subscriber.next(value);
          } else {
            skipped++;
          }
        },
        error(err) {
          subscriber.error(err);
        },
        complete() {
          subscriber.complete();
        },
      });
    });
  }

  /**
   * Create Observable from array
   * @param {Array} array - Array of values
   * @returns {Observable} Observable that emits array values
   */
  static from(array) {
    // TODO: Implement from

    // Return new Observable that:
    // - Emits each array element
    // - Completes after last element

    return new Observable((subscriber) => {
      for (const item of array) {
        subscriber.next(item);
      }
      subscriber.complete();
    });
  }

  /**
   * Create Observable from single value
   * @param {*} value - Value to emit
   * @returns {Observable} Observable that emits single value
   */
  static of(...values) {
    // TODO: Implement of

    return Observable.from(values);
  }
}

module.exports = { Observable };
