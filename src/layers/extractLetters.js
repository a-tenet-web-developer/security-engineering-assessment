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

function letter(n){
  return String.fromCharCode(
    65 + (n % 26)
  );
}

let latency = "";
let bytes = "";

for(const r of sorted){
  latency += letter(r.latency_ms);
  bytes += letter(r.request_bytes);
}

console.log("LATENCY");
console.log(latency.slice(0,300));

console.log("\nBYTES");
console.log(bytes.slice(0,300));