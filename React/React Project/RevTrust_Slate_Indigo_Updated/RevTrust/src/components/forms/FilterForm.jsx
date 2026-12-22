
import { useState } from "react";
import { Filter, RotateCcw } from "lucide-react";

const FilterForm = ({ onFilter }) => {
  const [filters, setFilters] = useState({
    marketplace: "All",
    rating: "All",
    riskLevel: "All",
    sentiment: "All",
  });

  const handleChange = (e) => {
    const updatedFilters = {
      ...filters,
      [e.target.name]: e.target.value,
    };

    setFilters(updatedFilters);
    onFilter?.(updatedFilters);
  };

  const handleReset = () => {
    const defaultFilters = {
      marketplace: "All",
      rating: "All",
      riskLevel: "All",
      sentiment: "All",
    };

    setFilters(defaultFilters);
    onFilter?.(defaultFilters);
  };

  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-bold text-[#252D48] flex items-center gap-2">
          <Filter size={19} />
          Filter Reviews
        </h2>

        <button
          onClick={handleReset}
          className="text-sm text-[#46558B] flex items-center gap-1"
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-2">Marketplace</label>
          <select
            name="marketplace"
            value={filters.marketplace}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          >
            <option>All</option>
            <option>Amazon</option>
            <option>Flipkart</option>
          </select>
        </div>

        <div>
          <label className="block text-sm mb-2">Rating</label>
          <select
            name="rating"
            value={filters.rating}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          >
            <option>All</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
        </div>

        <div>
          <label className="block text-sm mb-2">Risk Level</label>
          <select
            name="riskLevel"
            value={filters.riskLevel}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          >
            <option>All</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        <div>
          <label className="block text-sm mb-2">Sentiment</label>
          <select
            name="sentiment"
            value={filters.sentiment}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          >
            <option>All</option>
            <option>Positive</option>
            <option>Neutral</option>
            <option>Negative</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterForm;
