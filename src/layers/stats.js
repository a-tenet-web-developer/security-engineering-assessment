const client = require("../api/client");

async function run() {
  try {
    const response = await client.get("/api/v1/stats");

    console.log("STATUS:", response.status);

    console.log(
      JSON.stringify(
        response.data,
        null,
        2
      )
    );

    console.log("HEADERS:");
    console.log(response.headers);
  } catch (err) {
    console.error(
      err.response?.status,
      err.response?.data
    );
  }
}

run();