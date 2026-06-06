const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(
    "data/decrypted/decrypted.json",
    "utf8"
  )
);

function initialsBy(sortField, extractor) {
  const sorted = [...data].sort((a, b) => {
    if (sortField === "timestamp") {
      return (
        new Date(a.timestamp) -
        new Date(b.timestamp)
      );
    }

    return a[sortField] > b[sortField]
      ? 1
      : -1;
  });

  return sorted
    .map(extractor)
    .join("");
}

console.log(
  "\nEndpoint Initials (timestamp)"
);
console.log(
  initialsBy(
    "timestamp",
    x => x.endpoint.split("/").pop()[0]
  )
);

console.log(
  "\nSegment Initials (timestamp)"
);
console.log(
  initialsBy(
    "timestamp",
    x => x.user_segment[0]
  )
);

console.log(
  "\nMethod Initials (timestamp)"
);
console.log(
  initialsBy(
    "timestamp",
    x => x.method[0]
  )
);

console.log(
  "\nEndpoint Initials (latency)"
);
console.log(
  initialsBy(
    "latency_ms",
    x => x.endpoint.split("/").pop()[0]
  )
);

console.log(
  "\nEndpoint Initials (status)"
);
console.log(
  initialsBy(
    "status_code",
    x => x.endpoint.split("/").pop()[0]
  )
);