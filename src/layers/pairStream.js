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

const stream = sorted
  .map(r =>
    r.endpoint.split("/").pop()[0] +
    r.user_segment[0]
  )
  .join("");

console.log(stream);
console.log("\nLength:", stream.length);