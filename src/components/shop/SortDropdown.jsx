import { FiChevronDown } from "react-icons/fi";

export default function SortDropdown({ sortOption, setSortOption }) {
  return (
    <div className="relative w-full sm:w-64">
      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
        className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-3 pr-10 shadow-sm outline-none transition focus:border-[#E63946]"
      >
        <option value="default">Sort By</option>
        <option value="low-high">Price: Low to High</option>
        <option value="high-low">Price: High to Low</option>
        <option value="rating">Highest Rated</option>
        <option value="name">Name (A-Z)</option>
      </select>

      <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" />
    </div>
  );
}