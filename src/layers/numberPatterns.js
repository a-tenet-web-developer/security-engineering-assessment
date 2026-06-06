const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

const sorted = [...data].sort(
  (a,b)=>new Date(a.timestamp)-new Date(b.timestamp)
);

console.log(
  sorted
    .slice(0,100)
    .map(r => r.latency_ms % 26)
    .join(",")
);

console.log("\n");

console.log(
  sorted
    .slice(0,100)
    .map(r => r.request_bytes % 26)
    .join(",")
);