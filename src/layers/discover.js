const client = require("../api/client");

const endpoints = [
  "/api/v1",
  "/api/v1/",
  "/api/v1/help",
  "/api/v1/docs",
  "/api/v1/openapi.json",

  "/api/v1/dataset",
  "/api/v1/stats",

  "/api/v1/submissions",

  "/api/v1/challenges",

  "/api/v1/layer1",
  "/api/v1/layer2",
  "/api/v1/layer3",
  "/api/v1/layer4",

  "/api/v1/key",
  "/api/v1/keys",

  "/api/v1/decrypt",
  "/api/v1/decryption",

  "/api/v1/hints",
  "/api/v1/hint",

  "/api/v1/answer",

  "/api/v1/time"
];

// const endpoints = [
//   "/api/v1/dataset?page=2",
//   "/api/v1/dataset?page=3",
//   "/api/v1/dataset?batch=true&range=0-99",
//   "/api/v1/stats"
// ];

// const endpoints = [
//   "/api/v1/time",
//   "/api/v1/challenges",
//   "/api/v1/dataset",
//   "/api/v1/key",
//   "/api/v1/keys",
//   "/api/v1/meta",
//   "/api/v1/metadata",
//   "/api/v1/status",
//   "/api/v1/submission",
//   "/api/v1/submissions",
//   "/api/v1/me"
// ];

async function inspectEndpoint(endpoint) {
  try {
    const response = await client.get(endpoint);

    console.log("\n================================");
    console.log(`ENDPOINT: ${endpoint}`);
    console.log(`STATUS: ${response.status}`);

    console.log("\nHEADERS:");
    console.log(response.headers);

    console.log("\nBODY:");
    console.log(
      JSON.stringify(response.data, null, 2)
    );
  } catch (error) {
    console.log("\n================================");
    console.log(`ENDPOINT: ${endpoint}`);

    if (error.response) {
      console.log(
        `STATUS: ${error.response.status}`
      );

      console.log("\nBODY:");
      console.log(error.response.data);

      console.log("\nHEADERS:");
      console.log(error.response.headers);
    } else {
      console.log(error.message);
    }
  }
}

async function run() {
  console.log(
    "\nStarting endpoint discovery..."
  );

  for (const endpoint of endpoints) {
    await inspectEndpoint(endpoint);
  }

  console.log(
    "\nDiscovery completed."
  );
}

run();