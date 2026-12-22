import { useState } from 'react';
import { Package, Store, Search, Loader2 } from 'lucide-react';

const ProductForm = ({ onSubmit, isLoading = false }) => {
  const [form, setForm] = useState({
    marketplace: 'Amazon',
    query: '',
    category: '',
  });
  const [validationError, setValidationError] = useState('');

  const handleChange = (e) => {
    setValidationError('');
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.marketplace) {
      setValidationError('Please select Amazon or Flipkart.');
      return;
    }
    if (!form.query.trim()) {
      setValidationError('Please enter a product name or product ID.');
      return;
    }
    onSubmit?.({
      marketplace: form.marketplace,
      query: form.query.trim(),
      category: form.category,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-sm border border-[#E1E6F1] space-y-5"
    >
      <div>
        <h2 className="text-xl font-bold text-[#252D48]">
          Product Details
        </h2>
        <p className="text-sm text-[#69748F] mt-1">
          Select a marketplace and enter a product name or product ID from the preloaded CSV dataset.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#252D48] mb-2">
          Marketplace *
        </label>
        <div className="flex items-center border border-[#DCE2F1] rounded-xl px-3 focus-within:border-[#46558B]">
          <Store size={18} className="text-[#78829A] shrink-0" />
          <select
            name="marketplace"
            value={form.marketplace}
            onChange={handleChange}
            disabled={isLoading}
            className="w-full p-3 outline-none bg-white text-sm text-[#202744]"
            required
          >
            <option value="Amazon">Amazon</option>
            <option value="Flipkart">Flipkart</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#252D48] mb-2">
          Product Name or Product ID *
        </label>
        <div className="flex items-center border border-[#DCE2F1] rounded-xl px-3 focus-within:border-[#46558B]">
          <Package size={18} className="text-[#78829A] shrink-0" />
          <input
            type="text"
            name="query"
            value={form.query}
            onChange={handleChange}
            disabled={isLoading}
            placeholder="e.g. Apple iPhone 14, B0BN72FYFG, or Mi 5A"
            className="w-full p-3 outline-none text-sm text-[#202744]"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#252D48] mb-2">
          Product Category (Optional)
        </label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          disabled={isLoading}
          className="w-full border border-[#DCE2F1] rounded-xl p-3 outline-none bg-white text-sm text-[#202744] focus:border-[#46558B]"
        >
          <option value="">Select Category</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Home Appliances">Home Appliances</option>
          <option value="Beauty">Beauty</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {validationError && (
        <p className="text-sm text-rose-600">{validationError}</p>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full inline-flex items-center justify-center gap-2 bg-[#46558B] text-white py-3 px-5 rounded-xl font-semibold hover:bg-[#252D48] disabled:opacity-60 transition"
      >
        {isLoading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Reading {form.marketplace} CSV Dataset...
          </>
        ) : (
          <>
            <Search size={18} />
            Analyze Review
          </>
        )}
      </button>
    </form>
  );
};

export default ProductForm;
