// src/layers/submitLayer3Probe.js

const client = require("../api/client");

(async () => {
  const candidates = [
    { type: "analysis", value: "HELLO" },
    { type: "transcript", value: "HELLO" }
  ];

  for (const c of candidates) {
    const res = await client.post(
      "/api/v1/submit",
      c
    );

    console.log("\n====");
    console.log(c);
    console.log(res.data);
  }
})();