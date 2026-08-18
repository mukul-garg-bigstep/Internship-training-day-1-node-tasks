// 03-event-loop.js
// Event Loop Prediction Quiz
//
// Concepts:
// call stack · microtasks · macrotasks
// process.nextTick · setImmediate
//
// Run:
// node 03-event-loop.js
//
// IMPORTANT:
// Predict the output BEFORE running each block.
// Then compare your prediction with the actual output.

// Uncomment each block and run the file to see the output for each block.


// ============================================================
// BLOCK 1 — Call Stack
// ============================================================

// /*

console.log("\n--- BLOCK 1 ---");

console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

console.log("C");

// */

/*
PREDICTED OUTPUT:

A
C
B
*/


// ============================================================
// BLOCK 2 — Microtasks vs Macrotasks
// ============================================================

/*

console.log("\n--- BLOCK 2 ---");

console.log("A");

Promise.resolve().then(() => {
  console.log("B");
});

setTimeout(() => {
  console.log("C");
}, 0);

console.log("D");

*/

/*

PREDICTED OUTPUT:

A
D
B
C

*/

// ============================================================
// BLOCK 3 — process.nextTick
// ============================================================

/*

console.log("\n--- BLOCK 3 ---");

console.log("A");

Promise.resolve().then(() => {
  console.log("B");
});

process.nextTick(() => {
  console.log("C");
});

setTimeout(() => {
  console.log("D");
}, 0);

console.log("E");

*/

/*
PREDICTED OUTPUT:

A
E
C
B
D
*/


// ============================================================
// BLOCK 4 — nextTick vs Promise vs setImmediate
// ============================================================

/*

console.log("\n--- BLOCK 4 ---");

process.nextTick(() => {
  console.log("nextTick 1");

  Promise.resolve().then(() => {
    console.log("promise inside nextTick");
  });
});

Promise.resolve().then(() => {
  console.log("promise 1");

  process.nextTick(() => {
    console.log("nextTick inside promise");
  });
});

setImmediate(() => {
  console.log("setImmediate");
});

console.log("sync");

*/

/*
PREDICTED OUTPUT:

sync
nextTick 1
promise 1
promise inside nextTick
nextTick inside promise
setImmediate

LEARNING MOMENT:
----------------------------------
process.nextTick() callbacks run
before the Promise microtask queue.

However, a nextTick scheduled FROM
inside a Promise callback doesn't
interrupt the remaining Promise
microtasks already being processed.
*/


// ============================================================
// BLOCK 5 — Microtask Starvation
// ============================================================

/*

console.log("\n--- BLOCK 5 ---");

let count = 0;

const MAX = 100000000;

const createMicrotasks = () => {
  if (count >= MAX) {
    console.log("microtasks finished");
    return;
  }

  count++;

  Promise.resolve().then(createMicrotasks);
};

setTimeout(() => {
  console.log("TIMER FIRED");
}, 0);

setImmediate(() => {
  console.log("IMMEDIATE FIRED");
});

createMicrotasks();

console.log("synchronous code finished");

*/

/*
PREDICTED OUTPUT:

synchronous code finished
microtasks finished
TIMER FIRED
IMMEDIATE FIRED

LEARNING MOMENT:
----------------------------------
The recursive Promise chain keeps
adding more microtasks.

Node.js must drain the microtask
queue before moving on to later
event-loop phases.

Therefore:

100000000 microtasks
        ↓
microtask queue keeps running
        ↓
timer waits
        ↓
setImmediate waits
        ↓
microtasks finally finish
        ↓
timer / immediate can run

This is called MICROtask STARVATION.

If the microtask chain never ends,
timers and other event-loop work can
be delayed indefinitely.
*/