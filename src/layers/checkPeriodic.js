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

for (let step = 2; step <= 20; step++) {
  let s = "";

  for (let i = 0; i < sorted.length; i += step) {
    s += sorted[i].endpoint.split("/").pop()[0];
  }

  console.log("\nSTEP", step);
  console.log(s.slice(0,100));
}