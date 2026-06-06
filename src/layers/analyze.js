const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

console.log(
  "Total Records:",
  data.length
);

const endpoints = {};

for (const item of data) {
  endpoints[item.endpoint] =
    (endpoints[item.endpoint] || 0) + 1;
}

console.log(
  "\nTop Endpoints:"
);

console.table(
  Object.entries(endpoints)
    .sort((a,b)=>b[1]-a[1])
    .slice(0,20)
);