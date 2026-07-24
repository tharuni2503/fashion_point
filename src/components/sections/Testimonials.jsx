import { motion } from "framer-motion";
import {
  FaStar,
  FaQuoteLeft,
} from "react-icons/fa";
import testimonials from "../../data/testimonials";

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#FFF8F8] to-[#FFFDF8] py-24">

      {/* Background Blur */}
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-red-100 blur-3xl opacity-40" />
      <div className="absolute right-0 bottom-10 h-72 w-72 rounded-full bg-yellow-100 blur-3xl opacity-40" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="mb-16 text-center"
        >

          <span className="inline-flex items-center rounded-full bg-red-100 px-5 py-2 text-sm font-semibold text-[#E63946]">
            ❤️ Trusted by 25,000+ Customers
          </span>

          <h2 className="mt-6 text-4xl font-extrabold lg:text-5xl">

            What Our

            <span className="block bg-gradient-to-r from-[#E63946] to-[#FFB703] bg-clip-text text-transparent">
              Customers Say
            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Thousands of fashion lovers trust Fashion Point for premium quality,
            stylish collections, fast delivery, and exceptional customer
            experience.
          </p>

        </motion.div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {testimonials.map((user, index) => (

            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .6,
                delay: index * .2,
              }}
              whileHover={{
                y: -12,
                scale: 1.03,
              }}
              className="group relative overflow-hidden rounded-3xl border border-white/40 bg-white/80 p-8 shadow-xl backdrop-blur-xl transition duration-300 hover:shadow-2xl"
            >

              {/* Quote */}

              <div className="absolute right-6 top-6 text-5xl text-[#E63946]/10 group-hover:text-[#E63946]/20">

                <FaQuoteLeft />

              </div>

              {/* Rating */}

              <div className="mb-5 flex items-center gap-1">

                {[...Array(user.rating)].map((_, i) => (

                  <FaStar
                    key={i}
                    className="text-yellow-400"
                  />

                ))}

                <span className="ml-2 text-sm text-gray-500">
                  ({user.rating}.0)
                </span>

              </div>

              {/* Review */}

              <p className="leading-8 text-gray-600 italic">
                "{user.review}"
              </p>
                            {/* User */}

              <div className="mt-8 flex items-center gap-4">

                <img
                  src={user.image}
                  alt={user.name}
                  className="h-16 w-16 rounded-full border-4 border-red-100 object-cover shadow-lg"
                />

                <div>

                  <h3 className="text-lg font-bold text-slate-900">
                    {user.name}
                  </h3>

                  <p className="text-gray-500">
                    {user.role}
                  </p>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

        {/* Bottom Statistics */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="mt-20 grid gap-8 rounded-[36px] bg-gradient-to-r from-[#E63946] to-[#FFB703] p-10 text-center text-white md:grid-cols-3"
        >

          <div>

            <h3 className="text-4xl font-extrabold">
              25K+
            </h3>

            <p className="mt-2">
              Happy Customers
            </p>

          </div>

          <div>

            <h3 className="text-4xl font-extrabold">
              4.9★
            </h3>

            <p className="mt-2">
              Average Rating
            </p>

          </div>

          <div>

            <h3 className="text-4xl font-extrabold">
              98%
            </h3>

            <p className="mt-2">
              Repeat Purchases
            </p>

          </div>

        </motion.div>

      </div>

    </section>
  );
}