const fs = require("fs");

const getPublishers = () => {
  const data = fs.readFileSync("./data/publishers.json");
  return JSON.parse(data);
};

const savePublishers = (publishers) => {
  fs.writeFileSync(
    "./data/publishers.json",
    JSON.stringify(publishers, null, 2)
  );
};

module.exports = {
  getPublishers,
  savePublishers
};