var express = require("express");
const { readDb } = require("../middleware/readDb");
const { createPath } = require("../helpers/createPath");
var router = express.Router();
const fs = require("fs").promises;

/* GET home page. */
router.get("/", readDb, function (req, res, next) {
  const { users } = res.locals;
  res.render("index", { title: "Homepage", users });
});

// DELETE user by ID
router.delete("/:id", readDb, async (req, res) => {
  const { users } = res.locals;
  const { id } = req.params;

  const newUsers = users.filter((user) => user.id !== id);

  // Add to DB
  await fs.writeFile(
    createPath("db", "users.json"),
    JSON.stringify(newUsers, null, 2)
  );

  res.status(200).json({message: `User with ID ${id} successfuly deleted`});
});

module.exports = router;
