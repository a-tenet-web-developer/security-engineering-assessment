const fs = require("fs");
const crypto = require("crypto");

const dataset = JSON.parse(
  fs.readFileSync("data/jumbo/jumbo.json", "utf8")
);

const queries = JSON.parse(
  fs.readFileSync("data/jumbo/queries.json", "utf8")
);

const records = dataset.records;

// ====================
// PREPROCESS
// ====================

// EXISTS LOOKUP

const existsSet = new Set();

for (const r of records) {
  existsSet.add(
    [
      r.endpoint,
      r.method,
      r.status_code,
      r.user_segment
    ].join("|")
  );
}

// COUNT LOOKUP

const countMap = new Map();

for (const r of records) {
  const key =
    `${r.status_code}|${r.user_segment}`;

  countMap.set(
    key,
    (countMap.get(key) || 0) + 1
  );
}

// RANGE LOOKUPS

const latencyValues =
  records
    .map(r => r.latency_ms)
    .sort((a,b)=>a-b);

const requestBytesValues =
  records
    .map(r => r.request_bytes)
    .sort((a,b)=>a-b);

function lowerBound(arr, target) {
  let l = 0;
  let r = arr.length;

  while (l < r) {
    const m = (l + r) >> 1;

    if (arr[m] < target)
      l = m + 1;
    else
      r = m;
  }

  return l;
}

function upperBound(arr, target) {
  let l = 0;
  let r = arr.length;

  while (l < r) {
    const m = (l + r) >> 1;

    if (arr[m] <= target)
      l = m + 1;
    else
      r = m;
  }

  return l;
}

// ====================
// SOLVE
// ====================

const answers = [];

for (const q of queries.queries) {

  if (q.op === "exists") {

    const key =
      [
        q.endpoint,
        q.method,
        q.status_code,
        q.user_segment
      ].join("|");

   answers.push(existsSet.has(key) ? "1" : "0");

  } else if (q.op === "count") {

    const key =
      `${q.status_code}|${q.user_segment}`;

    answers.push(
      String(
        countMap.get(key) || 0
      )
    );

  } else if (q.op === "range_count") {

    const arr =
      q.field === "latency_ms"
        ? latencyValues
        : requestBytesValues;

    const left =
      lowerBound(arr, q.min);

    const right =
      upperBound(arr, q.max);

    answers.push(
      String(right - left)
    );
  }
}

console.log(
  "Answers:",
  answers.length
);

const joined =
  answers.join(",");

const hash =
  crypto
    .createHash("sha256")
    .update(joined)
    .digest("hex");

console.log("\nSHA256:");
console.log(hash);

fs.writeFileSync(
  "data/jumbo/answers.txt",
  joined
);

fs.writeFileSync(
  "data/jumbo/hash.txt",
  hash
);