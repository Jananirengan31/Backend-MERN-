import { useState, useEffect, useMemo, useContext } from "react";
import { CartContext } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

const Products = () => {

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [loading, setLoading] = useState(true);

    const { addToCart } = useContext(CartContext);

    useEffect(() => {

        fetch("https://dummyjson.com/products?limit=100")
            .then(res => res.json())
            .then(data => {
                setProducts(data.products);
                setLoading(false);
            })
            .catch(error => {
                console.log(error);
                setLoading(false);
            });

    }, []);

    const categories = [
        ...new Set(products.map(item => item.category))
    ];

    const filteredProducts = useMemo(() => {

        return products.filter(item => {

            const matchSearch = item.title
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchCategory =
                category === "all" || item.category === category;

            return matchSearch && matchCategory;

        });

    }, [products, search, category]);

    if (loading) {
        return <h2 className="text-center mt-10">Loading products...</h2>;
    }

    return (

        <div className="p-6">

            <h1 className="text-2xl font-bold mb-5">
                Product Search and Filter
            </h1>

            <div className="flex gap-4 mb-6">

                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="border p-2 rounded w-64"
                />

                <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="border p-2 rounded"
                >
                    <option value="all">All Categories</option>

                    {categories.map(item => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}

                </select>

            </div>

            {filteredProducts.length === 0 ? (

                <p>No products found</p>

            ) : (

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">

                    {filteredProducts.map(item => (

                        <ProductCard
                            key={item.id}
                            product={item}
                            addToCart={addToCart}
                        />

                    ))}

                </div>

            )}

        </div>
    );
};

export default Products;