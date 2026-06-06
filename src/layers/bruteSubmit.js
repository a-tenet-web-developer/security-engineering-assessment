const { execSync } = require("child_process");

const candidates = [
  {
    type: "content_hash",
    value: "552dbb145d18af29dc312006835d2668743b8a3d40635ab1a336d8b75ff9eff8"
  },
  {
    type: "content_hash",
    value: "b47e6028d256abca5827bc42cb0986ec9ab7a4b9495e6c9c0e7792084019a0db"
  },
  {
    type: "content_hash",
    value: "dc6e4c4e32abe7d7d88718a4c945406805a638061b92ccc12dcc9b4176fa9bed"
  },
  {
    type: "content_hash",
    value: "169bf1b6d54c8535034190502cf360b4e0d45e812158c685a8b0c962809fde8d"
  },
  {
    type: "decrypted_hash",
    value: "608026ac0274f80c8a35eadbc1c16cb5c037e39ba17bdee2f076c1d62e943661"
  },
  {
    type: "decrypted_hash",
    value: "5c325284785d8e4b5e4349c014ce45276d21d6fb0ef5d4caaccfe6910ef91cd8"
  },
  {
    type: "decrypted_hash",
    value: "8f4bfcb379609e257c4160dada529624c4e23544aa69c8e1e064e56348f28d59"
  }
];

for (const c of candidates) {
  console.log("\n========================");
  console.log(c.type, c.value);

  execSync(
    `node src/layers/testSubmission.js ${c.type} ${c.value}`,
    { stdio: "inherit" }
  );
}