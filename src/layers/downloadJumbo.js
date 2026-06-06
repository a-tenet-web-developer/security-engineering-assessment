require("dotenv").config();
const axios = require("axios");
const fs = require("fs");

const BASE_URL = process.env.BASE_URL;
const API_KEY = process.env.API_KEY;

(async () => {
  // Step 1: Request bulk token
  const tokenRes = await axios.post(
    `${BASE_URL}/api/v1/dataset/jumbo/bulk-request`,
    {},
    {
      headers: {
        Authorization: `Bearer ${API_KEY}`
      }
    }
  );

  console.log("TOKEN RESPONSE:");
  console.log(tokenRes.data);

  const token =
    tokenRes.data.token ||
    tokenRes.data.download_token ||
    tokenRes.data.value;

  console.log("TOKEN:", token);

  // Step 2: Download jumbo dataset
  const dataRes = await axios.get(
    `${BASE_URL}/api/v1/dataset/jumbo/bulk/${token}`
  );

  fs.mkdirSync("data/jumbo", { recursive: true });

  fs.writeFileSync(
    "data/jumbo/jumbo.json",
    JSON.stringify(dataRes.data)
  );

  console.log("Saved jumbo dataset");
})();