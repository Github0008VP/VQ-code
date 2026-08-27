const mongoose = require("mongoose");

const orderSchema = mongoose.Schema({
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    food: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Menu",
        required: true
    },

    quantity: {
        type: Number,
        default: 1
    },

    status: {
        type: String,
        default: "Pending"
    }
});

const Order = mongoose.model("Order", orderSchema);

module.exports = Order;