import { useContext } from "react";
import CartContext from "../context/CartContext";

const Navbar = () => {
  const { cart } = useContext(CartContext);

  const count = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  return (
    <>
    <nav>
      <h2>Shopping Store</h2>
      <h3>Cart: {count}</h3>
    </nav>
    </>
  );
};

export default Navbar;