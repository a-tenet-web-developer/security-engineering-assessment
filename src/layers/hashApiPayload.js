const fs = require("fs");
const crypto = require("crypto");

const batches = JSON.parse(
  fs.readFileSync(
    "data/raw/rawBatches.json",
    "utf8"
  )
);

function sha(x) {
  return crypto
    .createHash("sha256")
    .update(x)
    .digest("hex");
}

console.log(
  sha(JSON.stringify(batches))
);