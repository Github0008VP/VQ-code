const express = require('express');
const restaurantController = require('../controller/restaurant.controller.js');

const router = express.Router();


router.post("/signup", restaurantController.signup);
router.post("/login", restaurantController.login);

router.post("/menu", restaurantController.createMenu);

router.get("/menu", restaurantController.getMenu);

module.exports = router;