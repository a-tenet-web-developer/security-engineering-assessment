const fs = require("fs");
const forge = require("node-forge");

const privateKeyPem =
  fs.readFileSync(
    "keys/private.pem",
    "utf8"
  );

const privateKey =
  forge.pki.privateKeyFromPem(
    privateKeyPem
  );

const encryptedRecords =
  JSON.parse(
    fs.readFileSync(
      "data/raw/allRecords.json",
      "utf8"
    )
  );

const decrypted = [];

for (const record of encryptedRecords) {
  try {
    const encryptedBytes =
      forge.util.decode64(record);

    const plaintext =
      privateKey.decrypt(
        encryptedBytes,
        "RSAES-PKCS1-V1_5"
      );

    decrypted.push(
      JSON.parse(plaintext)
    );
  } catch (err) {
    console.log(
      "Failed decrypt:",
      err.message
    );
  }
}

fs.writeFileSync(
  "data/decrypted/decrypted.json",
  JSON.stringify(
    decrypted,
    null,
    2
  )
);

console.log(
  "Decrypted:",
  decrypted.length
);