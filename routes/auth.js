const express = require("express");
const { readDb } = require("../middleware/readDb");
const { registerSchema } = require("../validations/validations");
const fs = require("fs").promises;
const bcrypt = require("bcryptjs");
const { createPath } = require("../helpers/createPath");

const router = express.Router();

// GET login page
router.get("/login", (req, res) => {
  res.render("login", { title: "Login page" });
});

// GET register page
router.get("/register", (req, res) => {
  res.render("register", { title: "Register page" });
});

router.post("/register", readDb, async (req, res) => {
  const { body } = req;
  const { users } = res.locals;

  try {
    const validUser = await registerSchema.validateAsync(body);
    const hashPassword = await bcrypt.hash(validUser.password, 10);

    validUser.id = crypto.randomUUID();
    validUser.password = hashPassword;
    delete validUser.repeatPassword;

    users.push(validUser);

    await fs.writeFile(
      createPath("db", "users.json"),
      JSON.stringify(users, null, 2)
    );

    res.redirect("/");
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
