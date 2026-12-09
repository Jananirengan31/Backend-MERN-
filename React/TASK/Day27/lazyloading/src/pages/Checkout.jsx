const Checkout = ({ total }) => {

    return (
        <div className="border rounded-lg p-6 mt-6">

            <h2 className="text-2xl font-bold mb-4">
                Checkout
            </h2>

            <p className="mb-3">
                Your Order Total: ${total.toFixed(2)}
            </p>

            <p className="text-green-600 font-semibold">
                Ready to place your order!
            </p>

        </div>
    );
};

export default Checkout;