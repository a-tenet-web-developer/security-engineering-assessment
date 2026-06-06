const client = require("../api/client");

const value = process.argv[2];

(async () => {
  const res = await client.post(
    "/api/v1/submit",
    {
      type: "analysis",
      value
    }
  );

  console.log(res.data);
})();