const client = require("../api/client");

const endpoints = [
  "/api/v1/dataset/key",
  "/api/v1/public-key",
  "/api/v1/public_key",
  "/api/v1/private-key",
  "/api/v1/private_key",
  "/api/v1/rsa",
  "/api/v1/crypto",
  "/api/v1/decrypt",
  "/api/v1/decryption",
  "/api/v1/key",
  "/api/v1/keys"
];

async function probeEndpoint(endpoint) {
  try {
    const response = await client.get(endpoint);

    console.log("\n================================");
    console.log(`FOUND: ${endpoint}`);
    console.log("STATUS:", response.status);

    console.log("\nHEADERS:");
    console.log(response.headers);

    console.log("\nBODY:");
    console.log(
      JSON.stringify(response.data, null, 2)
    );
  } catch (error) {
    console.log(
      `${endpoint} -> ${error.response?.status || error.message}`
    );
  }
}

async function run() {
  console.log("Starting RSA/Crypto probe...\n");

  for (const endpoint of endpoints) {
    await probeEndpoint(endpoint);
  }

  console.log("\nProbe completed.");
}

run();