import { BrowserRouter, Routes, Route } from "react-router-dom";

import CustomerLogin from "./customer/CustomerLogin";
import CustomerSignup from "./customer//CustomerSignup";
import CustomerHome from "./customer/Home";

import RestaurantHome from "./restaurant/RestaurantHome";
import RestaurantLogin from "./restaurant/RestaurantLogin";
import RestaurantSignup from "./restaurant/restaurantSignup";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/customer/login" element={<CustomerLogin />} />

        <Route path="/customer/signup" element={<CustomerSignup />} />

        <Route path="/customer/home" element={<CustomerHome />} />

        <Route path="/restaurant/signup" element={<RestaurantSignup />} />

        <Route path="/restaurant/login" element={<RestaurantLogin />} />

        <Route path="/restaurant" element={<RestaurantHome />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
