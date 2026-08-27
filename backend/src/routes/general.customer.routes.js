const express = require('express');
const customerController = require('../controller/customer.controller.js');

const router = express.Router();

router.get('/menu', customerController.getData)

router.post('/login', customerController.login)

router.post('/signUp', customerController.signUp)
router.post("/order", customerController.createOrder);

module.exports =  router;
