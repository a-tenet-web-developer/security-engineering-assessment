  // segmentGrid.js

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

  const rows = [];

  for (let i=0;i<20;i++) {
    rows.push(
      sorted
        .slice(i*25,(i+1)*25)
        .map(r=>r.user_segment[0])
        .join("")
    );
  }

  console.log(rows.join("\n"));