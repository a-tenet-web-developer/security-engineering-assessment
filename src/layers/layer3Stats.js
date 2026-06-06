const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

function count(field) {
  const map = {};

  for (const row of data) {
    map[row[field]] =
      (map[row[field]] || 0) + 1;
  }

  return Object.entries(map)
    .sort((a,b)=>b[1]-a[1]);
}

console.log("Endpoints");
console.table(count("endpoint"));

console.log("Segments");
console.table(count("user_segment"));

console.log("Methods");
console.table(count("method"));

console.log("Status");
console.table(count("status_code"));