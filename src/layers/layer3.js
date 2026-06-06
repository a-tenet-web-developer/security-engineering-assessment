const fs = require("fs");

async function run() {
  const records = JSON.parse(
    fs.readFileSync(
      "data/decrypted/data.json",
      "utf8"
    )
  );

  console.log(
    "Record Count:",
    records.length
  );

  const firstLetters =
    records
      .map(r => r.name?.[0] || "")
      .join("");

  console.log(
    "First Letters:",
    firstLetters
  );
}

run();