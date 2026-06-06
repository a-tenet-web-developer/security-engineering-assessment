const fs = require("fs");
const crypto = require("crypto");

const encrypted = JSON.parse(
  fs.readFileSync(
    "data/raw/allRecords.json",
    "utf8"
  )
);

const decrypted = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

function sha256(input) {
  return crypto
    .createHash("sha256")
    .update(input)
    .digest("hex");
}

console.log("=== ENCRYPTED ===");

console.log(
  "JSON Stringify:",
  sha256(JSON.stringify(encrypted))
);

console.log(
  "Joined Records:",
  sha256(encrypted.join(""))
);

console.log(
  "Joined Newline:",
  sha256(encrypted.join("\n"))
);

console.log("\n=== DECRYPTED ===");

console.log(
  "JSON Stringify:",
  sha256(JSON.stringify(decrypted))
);

console.log(
  "Pretty JSON:",
  sha256(
    JSON.stringify(
      decrypted,
      null,
      2
    )
  )
);

console.log(
  "Minified Records:",
  sha256(
    decrypted
      .map(x => JSON.stringify(x))
      .join("")
  )
);

console.log(
  "Newline Records:",
  sha256(
    decrypted
      .map(x => JSON.stringify(x))
      .join("\n")
  )
);