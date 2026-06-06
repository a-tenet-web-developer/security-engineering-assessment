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

const chars = sorted.map(
  r => r.endpoint.split("/").pop()[0]
);

for(let row=0; row<20; row++){
  console.log(
    chars.slice(row*25,(row+1)*25).join("")
  );
}