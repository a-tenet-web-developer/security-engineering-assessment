const fs = require("fs");

const records = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

records
  .sort((a,b)=>a.timestamp.localeCompare(b.timestamp))
  .slice(0,20)
  .forEach((r,i)=>{
    console.log(
      i,
      r.endpoint,
      r.method,
      r.user_segment,
      r.status_code
    );
  });