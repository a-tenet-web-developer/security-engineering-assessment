const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

console.log(
  "Unique endpoints:",
  new Set(
    data.map(x => x.endpoint)
  ).size
);

console.log(
  "Unique methods:",
  [
    ...new Set(
      data.map(x => x.method)
    )
  ]
);

console.log(
  "Unique user segments:",
  [
    ...new Set(
      data.map(x => x.user_segment)
    )
  ]
);

console.log(
  "Unique status codes:",
  [
    ...new Set(
      data.map(x => x.status_code)
    )
  ]
);