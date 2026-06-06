const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

console.log("First Record:");
console.log(
  JSON.stringify(
    data[0],
    null,
    2
  )
);

console.log("\nFields:");
console.log(Object.keys(data[0]));