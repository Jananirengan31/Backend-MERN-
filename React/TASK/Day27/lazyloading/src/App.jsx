import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Profile from "./pages/Profile";
import Expenses from "./pages/Expenses";
import Cart from "./pages/Cart";

import ThemeProvider from "./context/ThemeContext";
import CartProvider from "./context/CartContext";

const App = () => {
    return (
        <BrowserRouter>
            <ThemeProvider>
                <CartProvider>
                    <Navbar />

                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/products" element={<Products />} />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/expenses" element={<Expenses />} />
                        <Route path="/cart" element={<Cart />} />
                    </Routes>

                </CartProvider>
            </ThemeProvider>
        </BrowserRouter>
    );
};

export default App;
