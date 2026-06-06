const fs = require("fs");
const crypto = require("crypto");

const records = JSON.parse(
  fs.readFileSync(
    "data/raw/allRecords.json",
    "utf8"
  )
);

const combined = Buffer.concat(
  records.map(r => Buffer.from(r, "base64"))
);

console.log(
  "Combined bytes:",
  combined.length
);

console.log(
  crypto
    .createHash("sha256")
    .update(combined)
    .digest("hex")
);