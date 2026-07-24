import { FiFilter, FiX } from "react-icons/fi";

const categories = [
  "All",
  "Women",
  "Men",
  "Accessories",
  "Footwear",
  "Kids",
];

export default function FilterSidebar({
  selectedCategory,
  setSelectedCategory,
}) {
  return (
    <aside className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

      {/* Heading */}

      <div className="mb-6 flex items-center gap-2">
        <FiFilter className="text-xl text-[#E63946]" />

        <h2 className="text-xl font-bold text-slate-800">
          Filters
        </h2>
      </div>

      {/* Categories */}

      <div>

        <h3 className="mb-4 font-semibold text-slate-700">
          Categories
        </h3>

        <div className="space-y-3">

          {categories.map((category) => (

            <label
              key={category}
              className="flex cursor-pointer items-center gap-3"
            >

              <input
                type="radio"
                name="category"
                checked={selectedCategory === category}
                onChange={() => setSelectedCategory(category)}
                className="accent-[#E63946]"
              />

              <span>{category}</span>

            </label>

          ))}

        </div>

      </div>

      {/* Clear */}

      <button
        onClick={() => setSelectedCategory("All")}
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-[#E63946] py-3 font-medium text-[#E63946] transition hover:bg-[#E63946] hover:text-white"
      >

        <FiX />

        Clear Filters

      </button>

    </aside>
  );
}