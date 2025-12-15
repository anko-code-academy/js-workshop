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
  const promiseArray = Array.from(promises);

  if (promiseArray.length === 0) {
    return Promise.resolve([]);
  }

  return new Promise((resolve, reject) => {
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
        .catch(reject);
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
  const promiseArray = Array.from(promises);

  if (promiseArray.length === 0) {
    return new Promise(() => {}); // Never settles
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
  const promiseArray = Array.from(promises);

  if (promiseArray.length === 0) {
    return Promise.resolve([]);
  }

  return new Promise((resolve) => {
    const results = new Array(promiseArray.length);
    let settled = 0;

    promiseArray.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((value) => {
          results[index] = { status: "fulfilled", value };
        })
        .catch((reason) => {
          results[index] = { status: "rejected", reason };
        })
        .finally(() => {
          settled++;
          if (settled === promiseArray.length) {
            resolve(results);
          }
        });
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
  const promiseArray = Array.from(promises);

  if (promiseArray.length === 0) {
    return Promise.reject(
      new AggregateError([], "All promises were rejected"),
    );
  }

  return new Promise((resolve, reject) => {
    const errors = new Array(promiseArray.length);
    let rejectedCount = 0;

    promiseArray.forEach((promise, index) => {
      Promise.resolve(promise)
        .then(resolve)
        .catch((reason) => {
          errors[index] = reason;
          rejectedCount++;
          if (rejectedCount === promiseArray.length) {
            reject(new AggregateError(errors, "All promises were rejected"));
          }
        });
    });
  });
}

module.exports = { promiseAll, promiseRace, promiseAllSettled, promiseAny };
