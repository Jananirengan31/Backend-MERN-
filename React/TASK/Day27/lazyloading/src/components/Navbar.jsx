import { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import { CartContext } from "../context/CartContext";

const Navbar = () => {

    const { theme, toggleTheme } = useContext(ThemeContext);
    const { cart } = useContext(CartContext);

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    return (
        <nav className="flex justify-between items-center p-5 bg-blue-100">

            <h2 className="text-xl font-bold">React Tasks</h2>

            <div className="flex gap-5 items-center">

                <Link to="/">Home</Link>
                <Link to="/products">Products</Link>
                <Link to="/profile">Profile</Link>
                <Link to="/expenses">Expenses</Link>
                <Link to="/cart">Cart ({cartCount})</Link>

                <button
                    onClick={toggleTheme}
                    className="bg-blue-600 text-white px-3 py-2 rounded"
                >
                    {theme === "light" ? "Dark" : "Light"}
                </button>

            </div>

        </nav>
    );
};

export default Navbar;
