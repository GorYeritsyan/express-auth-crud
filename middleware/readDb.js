const fs = require("fs").promises;
const path = require("path");

const readDb = async (req, res, next) => {
  try {
    const users = JSON.parse(
      await fs.readFile(path.join(__dirname, "..", "db", "users.json"), "utf-8")
    );

    res.locals.users = users;
    next();
  } catch (error) {
    res.send(error);
  }
};

module.exports = { readDb };
