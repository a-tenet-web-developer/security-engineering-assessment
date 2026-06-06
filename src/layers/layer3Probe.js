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

const endpointMap = {
  "/api/v1/analytics":"A",
  "/api/v1/auth/login":"L",
  "/api/v1/auth/refresh":"R",
  "/api/v1/billing":"B",
  "/api/v1/notifications":"N",
  "/api/v1/orders":"O",
  "/api/v1/products":"P",
  "/api/v1/search":"S",
  "/api/v1/users":"U",
  "/api/v1/webhooks":"W"
};

console.log(
  sorted
    .map(x => endpointMap[x.endpoint])
    .join("")
);