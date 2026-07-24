import ProductCard from "./ProductCard";


export default function ProductGrid({ products }) {
  return (
    <section>

      {/* Top Bar */}

      <div className="mb-8 flex flex-col gap-4 border-b border-gray-200 pb-6 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Fashion Products
          </h2>

          <p className="mt-1 text-gray-500">
            Showing <span className="font-semibold">1–12</span> of{" "}
            <span className="font-semibold">{products.length}</span> Products
          </p>
        </div>

        <div className="rounded-full bg-red-50 px-5 py-2 text-sm font-semibold text-[#E63946]">
          {products.length} Products Available
        </div>

      </div>

      {/* Product Grid */}

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

      {/* Pagination */}

      <div className="mt-16 flex flex-wrap items-center justify-center gap-3">

        <button className="rounded-full border border-gray-300 px-5 py-2 transition hover:border-[#E63946] hover:text-[#E63946]">
          Previous
        </button>

        <button className="rounded-full bg-[#E63946] px-5 py-2 text-white">
          1
        </button>

        <button className="rounded-full border border-gray-300 px-5 py-2 transition hover:border-[#E63946] hover:text-[#E63946]">
          2
        </button>

        <button className="rounded-full border border-gray-300 px-5 py-2 transition hover:border-[#E63946] hover:text-[#E63946]">
          3
        </button>

        <button className="rounded-full border border-gray-300 px-5 py-2 transition hover:border-[#E63946] hover:text-[#E63946]">
          Next
        </button>

      </div>

    </section>
  );
}