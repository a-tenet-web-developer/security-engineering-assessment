const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

const sorted = [...data].sort(
  (a,b)=>new Date(a.timestamp)-new Date(b.timestamp)
);

const rows = [];

for (let row = 0; row < 20; row++) {
  rows.push(
    sorted
      .slice(row * 25, (row + 1) * 25)
      .map(r => r.user_segment[0])
      .join("")
  );
}

for (let col = 0; col < 25; col++) {
  let s = "";

  for (let row = 0; row < 20; row++) {
    s += rows[row][col];
  }

  console.log(col, s);
}