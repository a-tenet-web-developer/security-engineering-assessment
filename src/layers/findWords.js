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

const endpointInitials =
  sorted
    .map(x =>
      x.endpoint
        .split("/")
        .pop()[0]
    )
    .join("");

console.log(
  endpointInitials
  .match(/[a-z]{4,}/g)
);