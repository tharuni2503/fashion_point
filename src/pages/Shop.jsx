import SearchBar from "../components/shop/SearchBar";
import SortDropdown from "../components/shop/SortDropdown";
import FilterSidebar from "../components/shop/FilterSidebar";
import ProductGrid from "../components/shop/ProductGrid";
import Newsletter from "../components/sections/Newsletter";
import { useState } from "react";
import products from "../data/products";

export default function Shop() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("default");

let filteredProducts = products.filter((product) => {
  const matchesSearch =
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesCategory =
    selectedCategory === "All" ||
    product.category === selectedCategory;

  return matchesSearch && matchesCategory;
});

switch (sortOption) {
  case "low-high":
    filteredProducts.sort((a, b) => a.price - b.price);
    break;

  case "high-low":
    filteredProducts.sort((a, b) => b.price - a.price);
    break;

  case "rating":
    filteredProducts.sort((a, b) => b.rating - a.rating);
    break;

  case "name":
    filteredProducts.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
    break;

  default:
    break;
}

  return (
    <>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          {/* Heading */}

          <div className="mb-12 text-center">

            <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-[#E63946]">
              Fashion Collection
            </span>

            <h1 className="mt-6 text-5xl font-extrabold">
              Explore Our Collection
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
              Discover trendy outfits, premium fabrics, and timeless fashion
              for every occasion.
            </p>

          </div>

          {/* Search & Sort */}

          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <SearchBar
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
/>
            <SortDropdown
  sortOption={sortOption}
  setSortOption={setSortOption}
/>
          </div>

          {/* Sidebar + Products */}

          <div className="grid gap-10 lg:grid-cols-4">

            <FilterSidebar
  selectedCategory={selectedCategory}
  setSelectedCategory={setSelectedCategory}
/>

            <div className="lg:col-span-3">
<ProductGrid products={filteredProducts} />
            </div>

          </div>

        </div>
      </section>

      <Newsletter />
    </>
  );
}