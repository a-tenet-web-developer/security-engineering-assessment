const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

const sorted = [...data].sort(
  (a, b) =>
    new Date(a.timestamp) -
    new Date(b.timestamp)
);

console.log("First 20:");

sorted.slice(0, 20).forEach(x => {
  console.log(
    x.timestamp,
    x.endpoint,
    x.user_segment,
    x.method,
    x.status_code
  );
});

console.log("\nLast 20:");

sorted.slice(-20).forEach(x => {
  console.log(
    x.timestamp,
    x.endpoint,
    x.user_segment,
    x.method,
    x.status_code
  );
});