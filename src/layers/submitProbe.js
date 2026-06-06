const client = require("../api/client");

async function run() {
  try {
    const response =
      await client.post(
        "/api/v1/submissions",
        {}
      );

    console.log(response.data);
  } catch (err) {
    console.log(
      err.response?.status
    );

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