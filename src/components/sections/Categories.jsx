import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiShoppingBag,
  FiStar,
  FiGift,
  FiArrowRight,
} from "react-icons/fi";

const categories = [
  {
    id: 1,
    title: "Women's Fashion",
    subtitle: "Elegant & Trendy Styles",
    products: "250+ Products",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&auto=format&fit=crop&q=80",
    icon: <FiShoppingBag size={26} />,
    color: "from-pink-500 to-rose-500",
  },
  {
    id: 2,
    title: "Men's Collection",
    subtitle: "Premium Casual & Formal",
    products: "180+ Products",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&auto=format&fit=crop&q=80",
    icon: <FiStar size={26} />,
    color: "from-blue-500 to-indigo-500",
  },
  {
    id: 3,
    title: "Accessories",
    subtitle: "Complete Your Look",
    products: "120+ Products",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=900&auto=format&fit=crop&q=80",
    icon: <FiGift size={26} />,
    color: "from-amber-500 to-orange-500",
  },
];

export default function Categories() {
  return (
    <section
  id="collections"
  className="bg-white py-16"
>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="rounded-full bg-red-100 px-5 py-2 text-sm font-semibold text-[#E63946]">
            Explore Categories
          </span>

          <h2 className="mt-6 text-4xl font-extrabold text-slate-900 lg:text-5xl">
            Shop by
            <span className="block bg-gradient-to-r from-[#E63946] to-[#FFB703] bg-clip-text text-transparent">
              Popular Categories
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Discover our carefully curated collections featuring the latest
            trends in fashion, accessories, and lifestyle essentials.
          </p>
        </motion.div>

        {/* Cards */}

       <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category, index) => (
            <motion.div
  key={category.id}
  whileHover={{ y: -10 }}
>
  <Link
    to="/shop"
    className="group block overflow-hidden rounded-3xl bg-white shadow-xl transition duration-300 hover:shadow-2xl"
  >
              {/* Image */}

              <div className="relative overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="h-80 w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Icon */}

                <div
                  className={`absolute left-6 top-6 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r ${category.color} text-white shadow-lg`}
                >
                  {category.icon}
                </div>
                                {/* Product Count */}
                <div className="absolute bottom-6 left-6 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-slate-800 backdrop-blur-md">
                  {category.products}
                </div>
              </div>

              {/* Content */}
              <div className="p-7">
                <h3 className="text-2xl font-bold text-slate-900 transition group-hover:text-[#E63946]">
                  {category.title}
                </h3>

                <p className="mt-3 text-gray-600">
                  {category.subtitle}
                </p>

                <div className="mt-6 flex items-center gap-2 font-semibold text-[#E63946] transition group-hover:gap-4">
  Explore Collection
  <FiArrowRight />
</div>
              </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link
  to="/collections"
  className="inline-flex rounded-full bg-gradient-to-r from-[#E63946] to-[#ff6b6b] px-10 py-4 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
>
  View All Categories
</Link>
        </motion.div>

      </div>
    </section>
  );
}