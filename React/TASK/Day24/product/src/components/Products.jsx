
import { useState, useEffect, useMemo } from "react";

const Products = () => {

    const [saveData, setSaveData] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [sort, setSort] = useState("default");
    const [dark, setDark] = useState(false);

    const getData = async () => {
        try {
            const response = await fetch("https://dummyjson.com/products");
            const change = await response.json();
            const key = Object.keys(change).find((e) => Array.isArray(change[e]));
            setSaveData(change[key]);
        }
        catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getData();
    }, []);

    const handleChange = useMemo(() => {

        console.log("useMemo running");

        let result = saveData.filter((e) =>
            e.title.toLowerCase().includes(search.toLowerCase())
        );

        if (category !== "all") {
            result = result.filter((e) => e.category === category);
        }

        if (sort === "low") {
            result = [...result].sort((a, b) => a.price - b.price);
        }

        if (sort === "high") {
            result = [...result].sort((a, b) => b.price - a.price);
        }

        return result;

    }, [saveData, search, category, sort]);

    const totalPrice = useMemo(() => {

        console.log("Total price running");

        return handleChange.reduce((total, e) => total + e.price, 0);

    }, [handleChange]);

    return (
        <div className={dark ? "app dark" : "app light"}>

            <h2>Product Management</h2>

            <button onClick={() => setDark(!dark)}>
                {dark ? "Light Mode" : "Dark Mode"}
            </button>

            <div className="filters">

                <input type="text" placeholder="Search product" value={search} onChange={(e) => setSearch(e.target.value)} />

                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="all">All Categories</option>
                    {[...new Set(saveData.map((e) => e.category))].map((e) => (
                        <option key={e} value={e}>{e}</option>
                    ))}
                </select>

                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                    <option value="default">Default</option>
                    <option value="low">Low to High</option>
                    <option value="high">High to Low</option>
                </select>

            </div>

            {handleChange.map((e) => (
                <div className="product" key={e.id}>
                    <h4>{e.title}</h4>
                    <p>{e.category} | ₹{e.price}</p>
                </div>
            ))}

            <h3>Total Products: {handleChange.length}</h3>
            <h3>Total Price: ₹{totalPrice}</h3>


        </div>
    );
};

export default Products;
