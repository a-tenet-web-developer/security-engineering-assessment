const client = require("../api/client");

(async () => {
  const repoUrl =
    "https://github.com/a-tenet-web-developer/security-engineering-assessment";

  const response = await client.post("/api/v1/submit", {
    type: "repo",
    value: repoUrl
  });

  console.log(response.data);
})();