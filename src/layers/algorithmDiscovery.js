const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

const endpointMap = {
  "/api/v1/analytics": "A",
  "/api/v1/auth/login": "B",
  "/api/v1/auth/refresh": "C",
  "/api/v1/billing": "D",
  "/api/v1/notifications": "E",
  "/api/v1/orders": "F",
  "/api/v1/products": "G",
  "/api/v1/search": "H",
  "/api/v1/users": "I",
  "/api/v1/webhooks": "J"
};

const sorted = [...data].sort(
  (a,b) =>
    new Date(a.timestamp) -
    new Date(b.timestamp)
);

const sequence = sorted
  .map(r => endpointMap[r.endpoint])
  .join("");

console.log(sequence);
console.log("Length:", sequence.length);