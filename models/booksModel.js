const fs = require("fs");

const getBooks = () => {
  const data = fs.readFileSync("./data/books.json");
  return JSON.parse(data);
};

const saveBooks = (books) => {
  fs.writeFileSync(
    "./data/books.json",
    JSON.stringify(books, null, 2)
  );
};

module.exports = {
  getBooks,
  saveBooks
};