const app = require('./app.js');
const connectDB = require("./src/db/db.js");

require("dotenv").config();


connectDB();

const Port = 3000

app.listen(Port, () => {
    console.log(`I am live on ${Port}`)
})
