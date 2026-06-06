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

const decrypted = [];

for (let i = 0; i < records.length; i++) {
  try {
    const encrypted = Buffer.from(
      records[i],
      "base64"
    );

    const plain = crypto.privateDecrypt(
      {
        key: privateKey,
        padding:
          crypto.constants.RSA_PKCS1_PADDING
      },
      encrypted
    );

    decrypted.push(
      JSON.parse(
        plain.toString("utf8")
      )
    );
  } catch (err) {
    console.log(
      `Failed record ${i}`
    );

    console.log(err.message);
  }
}

fs.mkdirSync(
  "data/decrypted",
  { recursive: true }
);

fs.writeFileSync(
  "data/decrypted/decrypted.json",
  JSON.stringify(
    decrypted,
    null,
    2
  )
);

console.log(
  `Decrypted ${decrypted.length} records`
);