const { body } = require("express-validator");

const restaurantValidator = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Restaurant name is required"),

    body("city")
        .trim()
        .notEmpty()
        .withMessage("City is required"),

    body("address")
        .trim()
        .notEmpty()
        .withMessage("Address is required"),

    body("cuisine")
        .trim()
        .notEmpty()
        .withMessage("Cuisine is required"),

    body("rating")
        .isFloat({ min: 0, max: 5 })
        .withMessage("Rating must be between 0 and 5")
];

module.exports = restaurantValidator;