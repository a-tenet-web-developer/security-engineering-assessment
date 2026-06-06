require("dotenv").config();

const axios = require("axios");

const client = axios.create({
  baseURL: process.env.BASE_URL,
  timeout: 30000,
  headers: {
    Authorization: `Bearer ${process.env.API_KEY}`,
    "Content-Type": "application/json"
  }
});

client.interceptors.request.use(config => {
  console.log(
    `[REQUEST] ${config.method?.toUpperCase()} ${config.url}`
  );
  return config;
});

client.interceptors.response.use(
  response => {
    console.log(
      `[RESPONSE] ${response.status} ${response.config.url}`
    );

    console.log("RateLimit:", {
      remaining: response.headers["ratelimit-remaining"],
      reset: response.headers["ratelimit-reset"]
    });

    return response;
  },
  error => {
    if (error.response) {
      console.log(
        `[ERROR] ${error.response.status}`,
        error.response.data
      );
    }

    throw error;
  }
);

module.exports = client;