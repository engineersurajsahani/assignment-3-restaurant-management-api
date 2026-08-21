const { body } = require("express-validator");

const menuValidator = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Menu item name is required"),

    body("price")
        .isFloat({ min: 0 })
        .withMessage("Price must be a positive number"),

    body("isAvailable")
        .optional()
        .isBoolean()
        .withMessage("isAvailable must be true or false")
];

module.exports = menuValidator;