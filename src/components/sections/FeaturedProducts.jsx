import { motion } from "framer-motion";
import {
  FiHeart,
  FiShoppingCart,
  FiEye,
  FiTruck,
} from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import products from "../../data/products";

export default function FeaturedProducts({ showHeading = true }) {
  return (
    <section className="bg-[#FFF8F0] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {showHeading && (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="mb-16 text-center"
  >
    <span className="rounded-full bg-red-100 px-5 py-2 text-sm font-semibold text-[#E63946]">
      Featured Collection
    </span>

    <h2 className="mt-6 text-4xl font-extrabold text-slate-900 lg:text-5xl">
      Trending
      <span className="block bg-gradient-to-r from-[#E63946] to-[#FFB703] bg-clip-text text-transparent">
        Fashion Products
      </span>
    </h2>

    <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
      Discover our handpicked best-selling outfits designed for every
      occasion. Premium quality, latest trends, and exclusive offers.
    </p>
  </motion.div>
)}

        {/* Product Grid */}
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">

          {products.map((product, index) => (

            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              whileHover={{ y: -10 }}
              className="group overflow-hidden rounded-3xl bg-white shadow-xl transition duration-300 hover:shadow-2xl"
            >

              {/* Image */}
              <div className="relative overflow-hidden">

                <img
                  src={product.image}
                  alt={product.name}
                  className="h-80 w-full object-cover transition duration-700 group-hover:scale-110"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

                {/* Discount Badge */}
                <span className="absolute left-4 top-4 rounded-full bg-[#E63946] px-4 py-1 text-xs font-semibold text-white shadow-md">
                  {product.badge}
                </span>

                {/* Wishlist */}
                <button className="absolute right-4 top-4 rounded-full bg-white p-3 shadow-lg transition duration-300 hover:scale-110 hover:bg-[#E63946] hover:text-white">
                  <FiHeart size={18} />
                </button>

                {/* Quick View */}
                <button className="absolute bottom-6 left-1/2 flex -translate-x-1/2 translate-y-16 items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold opacity-0 shadow-xl transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <FiEye />
                  Quick View
                </button>

              </div>

              {/* Content */}
              <div className="p-6">

                <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
                  {product.category}
                </p>

                <h3 className="mt-2 text-xl font-bold text-slate-900 transition group-hover:text-[#E63946]">
                  {product.name}
                </h3>
                                {/* Rating */}
                <div className="mt-4 flex items-center justify-between">

                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={`text-sm ${
                          i < Math.floor(product.rating)
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}

                    <span className="ml-2 text-sm font-semibold text-slate-700">
                      {product.rating}
                    </span>
                  </div>

                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    In Stock
                  </span>

                </div>

                {/* Price */}
                <div className="mt-5 flex items-center gap-3">

                  <span className="text-3xl font-bold text-[#E63946]">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>

                  <span className="text-lg text-gray-400 line-through">
                    ₹{product.oldPrice.toLocaleString("en-IN")}
                  </span>

                </div>

                {/* Delivery */}
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3">

                  <FiTruck className="text-green-600" />

                  <span className="text-sm font-medium text-green-700">
                    Free Delivery Available
                  </span>

                </div>

                {/* Add to Cart */}
                <button className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#E63946] to-[#ff6b6b] py-3 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl">

                  <FiShoppingCart size={20} />

                  Add to Cart

                </button>

              </div>

            </motion.div>

          ))}

        </div>

        {/* Bottom CTA */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 text-center"
        >

          <button className="rounded-full bg-gradient-to-r from-[#E63946] to-[#ff6b6b] px-10 py-4 font-semibold text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
            View All Products
          </button>

        </motion.div>

      </div>
    </section>
  );
}