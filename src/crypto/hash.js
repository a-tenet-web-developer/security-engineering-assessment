const crypto = require("crypto");

function sha256(buffer) {
  return crypto
    .createHash("sha256")
    .update(buffer)
    .digest("hex");
}

function md5(buffer) {
  return crypto
    .createHash("md5")
    .update(buffer)
    .digest("hex");
}

function sha1(buffer) {
  return crypto
    .createHash("sha1")
    .update(buffer)
    .digest("hex");
}

module.exports = {
  sha256,
  md5,
  sha1
};