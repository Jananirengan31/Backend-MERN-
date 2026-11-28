
import { useContext } from "react";
import CartContext from "../context/CartContext";

const Cart = () => {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    totalPrice
  } = useContext(CartContext);

  return (
    <>
    <div>
      <h2>Shopping Cart</h2>

      {cart.map(item => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>Price: ₹{item.price}</p>
          <p>Quantity: {item.quantity}</p>

          <button onClick={() => increaseQuantity(item.id)}>
            +
          </button>

          <button onClick={() => decreaseQuantity(item.id)}>
            -
          </button>

          <button onClick={() => removeFromCart(item.id)}>
            Remove
          </button>

          <p>Subtotal: ₹{item.price * item.quantity}</p>
        </div>
      ))}

      <h3>Total Price: ₹{totalPrice}</h3>

      <button onClick={clearCart}>Clear Cart</button>
    </div>
    </>
  );
};

export default Cart;
