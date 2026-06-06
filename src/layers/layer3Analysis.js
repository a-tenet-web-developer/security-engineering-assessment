const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

const sorted = [...data].sort(
  (a, b) =>
    new Date(a.timestamp) -
    new Date(b.timestamp)
);

const endpoints = [
  ...new Set(
    sorted.map(x => x.endpoint)
  )
].sort();

console.log("Endpoint Mapping:");

endpoints.forEach((e, i) => {
  console.log(
    `${String.fromCharCode(65 + i)} -> ${e}`
  );
});

console.log("\nEncoded Sequence:");

console.log(
  sorted
    .map(
      x =>
        String.fromCharCode(
          65 +
            endpoints.indexOf(
              x.endpoint
            )
        )
    )
    .join("")
);