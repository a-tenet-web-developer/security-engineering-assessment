const fs = require("fs");
const crypto = require("crypto");

const encrypted = fs.readFileSync(
  "data/raw/allRecords.json"
);

const decrypted = fs.readFileSync(
  "data/decrypted/decrypted.json"
);

console.log(
  "Encrypted SHA256:"
);

console.log(
  crypto
    .createHash("sha256")
    .update(encrypted)
    .digest("hex")
);

console.log(
  "\nDecrypted SHA256:"
);

console.log(
  crypto
    .createHash("sha256")
    .update(decrypted)
    .digest("hex")
);