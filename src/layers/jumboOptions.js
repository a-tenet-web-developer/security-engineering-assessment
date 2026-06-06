require("dotenv").config();
const axios = require("axios");

const BASE_URL = process.env.BASE_URL;
const API_KEY = process.env.API_KEY;

(async () => {
  try {
    const res = await axios({
      method: "OPTIONS",
      url: `${BASE_URL}/api/v1/dataset/jumbo`,
      headers: {
        Authorization: `Bearer ${API_KEY}`
      }
    });

    console.log("STATUS:", res.status);
    console.log("\nHEADERS:");
    console.log(res.headers);

    console.log("\nBODY:");
    console.dir(res.data, { depth: null });

  } catch (err) {
    console.log("STATUS:", err.response?.status);
    console.log("BODY:", err.response?.data);
  }
})();