
import { useState } from "react";
import { Package, Link, Store } from "lucide-react";

const ProductForm = ({ onSubmit }) => {
  const [product, setProduct] = useState({
    name: "",
    marketplace: "",
    productUrl: "",
    category: "",
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!product.name || !product.marketplace || !product.productUrl) {
      alert("Please fill all required fields");
      return;
    }

    onSubmit?.(product);

    setProduct({
      name: "",
      marketplace: "",
      productUrl: "",
      category: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-sm space-y-5"
    >
      <div>
        <h2 className="text-xl font-bold text-[#32145F]">
          Add New Product
        </h2>
        <p className="text-sm text-[#6F6485] mt-1">
          Add product details for review monitoring.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Product Name *
        </label>
        <div className="flex items-center border rounded-xl px-3">
          <Package size={18} className="text-[#958BA8]" />
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            placeholder="Enter product name"
            className="w-full p-3 outline-none"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Marketplace *
        </label>
        <div className="flex items-center border rounded-xl px-3">
          <Store size={18} className="text-[#958BA8]" />
          <select
            name="marketplace"
            value={product.marketplace}
            onChange={handleChange}
            className="w-full p-3 outline-none bg-white"
            required
          >
            <option value="">Select Marketplace</option>
            <option value="Amazon">Amazon</option>
            <option value="Flipkart">Flipkart</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Product URL *
        </label>
        <div className="flex items-center border rounded-xl px-3">
          <Link size={18} className="text-[#958BA8]" />
          <input
            type="url"
            name="productUrl"
            value={product.productUrl}
            onChange={handleChange}
            placeholder="https://..."
            className="w-full p-3 outline-none"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Product Category
        </label>
        <select
          name="category"
          value={product.category}
          onChange={handleChange}
          className="w-full border rounded-xl p-3 outline-none"
        >
          <option value="">Select Category</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Home Appliances">Home Appliances</option>
          <option value="Beauty">Beauty</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full bg-[#5B2C9F] text-white py-3 rounded-xl hover:bg-[#32145F] transition"
      >
        Add Product
      </button>
    </form>
  );
};

export default ProductForm;
