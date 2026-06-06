const fs = require("fs");
const crypto = require("crypto");

const records = JSON.parse(
  fs.readFileSync(
    "data/raw/allRecords.json",
    "utf8"
  )
);

function sha(input) {
  return crypto
    .createHash("sha256")
    .update(input)
    .digest("hex");
}

const candidates = {
  joinNoSeparator: records.join(""),
  joinNewline: records.join("\n"),
  jsonStringifyArray: JSON.stringify(records),
  minifiedArray: JSON.stringify(records.map(x => x))
};

for (const [name, value] of Object.entries(candidates)) {
  console.log("\n" + name);
  console.log(sha(value));
}