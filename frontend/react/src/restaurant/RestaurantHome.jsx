import { useEffect, useState } from "react";
import axios from "axios";

function RestaurantHome() {

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [menu, setMenu] = useState([]);

    const createMenu = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                "http://localhost:3000/restaurant/menu",
                {
                    name,
                    price
                }
            );

            console.log(res);

            setName("");
            setPrice("");

            getMenu();
        }
        catch (err) {
            console.log(err);
        }
    };


    const getMenu = async () => {

        try {
            const res = await axios.get(
                "http://localhost:3000/restaurant/menu"
            );

            setMenu(res.data.menu);
        }
        catch (err) {
            console.log(err);
        }
    };


    useEffect(() => {
        getMenu();
    }, []);


    return (
        <div className="dashboard restaurant-dashboard">

            <header className="page-header">
                <div>
                    <span className="eyebrow">Restaurant portal</span>
                    <h1>Menu manager</h1>
                    <p>Add dishes and keep your restaurant menu up to date.</p>
                </div>
            </header>

            <section className="manager-section">
            <h2 className="section-title">Create menu item</h2>

            <form className="menu-form" onSubmit={createMenu}>

                <input
                    type="text"
                    placeholder="Food name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />

                <button type="submit">
                    Add Food
                </button>

            </form>
            </section>


            <h2 className="section-title">My menu</h2>

            <div className="menu-grid">
            {menu.map((item) => (
                <div className="menu-card" key={item._id}>

                    <h3>{item.name}</h3>

                    <p>₹{item.price}</p>

                </div>
            ))}
            </div>

        </div>
    );
}

export default RestaurantHome;
