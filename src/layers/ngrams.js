const fs = require("fs");

const text = fs.readFileSync(
  "streams.txt",
  "utf8"
);

function countN(str,n){
  const map={};

  for(let i=0;i<=str.length-n;i++){
    const g=str.slice(i,i+n);
    map[g]=(map[g]||0)+1;
  }

  return Object.entries(map)
    .sort((a,b)=>b[1]-a[1])
    .slice(0,30);
}

console.log(countN(text,3));
console.log(countN(text,4));
console.log(countN(text,5));