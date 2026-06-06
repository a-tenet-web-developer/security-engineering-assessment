const {
  getDataset
} = require("../api/endpoints");

const {
  saveFile
} = require("../utils/file");

const {
  sha256,
  md5,
  sha1
} = require("../crypto/hash");

async function run() {
  const response = await getDataset();

  const buffer = Buffer.from(response.data);

  saveFile(
    "data/raw/dataset.bin",
    buffer
  );

  console.log("SHA256:", sha256(buffer));
  console.log("MD5:", md5(buffer));
  console.log("SHA1:", sha1(buffer));
}

run();