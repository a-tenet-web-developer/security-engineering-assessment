const client = require("../api/client");

const endpoints = [
  "/api/v1/challenges",
  "/api/v1/challenges/design",
  "/api/v1/challenges/ui",
  "/api/v1/challenges/algorithm"
];

async function run() {
  for (const endpoint of endpoints) {
    try {
      const response = await client.get(endpoint);

      console.log("\n====================");
      console.log(endpoint);
      console.log("====================");

      console.log(
        JSON.stringify(
          response.data,
          null,
          2
        )
      );
    } catch (err) {
      console.log("\n====================");
      console.log(endpoint);

      console.log(
        err.response?.status
      );

      console.log(
        err.response?.data
      );
    }
  }
}

run();