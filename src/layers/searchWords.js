const fs = require("fs");

const records = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

for (const r of records) {
  for (const [k, v] of Object.entries(r)) {
    if (typeof v === "string") {
      if (/^[A-Za-z]{4,}$/.test(v)) {
        console.log(k, v);
      }
    }
  }
}