
import { Search } from "lucide-react";

const SearchBar = ({ value, onChange, placeholder = "Search anything..." }) => {
  return (
    <div className="relative w-full max-w-md">
      <Search
        size={19}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#958BA8]"
      />

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full pl-11 pr-4 py-3 bg-white border border-[#E8E0F5] rounded-xl text-sm outline-none focus:border-[#5B2C9F] focus:ring-2 focus:ring-[#EDE5FF] transition"
      />
    </div>
  );
};

export default SearchBar;
