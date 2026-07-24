import { FiSearch } from "react-icons/fi";

export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="relative w-full lg:max-w-md">

      <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-gray-400" />

      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search products..."
        className="w-full rounded-full border border-gray-200 bg-white py-4 pl-14 pr-5 shadow-md outline-none transition focus:border-[#E63946] focus:ring-2 focus:ring-red-200"
      />

    </div>
  );
}