const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

const sorted = [...data].sort(
  (a,b)=>
    new Date(a.timestamp) -
    new Date(b.timestamp)
);

for (let i = 0; i < 20; i++) {
  const r = sorted[i];

  console.log(
    [
      r.endpoint.split("/").pop(),
      r.user_segment,
      r.method,
      r.status_code
    ].join(" | ")
  );
}