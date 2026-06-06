
const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

const statusCounts = {};
const endpointCounts = {};
const segmentCounts = {};

for (const row of data) {
  statusCounts[row.status_code] =
    (statusCounts[row.status_code] || 0) + 1;

  endpointCounts[row.endpoint] =
    (endpointCounts[row.endpoint] || 0) + 1;

  segmentCounts[row.user_segment] =
    (segmentCounts[row.user_segment] || 0) + 1;
}

console.log("Status");
console.table(statusCounts);

console.log("Endpoint");
console.table(endpointCounts);

console.log("Segment");
console.table(segmentCounts);