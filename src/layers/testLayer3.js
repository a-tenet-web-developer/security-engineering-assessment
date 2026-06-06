const client = require("../api/client");

const word = process.argv[2];

(async () => {
  try {
    const res = await client.post(
      "/api/v1/submit",
      {
        type: "analysis",
        value: word
      }
    );

    console.log(res.data);
  } catch (e) {
    console.log(e.response?.data);
  }
})();