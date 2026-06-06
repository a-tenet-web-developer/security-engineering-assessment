require("dotenv").config();
const axios = require("axios");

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

    console.log("STATUS:", res.status);

    console.log("\nDATA:");
    console.dir(res.data, { depth: 3 });

  } catch (err) {
    console.log("STATUS:", err.response?.status);
    console.log("BODY:", err.response?.data);
  }
})();