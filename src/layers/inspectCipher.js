const fs = require("fs");

const records = JSON.parse(
  fs.readFileSync(
    "data/raw/allRecords.json",
    "utf8"
  )
);

const sample = records[0];

const decoded = Buffer.from(
  sample,
  "base64"
);

console.log(
  "Base64 Length:",
  sample.length
);

console.log(
  "Decoded Length:",
  decoded.length
);

console.log(
  "First 32 bytes:",
  decoded
    .subarray(0, 32)
    .toString("hex")
);