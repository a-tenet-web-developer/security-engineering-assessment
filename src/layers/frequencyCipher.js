const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

const counts = {};

for (const r of data) {
  counts[r.endpoint] =
    (counts[r.endpoint] || 0) + 1;
}

console.log(
  Object.entries(counts)
    .sort((a,b)=>b[1]-a[1])
);