const client = require("../api/client");

async function run() {
  try {
    const response = await client.options(
      "/api/v1/dataset"
    );

    console.log("STATUS:", response.status);

    console.log("\nHEADERS:");
    console.log(response.headers);

    console.log("\nBODY:");
    console.log(response.data);
  } catch (error) {
    console.log(
      error.response?.status
    );

    console.log(
      error.response?.data
    );
  }
}

run();