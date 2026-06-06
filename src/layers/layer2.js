const fs = require("fs");

async function run() {
  const encrypted =
    fs.readFileSync(
      "data/raw/dataset.bin",
      "utf8"
    );

  console.log(
    "Encrypted length:",
    encrypted.length
  );

  // decrypt here after key discovery
}

run();