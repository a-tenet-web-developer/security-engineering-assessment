const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

// sort by timestamp
const sorted = [...data].sort(
  (a,b) =>
    new Date(a.timestamp) -
    new Date(b.timestamp)
);

console.log(
  "Endpoints initials:"
);

console.log(
  sorted
    .map(x =>
      x.endpoint
        .split("/")
        .pop()[0]
    )
    .join("")
);

console.log(
  "\nSegments initials:"
);

console.log(
  sorted
    .map(x =>
      x.user_segment[0]
    )
    .join("")
);

console.log(
  "\nMethods:"
);

console.log(
  sorted
    .map(x =>
      x.method[0]
    )
    .join("")
);

console.log(
  "\nStatus:"
);

console.log(
  sorted
    .map(x =>
      String(x.status_code)[0]
    )
    .join("")
);