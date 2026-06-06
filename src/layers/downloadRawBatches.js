const fs = require("fs");
const client = require("../api/client");

async function run() {
  const batches = [];

  for (let start = 0; start < 500; start += 100) {
    const end = start + 99;

    const response = await client.get(
      `/api/v1/dataset?batch=true&range=${start}-${end}`
    );

    batches.push(response.data);
  }

  fs.mkdirSync("data/raw", { recursive: true });

  fs.writeFileSync(
    "data/raw/rawBatches.json",
    JSON.stringify(batches)
  );

  console.log("Saved raw batches");
}

run();