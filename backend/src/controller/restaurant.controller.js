const Menu = require("../models/Restaurantmodels/food.restaurant.model.js");


const Restaurant = require("../models/Restaurantmodels/restraurant.model.js");

const signup = async (req, res) => {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "Fill all the information"
        });
    }

    const restaurant = await Restaurant.create({
        name,
        email,
        password
    });

    res.status(201).json({
        message: "Restaurant created successfully"
    });
};


const login = async (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Fill all the information"
        });
    }

    const restaurant = await Restaurant.findOne({ email });

    if (!restaurant) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    if (password !== restaurant.password) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    res.status(200).json({
        message: "Restaurant logged in successfully"
    });
};



const createMenu = async (req, res) => {
  const { name, price } = req.body;

  if (!name || !price) {
    return res.status(400).json({
      message: "Fill all the information",
    });
  }

  const menu = await Menu.create({
    name,
    price,
  });

  res.status(201).json({
    message: "Menu created successfully",
    menu,
  });
};

const getMenu = async (req, res) => {
  const menu = await Menu.find();

  res.status(200).json({
    success: true,
    menu,
  });
};

module.exports = {
  createMenu,
  getMenu,
  signup,
    login
};
