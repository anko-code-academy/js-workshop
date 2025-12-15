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
    this._subscribeFn = subscribeFn;
  }

  /**
   * Subscribe to the Observable
   * @param {Object|Function} observer - Observer object or next callback
   * @returns {Object} Subscription with unsubscribe method
   */
  subscribe(observer) {
    // Step 1: Normalize observer (handle function shorthand)
    const normalizedObserver =
      typeof observer === "function" ? { next: observer } : observer;

    // Step 2: Create a subscriber object
    let isActive = true;
    let cleanupFn = null;

    const subscriber = {
      next: (value) => {
        if (isActive && normalizedObserver.next) {
          normalizedObserver.next(value);
        }
      },
      error: (err) => {
        if (isActive) {
          isActive = false;
          if (normalizedObserver.error) {
            normalizedObserver.error(err);
          }
        }
      },
      complete: () => {
        if (isActive) {
          isActive = false;
          if (normalizedObserver.complete) {
            normalizedObserver.complete();
          }
        }
      },
    };

    // Step 3: Call the subscribe function with the subscriber
    cleanupFn = this._subscribeFn(subscriber);

    // Step 5: Return subscription object with unsubscribe method
    return {
      unsubscribe: () => {
        isActive = false;
        if (cleanupFn && typeof cleanupFn === "function") {
          cleanupFn();
        }
      },
    };
  }

  /**
   * Transform each emitted value
   * @param {Function} fn - Transform function
   * @returns {Observable} New Observable with transformed values
   */
  map(fn) {
    return new Observable((subscriber) => {
      const subscription = this.subscribe({
        next: (value) => subscriber.next(fn(value)),
        error: (err) => subscriber.error(err),
        complete: () => subscriber.complete(),
      });

      return () => subscription.unsubscribe();
    });
  }

  /**
   * Filter emitted values
   * @param {Function} predicate - Filter function
   * @returns {Observable} New Observable with filtered values
   */
  filter(predicate) {
    return new Observable((subscriber) => {
      const subscription = this.subscribe({
        next: (value) => {
          if (predicate(value)) {
            subscriber.next(value);
          }
        },
        error: (err) => subscriber.error(err),
        complete: () => subscriber.complete(),
      });

      return () => subscription.unsubscribe();
    });
  }

  /**
   * Take only first n values
   * @param {number} count - Number of values to take
   * @returns {Observable} New Observable limited to count values
   */
  take(count) {
    return new Observable((subscriber) => {
      let taken = 0;
      let completed = false;

      const subscription = this.subscribe({
        next: (value) => {
          if (!completed && taken < count) {
            subscriber.next(value);
            taken++;
            if (taken === count) {
              completed = true;
              subscriber.complete();
            }
          }
        },
        error: (err) => subscriber.error(err),
        complete: () => {
          if (!completed) {
            subscriber.complete();
          }
        },
      });

      return () => subscription.unsubscribe();
    });
  }

  /**
   * Skip first n values
   * @param {number} count - Number of values to skip
   * @returns {Observable} New Observable that skips first count values
   */
  skip(count) {
    return new Observable((subscriber) => {
      let skipped = 0;

      const subscription = this.subscribe({
        next: (value) => {
          if (skipped < count) {
            skipped++;
          } else {
            subscriber.next(value);
          }
        },
        error: (err) => subscriber.error(err),
        complete: () => subscriber.complete(),
      });

      return () => subscription.unsubscribe();
    });
  }

  /**
   * Create Observable from array
   * @param {Array} array - Array of values
   * @returns {Observable} Observable that emits array values
   */
  static from(array) {
    return new Observable((subscriber) => {
      for (const value of array) {
        subscriber.next(value);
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
    return Observable.from(values);
  }
}

module.exports = { Observable };
