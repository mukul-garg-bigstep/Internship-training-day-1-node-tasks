const fs = require("fs");

const file = "./data/large.txt";

/*

console.log("\n========== PART 1 ==========\n");

// --------------------------------------------------
// 1. BLOCKING: readFileSync()
// --------------------------------------------------

console.log("Before readFileSync");

const syncStart = Date.now();

const syncData = fs.readFileSync(file, "utf8");

const syncEnd = Date.now();

console.log("After readFileSync");
console.log(`Sync read time: ${syncEnd - syncStart} ms`);
console.log(`Characters read: ${syncData.length}`);


// --------------------------------------------------
// 2. NON-BLOCKING: readFile()
// --------------------------------------------------

console.log("\nBefore readFile");

const asyncStart = Date.now();

fs.readFile(file, "utf8", (error, asyncData) => {
  const asyncEnd = Date.now();

  if (error) {
    console.error("Error reading file:", error);
    return;
  }

  console.log("Inside readFile callback");
  console.log(`Async read time: ${asyncEnd - asyncStart} ms`);
  console.log(`Characters read: ${asyncData.length}`);
});

console.log("Immediately after readFile");

*/

/*

// --------------------------------------------------
// PART 2: CPU LOOP BLOCKS THE EVENT LOOP
// --------------------------------------------------

console.log("\n========== PART 2 ==========\n");

let heartbeatCount = 0;

// Heartbeat runs every 100ms
const heartbeat = setInterval(() => {
  heartbeatCount++;

  console.log(
    `Heartbeat ${heartbeatCount} - ${Date.now()}`
  );
}, 100);

console.log("Starting CPU-heavy loop...");

const cpuStart = Date.now();

// CPU-heavy work
let result = 0;

for (let i = 0; i < 5_000_000_000; i++) {
  result += i;
}

const cpuEnd = Date.now();

console.log("CPU-heavy loop finished");

console.log(
  `CPU loop time: ${cpuEnd - cpuStart} ms`
);

console.log(`Result: ${result}`);

// Stop heartbeat
clearInterval(heartbeat);

console.log("Heartbeat stopped");

*/

// /*

// --------------------------------------------------
// PART 3: THREAD POOL WITH crypto.pbkdf2()
// --------------------------------------------------

const crypto = require("crypto");

console.log("\n========== PART 3 ==========\n");

const startTime = Date.now();

for (let i = 1; i <= 5; i++) {
  const taskStart = Date.now();

  console.log(`Task ${i} started`);

  crypto.pbkdf2(
    "password",
    "salt",
    100000,
    64,
    "sha512",
    (error, derivedKey) => {
      if (error) {
        console.error(`Task ${i} failed:`, error);
        return;
      }

      const taskEnd = Date.now();

      console.log(
        `Task ${i} finished in ${taskEnd - taskStart} ms`
      );

      console.log(
        `Total elapsed time: ${taskEnd - startTime} ms`
      );
    }
  );
}

// */