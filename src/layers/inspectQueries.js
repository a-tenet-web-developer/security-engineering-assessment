const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync("data/jumbo/queries.json", "utf8")
);

console.log("Keys:");
console.log(Object.keys(data));

console.log("\nCount:");
console.log(data.count || data.queries?.length);

console.log("\nFirst Query:");
console.dir(data.queries[0], { depth: null });

console.log("\nSecond Query:");
console.dir(data.queries[1], { depth: null });

console.log("\nThird Query:");
console.dir(data.queries[2], { depth: null });