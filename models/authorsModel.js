const fs = require("fs");

const getAuthors = () => {
  const data = fs.readFileSync("./data/authors.json");
  return JSON.parse(data);
};

const saveAuthors = (authors) => {
  fs.writeFileSync(
    "./data/authors.json",
    JSON.stringify(authors, null, 2)
  );
};

module.exports = {
  getAuthors,
  saveAuthors
};