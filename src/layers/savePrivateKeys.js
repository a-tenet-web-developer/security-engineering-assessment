const fs = require("fs");
const client = require("../api/client");

async function run() {
  const response = await client.get(
    "/api/v1/private-key"
  );

  fs.mkdirSync("keys", {
    recursive: true
  });

  fs.writeFileSync(
    "keys/private.pem",
    response.data
  );

  console.log(
    "Private key saved to keys/private.pem"
  );
}

run().catch(console.error);