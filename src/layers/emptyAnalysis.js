const client = require("../api/client");

(async () => {
  try {
    const res = await client.post(
      "/api/v1/submit",
      {
        type: "analysis",
        value: "test"
      }
    );

    console.log(res.data);
  } catch (e) {
    console.log(
      e.response?.status
    );
    console.log(
      e.response?.data
    );
  }
})();