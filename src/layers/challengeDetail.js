// src/layers/challengeDetail.js

const client = require("../api/client");

(async () => {
  const endpoints = [
    "/api/v1/challenges/algorithm",
    "/api/v1/challenges/design",
    "/api/v1/challenges/ui"
  ];

  for (const ep of endpoints) {
    try {
      const res = await client.get(ep);

      console.log("\n====");
      console.log(ep);
      console.log(res.data);
    } catch (e) {
      console.log("\n====");
      console.log(ep);
      console.log(e.response?.status);
      console.log(e.response?.data);
    }
  }
})();