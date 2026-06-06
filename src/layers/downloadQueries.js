require("dotenv").config();
const axios = require("axios");
const fs = require("fs");

const BASE_URL = process.env.BASE_URL;
const API_KEY = process.env.API_KEY;

(async () => {
  try {
    const res = await axios.get(
      `${BASE_URL}/api/v1/challenges/algorithm/queries`,
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`
        }
      }
    );

    fs.mkdirSync("data/jumbo", { recursive: true });

    fs.writeFileSync(
      "data/jumbo/queries.json",
      JSON.stringify(res.data, null, 2)
    );

    console.log("Saved queries");

    console.log("Keys:");
    console.log(Object.keys(res.data));

    console.log("\nFirst Query:");
    console.dir(res.data.queries?.[0], { depth: null });

  } catch (err) {
    console.log("STATUS:", err.response?.status);
    console.log(err.response?.data);
  }
})();