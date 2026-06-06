// submitProbe2.js

const client = require("../api/client");

async function run() {
  try {
    const res = await client.post(
      "/api/v1/submit",
      {}
    );

    console.log(res.data);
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

    console.log("HEADERS:");
    console.log(err.response?.headers);
  }
}

run();