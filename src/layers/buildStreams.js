const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

const sorted = [...data].sort(
  (a,b) =>
    new Date(a.timestamp) -
    new Date(b.timestamp)
);

const endpointMap = {};
[...new Set(sorted.map(x => x.endpoint))]
  .sort()
  .forEach((v,i)=>endpointMap[v]=String.fromCharCode(65+i));

const segmentMap = {};
[...new Set(sorted.map(x => x.user_segment))]
  .sort()
  .forEach((v,i)=>segmentMap[v]=String.fromCharCode(65+i));

const methodMap = {};
[...new Set(sorted.map(x => x.method))]
  .sort()
  .forEach((v,i)=>methodMap[v]=String.fromCharCode(65+i));

const statusMap = {};
[...new Set(sorted.map(x => x.status_code))]
  .sort((a,b)=>a-b)
  .forEach((v,i)=>statusMap[v]=String.fromCharCode(65+i));

console.log("\nENDPOINT");
console.log(sorted.map(x=>endpointMap[x.endpoint]).join(""));

console.log("\nSEGMENT");
console.log(sorted.map(x=>segmentMap[x.user_segment]).join(""));

console.log("\nMETHOD");
console.log(sorted.map(x=>methodMap[x.method]).join(""));

console.log("\nSTATUS");
console.log(sorted.map(x=>statusMap[x.status_code]).join(""));