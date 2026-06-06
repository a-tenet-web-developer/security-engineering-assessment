const fs = require("fs");
const path = require("path");

function saveFile(filepath, data) {
  const fullPath = path.resolve(filepath);

  fs.mkdirSync(path.dirname(fullPath), {
    recursive: true
  });

  fs.writeFileSync(fullPath, data);
}

function readFile(filepath) {
  return fs.readFileSync(filepath);
}

module.exports = {
  saveFile,
  readFile
};