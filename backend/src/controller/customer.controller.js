const Userc = require('../models/usermodels/user.model.js');
const Menu = require('../models/Restaurantmodels/food.restaurant.model.js');
const Order = require("../models/ordermodels/order.model.js");

const login = async (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Fill all the information!!!"
        });
    }

    const user = await Userc.findOne({ email });

    if (!user) {
        return res.status(401).json({
            message: "Invalid Email or Password!!"
        });
    }

    if (password !== user.password) {
        return res.status(401).json({
            message: "Either email or password is incorrect!"
        });
    }

    res.status(200).json({
        message: "User Logged Successfully",
        userId: user._id
    });
};


const signUp = async (req, res) => {

    const { email, name, password } = req.body;

    if (!email || !name || !password) {
        return res.status(400).json({
            message: "Fill all the information!!!"
        });
    }

    const user = await Userc.create({
        name,
        email,
        password
    });

    res.status(201).json({
        message: "User created Successfully!!"
    });
};


const getData = async (req, res) => {

    const menu = await Menu.find();

    if (menu.length === 0) {
        return res.status(404).json({
            message: "No Menu Found"
        });
    }

    res.status(200).json({
        success: true,
        message: "All Menu list received!",
        menu
    });
};


const createOrder = async (req, res) => {

    const { customer, food, quantity } = req.body;

    const order = await Order.create({
        customer,
        food,
        quantity
    });

    res.status(201).json({
        message: "Order created successfully",
        order
    });
};

module.exports = {login,signUp,getData, createOrder};