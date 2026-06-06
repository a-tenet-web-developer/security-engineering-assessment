const fs = require("fs");
const crypto = require("crypto");

const pem = fs.readFileSync(
  "keys/private.pem",
  "utf8"
);

const key = crypto.createPrivateKey(pem);

console.log(
  "Type:",
  key.asymmetricKeyType
);

console.log(
  "Details:",
  key.asymmetricKeyDetails
);