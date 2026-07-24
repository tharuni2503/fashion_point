import { motion } from "framer-motion";
import features from "../../data/features";

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#FFF8F8] to-[#FFFDF8] py-24">

      {/* Background Decorations */}
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-red-100/50 blur-3xl" />
      <div className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-yellow-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span className="inline-flex rounded-full bg-red-100 px-5 py-2 text-sm font-semibold text-[#E63946]">
            Why Choose Fashion Point
          </span>

          <h2 className="mt-6 text-4xl font-extrabold lg:text-5xl">
            Shopping
            <span className="block bg-gradient-to-r from-[#E63946] to-[#FFB703] bg-clip-text text-transparent">
              Made Simple
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Discover premium fashion with fast delivery, secure payments,
            hassle-free returns, and dedicated customer support—all in one
            place.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (

              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -12,
                  scale: 1.03,
                }}
                className="group rounded-3xl border border-white/40 bg-white/80 p-8 shadow-xl backdrop-blur-xl transition duration-300 hover:shadow-2xl"
              >

                {/* Icon */}

                <div className="mb-6 flex h-18 w-18 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E63946]/10 to-[#FFB703]/20 transition duration-300 group-hover:scale-110">

                  <Icon
                    size={34}
                    className="text-[#E63946]"
                  />

                </div>

                <h3 className="mb-4 text-2xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="leading-8 text-gray-600">
                  {feature.description}
                </p>

              </motion.div>

            );

          })}
                  </div>

        {/* Bottom Stats */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 grid gap-8 rounded-[36px] bg-gradient-to-r from-[#E63946] to-[#FFB703] p-10 text-center text-white md:grid-cols-4"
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
              500+
            </h3>

            <p className="mt-2">
              Premium Products
            </p>

          </div>

          <div>

            <h3 className="text-4xl font-extrabold">
              24/7
            </h3>

            <p className="mt-2">
              Customer Support
            </p>

          </div>

          <div>

            <h3 className="text-4xl font-extrabold">
              99%
            </h3>

            <p className="mt-2">
              Satisfaction Rate
            </p>

          </div>

        </motion.div>

      </div>

    </section>
  );
}