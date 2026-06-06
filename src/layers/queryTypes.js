const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync("data/jumbo/queries.json", "utf8")
);

const ops = {};

for (const q of data.queries) {
  ops[q.op] = (ops[q.op] || 0) + 1;
}

console.log(ops);

for (const op of Object.keys(ops)) {
  const sample = data.queries.find(q => q.op === op);

  console.log("\n================");
  console.log(op.toUpperCase());
  console.dir(sample, { depth: null });
}