const fs = require("fs");
const client = require("../api/client");

async function run() {
  const allRecords = [];

  for (let start = 0; start < 500; start += 100) {
    const end = start + 99;

    const response = await client.get(
      `/api/v1/dataset?batch=true&range=${start}-${end}`
    );

    console.log(
      `Downloaded ${start}-${end}`
    );

    allRecords.push(
      ...response.data.data
    );
  }

  fs.writeFileSync(
    "data/raw/allRecords.json",
    JSON.stringify(
      allRecords,
      null,
      2
    )
  );

  console.log(
    `Saved ${allRecords.length} records`
  );
}

run();