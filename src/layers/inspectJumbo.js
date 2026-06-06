const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync("data/jumbo/jumbo.json", "utf8")
);

console.log("Keys:");
console.log(Object.keys(data));

console.log("\nCount:");
console.log(data.count);

console.log("\nRecords Length:");
console.log(data.records.length);

console.log("\nFirst Record:");
console.dir(data.records[0], { depth: null });

console.log("\nSecond Record:");
console.dir(data.records[1], { depth: null });