const client = require("./client");

async function health() {
  return client.get("/api/v1/health");
}

async function getDataset() {
  return client.get("/api/v1/dataset", {
    responseType: "arraybuffer"
  });
}

async function getTimeRemaining() {
  return client.get("/api/v1/time");
}

async function submit(payload) {
  return client.post(
    "/api/v1/submissions",
    payload
  );
}

module.exports = {
  health,
  getDataset,
  getTimeRemaining,
  submit
};