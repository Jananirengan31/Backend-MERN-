import { useContext, useMemo, useState, lazy, Suspense } from "react";
import { CartContext } from "../context/CartContext";

const Checkout = lazy(() => import("./Checkout"));

const Cart = () => {

    const {
        cart,
        increaseQuantity,
        decreaseQuantity,
        removeItem
    } = useContext(CartContext);

    const [showCheckout, setShowCheckout] = useState(false);

    const total = useMemo(() => {

        return cart.reduce(
            (sum, item) => sum + item.price * item.quantity, 0
        );

    }, [cart]);

    return (

        <div className="p-8">

            <h1 className="text-2xl font-bold mb-5">
                Shopping Cart
            </h1>

            {cart.length === 0 ? (

                <p>Your cart is empty</p>

            ) : (

                <>

                    {cart.map(item => (

                        <div
                            key={item.id}
                            className="border p-4 rounded mb-4 flex justify-between items-center"
                        >

                            <div>

                                <h3 className="font-bold">
                                    {item.title}
                                </h3>

                                <p>Price: ${item.price}</p>

                                <p>Quantity: {item.quantity}</p>

                                <div className="flex gap-2 mt-2">

                                    <button
                                        onClick={() => decreaseQuantity(item.id)}
                                        className="bg-gray-300 px-3 py-1 rounded"
                                    >
                                        -
                                    </button>

                                    <button
                                        onClick={() => increaseQuantity(item.id)}
                                        className="bg-gray-300 px-3 py-1 rounded"
                                    >
                                        +
                                    </button>

                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="bg-red-500 text-white px-3 py-1 rounded"
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>

                            <p className="font-bold">
                                ${(item.price * item.quantity).toFixed(2)}
                            </p>

                        </div>

                    ))}

                    <h2 className="text-xl font-bold mt-5">
                        Total: ${total.toFixed(2)}
                    </h2>

                    <button
                        onClick={() => setShowCheckout(true)}
                        className="bg-green-600 text-white px-5 py-2 rounded mt-4"
                    >
                        Checkout
                    </button>

                    {showCheckout && (

                        <Suspense fallback={<p>Loading checkout...</p>}>

                            <Checkout total={total} />

                        </Suspense>

                    )}

                </>

            )}

        </div>
    );
};

export default Cart;