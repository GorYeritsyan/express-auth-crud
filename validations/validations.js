const joi = require("joi");

const registerSchema = joi.object({
  name: joi.string().min(3).max(30),
  email: joi.string().email(),
  password: joi.string().pattern(/^[a-zA-Z0-9]{3,30}$/),
  repeatPassword: joi.ref("password"),
});

module.exports = {
  registerSchema,
};
