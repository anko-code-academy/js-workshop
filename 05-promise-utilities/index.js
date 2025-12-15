/**
 * Promise.all Implementation
 *
 * Returns a promise that resolves when all promises resolve,
 * or rejects when any promise rejects.
 *
 * @param {Iterable} promises - An iterable of promises (or values)
 * @returns {Promise} A promise that resolves to an array of results
 */
function promiseAll(promises) {
  // TODO: Implement promiseAll

  // Step 1: Convert iterable to array
  // const promiseArray = Array.from(promises);

  // Step 2: Handle empty array case
  // Return Promise.resolve([]) for empty input

  // Step 3: Create a new Promise
  // return new Promise((resolve, reject) => {

  // Step 4: Track results and completion count
  // const results = new Array(promiseArray.length);
  // let completed = 0;

  // Step 5: Iterate and handle each promise
  // - Use Promise.resolve() to handle non-promise values
  // - On resolve: store result at correct index, increment count
  // - If all completed: resolve with results array
  // - On reject: immediately reject the whole promise

  // });

  return new Promise((resolve, reject) => {
    const promiseArray = Array.from(promises);

    if (promiseArray.length === 0) {
      return resolve([]);
    }

    const results = new Array(promiseArray.length);
    let completed = 0;

    promiseArray.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((value) => {
          results[index] = value;
          completed++;

          if (completed === promiseArray.length) {
            resolve(results);
          }
        })
        .catch((error) => {
          reject(error);
        });
    });
  });
}

/**
 * Promise.race Implementation
 *
 * Returns a promise that settles with the first promise to settle.
 *
 * @param {Iterable} promises - An iterable of promises (or values)
 * @returns {Promise} A promise that settles with the first result
 */
function promiseRace(promises) {
  // TODO: Implement promiseRace

  // Step 1: Convert iterable to array

  // Step 2: Handle empty array (return pending promise)
  // For empty array, return a promise that never settles

  // Step 3: Create a new Promise
  // The first promise to settle wins

  // Step 4: For each promise, attach then/catch that resolves/rejects the race

  const promiseArray = Array.from(promises);

  // Empty iterable → returns a promise that never settles
  if (promiseArray.length === 0) {
    return new Promise(() => {}); // Pending forever
  }

  return new Promise((resolve, reject) => {
    promiseArray.forEach((promise) => {
      Promise.resolve(promise).then(resolve).catch(reject);
    });
  });
}

/**
 * Promise.allSettled Implementation
 *
 * Returns a promise that resolves when all promises have settled.
 * Never rejects.
 *
 * @param {Iterable} promises - An iterable of promises (or values)
 * @returns {Promise} A promise that resolves to an array of settlement objects
 */
function promiseAllSettled(promises) {
  // TODO: Implement promiseAllSettled

  // Step 1: Convert iterable to array

  // Step 2: Handle empty array case

  // Step 3: Create a new Promise

  // Step 4: Track results and completion count
  // Each result is: { status: 'fulfilled', value } or { status: 'rejected', reason }

  // Step 5: For each promise:
  // - On resolve: store { status: 'fulfilled', value }
  // - On reject: store { status: 'rejected', reason }
  // - Never reject the outer promise
  // - Resolve when all have settled

  return new Promise((resolve) => {
    const promiseArray = Array.from(promises);

    if (promiseArray.length === 0) {
      return resolve([]);
    }

    const results = new Array(promiseArray.length);
    let settledCount = 0;

    const checkAllSettled = () => {
      settledCount++;
      if (settledCount === promiseArray.length) {
        resolve(results);
      }
    };

    promiseArray.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((value) => {
          results[index] = { status: "fulfilled", value };
        })
        .catch((reason) => {
          results[index] = { status: "rejected", reason };
        })
        .finally(checkAllSettled);
    });
  });
}

/**
 * Promise.any Implementation
 *
 * Returns a promise that resolves with the first fulfilled promise,
 * or rejects with an AggregateError if all reject.
 *
 * @param {Iterable} promises - An iterable of promises (or values)
 * @returns {Promise} A promise that resolves with the first fulfilled value
 */
function promiseAny(promises) {
  // TODO: Implement promiseAny

  // Step 1: Convert iterable to array

  // Step 2: Handle empty array (reject with AggregateError)

  // Step 3: Create a new Promise

  // Step 4: Track rejection count and errors
  // const errors = [];
  // let rejectedCount = 0;

  // Step 5: For each promise:
  // - On resolve: immediately resolve the outer promise (first wins)
  // - On reject: collect error, increment count
  // - If all rejected: reject with AggregateError

  // Note: AggregateError is created like:
  // new AggregateError(errorsArray, 'All promises were rejected')

  return new Promise((resolve, reject) => {
    const promiseArray = Array.from(promises);

    if (promiseArray.length === 0) {
      return reject(new AggregateError([], "All promises were rejected"));
    }

    const errors = new Array(promiseArray.length);
    let rejectedCount = 0;

    promiseArray.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((value) => {
          resolve(value);
        })
        .catch((error) => {
          errors[index] = error;
          rejectedCount++;

          if (rejectedCount === promiseArray.length) {
            reject(new AggregateError(errors, "All promises were rejected"));
          }
        });
    });
  });
}

module.exports = { promiseAll, promiseRace, promiseAllSettled, promiseAny };
