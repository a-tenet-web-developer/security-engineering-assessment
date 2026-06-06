const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

const seen = new Set();
let dupes = 0;

for (const row of data) {
  const key = JSON.stringify(row);

  if (seen.has(key)) {
    dupes++;
  }

  seen.add(key);
}

console.log({
  total: data.length,
  unique: seen.size,
  duplicates: dupes
});