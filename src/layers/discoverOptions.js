const client = require("../api/client");

const endpoints = [
  "/api/v1/challenges",
  "/api/v1/submissions"
];

async function run() {
  for (const endpoint of endpoints) {
    try {
      const response = await client.options(endpoint);

      console.log("\n================");
      console.log(endpoint);

      console.log("STATUS:");
      console.log(response.status);

      console.log("HEADERS:");
      console.log(response.headers);

      console.log("BODY:");
      console.log(response.data);
    } catch (err) {
      console.log(endpoint);

      console.log(
        err.response?.status
      );

      console.log(
        err.response?.headers
      );
    }
  }
}

run();