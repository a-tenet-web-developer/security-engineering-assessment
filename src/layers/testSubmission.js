const client = require("../api/client");

async function run(type, value) {
  try {
    const response = await client.post(
      "/api/v1/submit",
      {
        type,
        value
      }
    );

    console.log(
      JSON.stringify(
        response.data,
        null,
        2
      )
    );
  } catch (err) {
    console.log(
      "STATUS:",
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

run(
  process.argv[2],
  process.argv[3]
);