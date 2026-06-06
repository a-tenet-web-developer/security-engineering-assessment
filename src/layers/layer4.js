const fs = require("fs");

async function run() {
  const records = JSON.parse(
    fs.readFileSync(
      "data/decrypted/data.json",
      "utf8"
    )
  );

  const duplicates = new Set();
  const seen = new Set();

  for (const item of records) {
    if (seen.has(item.id)) {
      duplicates.add(item.id);
    }

    seen.add(item.id);
  }

  console.log(
    "Duplicate IDs:",
    duplicates.size
  );
}

run();