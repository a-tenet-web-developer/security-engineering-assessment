const crypto = require("crypto");

function aes256cbcDecrypt(
  encrypted,
  key,
  iv
) {
  const decipher =
    crypto.createDecipheriv(
      "aes-256-cbc",
      key,
      iv
    );

  let decrypted =
    decipher.update(
      encrypted,
      "base64",
      "utf8"
    );

  decrypted += decipher.final("utf8");

  return decrypted;
}

module.exports = {
  aes256cbcDecrypt
};