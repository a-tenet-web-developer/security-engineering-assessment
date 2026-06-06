const fs = require("fs");
const crypto = require("crypto");

const content = fs.readFileSync(
  "data/raw/rawBatches.json"
);

console.log(
  crypto
    .createHash("sha256")
    .update(content)
    .digest("hex")
);