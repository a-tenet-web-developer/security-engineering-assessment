const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

const sorted = [...data].sort(
  (a,b)=>new Date(a.timestamp)-new Date(b.timestamp)
);

const signals = {
  first20: sorted.slice(0,20),
  last20: sorted.slice(-20),

  byTimestampEndpoint: sorted.map(
    x => x.endpoint.split("/").pop()
  ),

  byTimestampSegment: sorted.map(
    x => x.user_segment
  ),

  byTimestampMethod: sorted.map(
    x => x.method
  ),

  byTimestampStatus: sorted.map(
    x => x.status_code
  )
};

fs.writeFileSync(
  "data/analysis/signals.json",
  JSON.stringify(signals, null, 2)
);

console.log("saved");
