const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

for (const row of data) {
  const text = JSON.stringify(row);

  if (
    text.includes("flag") ||
    text.includes("answer") ||
    text.includes("secret") ||
    text.includes("hidden") ||
    text.includes("message")
  ) {
    console.log(row);
  }
}

console.log("Done");