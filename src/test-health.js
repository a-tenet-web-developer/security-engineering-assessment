const axios = require("axios");
require("dotenv").config();

async function test() {
  const response = await axios.get(
    `${process.env.BASE_URL}/api/v1/health`
  );

  console.log(response.status);
  console.log(response.data);
}

test();