const fs = require("fs");
const crypto = require("crypto");

const privateKey = fs.readFileSync(
  "keys/private.pem",
  "utf8"
);

const records = JSON.parse(
  fs.readFileSync(
    "data/raw/allRecords.json",
    "utf8"
  )
);

const encrypted = Buffer.from(
  records[0],
  "base64"
);

try {
  const decrypted = crypto.privateDecrypt(
    {
      key: privateKey,
      padding:
        crypto.constants.RSA_PKCS1_PADDING
    },
    encrypted
  );

  console.log(
    "SUCCESS PKCS1"
  );

  console.log(
    decrypted.toString("utf8")
  );
} catch (err) {
  console.log(
    "PKCS1 FAILED:"
  );

  console.log(err.message);
}

try {
  const decrypted = crypto.privateDecrypt(
    {
      key: privateKey,
      padding:
        crypto.constants.RSA_PKCS1_OAEP_PADDING
    },
    encrypted
  );

  console.log(
    "SUCCESS OAEP"
  );

  console.log(
    decrypted.toString("utf8")
  );
} catch (err) {
  console.log(
    "OAEP FAILED:"
  );

  console.log(err.message);
}