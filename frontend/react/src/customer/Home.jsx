import { useEffect, useState } from "react";
import axios from "axios";

function CustomerHome() {
  const [menu, setMenu] = useState([]);

  const getMenu = async () => {
    try {
      const res = await axios.get("http://localhost:3000/user/menu");

      console.log(res);
      setMenu(res.data.menu);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getMenu();
  }, []);



  const orderFood = async (foodId) => {

    try {
        const customerId = localStorage.getItem("userId");

        const res = await axios.post(
            "http://localhost:3000/user/order",
            {
                customer: customerId,
                food: foodId,
                quantity: 1
            }
        );

        console.log(res);

        alert("Order placed successfully");
    }
    catch (err) {
        console.log(err);
    }
};

  return (
    <div className="dashboard">
      <header className="page-header">
        <div>
          <span className="eyebrow">Customer portal</span>
          <h1>Today's menu</h1>
          <p>Choose something delicious and order in one click.</p>
        </div>
      </header>

      <h2 className="section-title">Menu</h2>

      <div className="menu-grid">
      {menu.map((item) => (
        <div className="menu-card" key={item._id}>
          <h3>{item.name}</h3>
          <p>Price: ₹{item.price}</p>

          <button onClick={() => orderFood(item._id)}>Order</button>
        </div>
      ))}
      </div>
    </div>
  );
}

export default CustomerHome;
