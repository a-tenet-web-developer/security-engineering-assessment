const client = require("../api/client");

async function run() {
  try {
    const response = await client.get(
      "/api/v1/dataset?batch=true&range=0-499"
    );

    console.log(
      "Count:",
      response.data.count
    );

    console.log(
      "Records:",
      response.data.data.length
    );
  } catch (err) {
    console.log(
      err.response?.status
    );

    console.log(
      err.response?.data
    );
  }
}

run();