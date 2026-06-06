const client = require("../api/client");

async function run() {
  try {
    const response = await client.post(
      "/api/v1/submit",
      {
        type: "invalid_type",
        value: "test"
      }
    );

    console.log(response.data);
  } catch (err) {
    console.log("STATUS:");
    console.log(err.response?.status);

    console.log("BODY:");
    console.log(
      JSON.stringify(
        err.response?.data,
        null,
        2
      )
    );
  }
}

run();