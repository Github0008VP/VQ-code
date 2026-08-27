const express = require('express');
const customerGeneralRouter = require('./src/routes/general.customer.routes.js')
const restaurantRouter = require('./src/routes/restaurant.routes.js')

const cors = require('cors')



const app = express();
app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173"
}))

//customer routes
app.use('api/user', customerGeneralRouter);


app.use('/restaurant', restaurantRouter);

module.exports = app
