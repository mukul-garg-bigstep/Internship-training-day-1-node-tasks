// 02-async-evolution.js
// Concepts:
// callbacks · promises · async/await · Promise.all · Promise.allSettled

const fs = require("node:fs");
const path = require("node:path");

const DATA_DIR = path.join(__dirname, "data");
const SUMMARY_FILE = path.join(__dirname, "summary.txt");

const files = [
  path.join(DATA_DIR, "file1.txt"),
  path.join(DATA_DIR, "file2.txt"),
  path.join(DATA_DIR, "file3.txt")
];


// ============================================================
// CREATE DEMO FILES
// ============================================================

const createDemoFiles = () => {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR);
  }

  const contents = [
    "First file: Customer orders processed.",
    "Second file: Payment transactions completed.",
    "Third file: Shipping records generated."
  ];

  contents.forEach((content, index) => {
    const file = path.join(
      DATA_DIR,
      `file${index + 1}.txt`
    );

    if (!fs.existsSync(file)) {
      fs.writeFileSync(file, content);
    }
  });
};


// ============================================================
// 1. CALLBACK VERSION
// ============================================================
// Sequential:
// file 1 -> file 2 -> file 3

const processWithCallbacks = callback => {
  const start = Date.now();
  const results = [];

  fs.readFile(files[0], "utf8", (error, data1) => {
    if (error) {
      return callback(error);
    }

    results.push(data1);

    fs.readFile(files[1], "utf8", (error, data2) => {
      if (error) {
        return callback(error);
      }

      results.push(data2);

      fs.readFile(files[2], "utf8", (error, data3) => {
        if (error) {
          return callback(error);
        }

        results.push(data3);

        callback(null, {
          results,
          duration: Date.now() - start
        });
      });
    });
  });
};


// ============================================================
// 2. PROMISE VERSION
// ============================================================

const readFilePromise = file => {
  return new Promise((resolve, reject) => {
    fs.readFile(file, "utf8", (error, data) => {
      if (error) {
        reject(error);
      } else {
        resolve(data);
      }
    });
  });
};


// Concurrent Promise version.
const processWithPromises = () => {
  const start = Date.now();

  return Promise.all(
    files.map(file => readFilePromise(file))
  ).then(results => ({
    results,
    duration: Date.now() - start
  }));
};


// ============================================================
// 3. ASYNC/AWAIT VERSION
// ============================================================

const processWithAsyncAwait = async () => {
  const start = Date.now();

  const results = await Promise.all(
    files.map(file => readFilePromise(file))
  );

  return {
    results,
    duration: Date.now() - start
  };
};


// ============================================================
// SEQUENTIAL VS CONCURRENT
// ============================================================

const sequentialRead = async () => {
  const start = Date.now();

  const results = [];

  for (const file of files) {
    const data = await readFilePromise(file);
    results.push(data);
  }

  return {
    results,
    duration: Date.now() - start
  };
};


const concurrentRead = async () => {
  const start = Date.now();

  const results = await Promise.all(
    files.map(file => readFilePromise(file))
  );

  return {
    results,
    duration: Date.now() - start
  };
};


// ============================================================
// PROMISE.ALLSETTLED
// ============================================================

const demonstrateAllSettled = async () => {
  const testFiles = [
    ...files,
    path.join(DATA_DIR, "missing.txt")
  ];

  const results = await Promise.allSettled(
    testFiles.map(file => readFilePromise(file))
  );

  console.log("\nPromise.allSettled:");

  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log(
        `File ${index + 1}: SUCCESS`
      );
    } else {
      console.log(
        `File ${index + 1}: FAILED`
      );
    }
  });
};


// ============================================================
// WRITE SUMMARY
// ============================================================

const writeSummary = async summary => {
  const content = `
THREE-GENERATION FILE PROCESSOR
================================

Callback version:
${summary.callback.duration} ms

Promise version:
${summary.promise.duration} ms

Async/Await version:
${summary.asyncAwait.duration} ms

Sequential read:
${summary.sequential.duration} ms

Concurrent read:
${summary.concurrent.duration} ms

================================
`;

  await fs.promises.writeFile(
    SUMMARY_FILE,
    content.trim(),
    "utf8"
  );

  console.log(
    `\nSummary written to: ${SUMMARY_FILE}`
  );
};


// ============================================================
// MAIN
// ============================================================

const main = async () => {
  createDemoFiles();

  console.log("=================================");
  console.log(" THREE-GENERATION FILE PROCESSOR");
  console.log("=================================\n");


  // ----------------------------------------------------------
  // CALLBACK
  // ----------------------------------------------------------

  const callbackResult = await new Promise(
    (resolve, reject) => {
      processWithCallbacks(
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        }
      );
    }
  );

  console.log(
    `Callback version: ${callbackResult.duration} ms`
  );


  // ----------------------------------------------------------
  // PROMISE
  // ----------------------------------------------------------

  const promiseResult =
    await processWithPromises();

  console.log(
    `Promise version: ${promiseResult.duration} ms`
  );


  // ----------------------------------------------------------
  // ASYNC/AWAIT
  // ----------------------------------------------------------

  const asyncAwaitResult =
    await processWithAsyncAwait();

  console.log(
    `Async/Await version: ${asyncAwaitResult.duration} ms`
  );


  // ----------------------------------------------------------
  // SEQUENTIAL VS CONCURRENT
  // ----------------------------------------------------------

  const sequential =
    await sequentialRead();

  const concurrent =
    await concurrentRead();

  console.log(
    `\nSequential: ${sequential.duration} ms`
  );

  console.log(
    `Concurrent: ${concurrent.duration} ms`
  );


  // ----------------------------------------------------------
  // PROMISE.ALLSETTLED
  // ----------------------------------------------------------

  await demonstrateAllSettled();


  // ----------------------------------------------------------
  // WRITE SUMMARY
  // ----------------------------------------------------------

  await writeSummary({
    callback: callbackResult,
    promise: promiseResult,
    asyncAwait: asyncAwaitResult,
    sequential,
    concurrent
  });
};


// ============================================================
// START
// ============================================================

main().catch(error => {
  console.error(
    "\nFatal error:",
    error.message
  );

  process.exitCode = 1;
});