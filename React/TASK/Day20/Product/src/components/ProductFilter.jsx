
import { useState, useEffect, useRef } from "react";

const ProductFilter = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  const searchRef = useRef();

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const categories = [...new Set(products.map(item => item.category))];

  let filteredProducts = products.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  if (category !== "all") {
    filteredProducts = filteredProducts.filter(
      item => item.category === category
    );
  }

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  const handleReset = () => {
    setSearch("");
    setCategory("all");
    setSort("");
    searchRef.current.focus();
  };

  if (loading) {
    return <h2>Loading products...</h2>;
  }

  return (
    <div>
      <h2>Product Search and Filter</h2>

      <input
        ref={searchRef}
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search products"
      />

      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="all">All Categories</option>

        {categories.map((cat, index) => (
          <option key={index} value={cat}>{cat}</option>
        ))}
      </select>

      <select value={sort} onChange={e => setSort(e.target.value)}>
        <option value="">Default Sorting</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>

      <button onClick={handleReset}>Reset</button>

      <div>
        {filteredProducts.map(item => (
          <div key={item.id}>
            <img src={item.thumbnail} width="100" alt={item.title} />
            <h3>{item.title}</h3>
            <p>Category: {item.category}</p>
            <p>Price: ${item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductFilter;
