const ProductCard = ({ product, addToCart }) => {

    return (
        <div className="border p-4 rounded-lg">

            <img
                src={product.thumbnail}
                alt={product.title}
                className="h-36 w-full object-contain"
            />

            <h3 className="font-bold mt-2">
                {product.title}
            </h3>

            <p>Category: {product.category}</p>

            <p>Price: ${product.price}</p>

            <button
                onClick={() => addToCart(product)}
                className="bg-blue-600 text-white px-4 py-2 mt-3 rounded"
            >
                Add to Cart
            </button>

        </div>
    );
};

export default ProductCard;