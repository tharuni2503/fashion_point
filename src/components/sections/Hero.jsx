import { motion } from "framer-motion";
import { FiArrowRight, FiPlay } from "react-icons/fi";
import { Link } from "react-router-dom";


export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF8F0] via-white to-[#FFF5F5]">

      {/* Background Blur */}
      <div className="absolute -left-40 -top-24 h-96 w-96 rounded-full bg-[#FFB703]/20 blur-3xl" />
      <div className="absolute right-0 top-32 h-96 w-96 rounded-full bg-[#E63946]/20 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-pink-200/20 blur-3xl" />

      <div className="relative mx-auto flex min-h-[92vh] max-w-7xl items-center gap-10 px-6 py-20 lg:flex-row lg:px-8">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="w-full lg:w-1/2"
        >
          <span className="inline-flex items-center rounded-full bg-red-100 px-5 py-2 text-sm font-semibold text-[#E63946] shadow-sm">
            ✨ Summer Fashion Collection 2026
          </span>

          <h1 className="mt-7 text-5xl font-extrabold leading-tight text-slate-900 md:text-6xl lg:text-7xl">
            Discover
            <span className="block bg-gradient-to-r from-[#E63946] to-[#FFB703] bg-clip-text text-transparent">
              Your Signature Style
            </span>
          </h1>

          <p className="mt-7 text-lg leading-8 text-gray-600">
            Explore premium ethnic wear, western outfits, and trendy fashion
            collections crafted for every occasion. Enjoy exclusive offers,
            fast delivery, and premium quality at unbeatable prices.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">

            <Link
              to="/shop"
              className="flex items-center gap-3 rounded-full bg-gradient-to-r from-[#E63946] to-[#ff6b6b] px-8 py-4 font-semibold text-white shadow-lg transition hover:-translate-y-1"
            >
              Shop Collection
            </Link>

            <a
              href="https://youtu.be/your-video"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-full border-2 border-[#E63946] px-8 py-4 font-semibold text-[#E63946] transition duration-300 hover:bg-[#E63946] hover:text-white"
            >
              <FiPlay />
              Watch Lookbook
            </a>

          </div>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-3 gap-8">

            <div>
              <h2 className="text-3xl font-extrabold text-[#E63946]">
                25K+
              </h2>

              <p className="mt-2 text-gray-600">
                Happy Customers
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-extrabold text-[#E63946]">
                500+
              </h2>

              <p className="mt-2 text-gray-600">
                Premium Products
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-extrabold text-[#E63946]">
                99%
              </h2>

              <p className="mt-2 text-gray-600">
                Positive Reviews
              </p>
            </div>

          </div>

        </motion.div>
                {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative flex w-full justify-center lg:w-1/2"
        >
          {/* Background Shape */}
          <div className="absolute -left-8 top-8 h-full w-full rounded-[40px] bg-gradient-to-br from-[#FFB703]/20 to-[#E63946]/20" />

          {/* Hero Image */}
          <img
            src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1200&auto=format&fit=crop&q=80"
            alt="Fashion Model"
            className="relative z-10 w-full max-w-xl rounded-[40px] object-cover shadow-2xl transition duration-700 hover:scale-105"
          />

          {/* Floating Product Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              repeat: Infinity,
              duration: 3,
            }}
            className="absolute -left-8 bottom-10 z-20 rounded-3xl border border-white/40 bg-white/90 p-5 shadow-2xl backdrop-blur-md"
          >
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              Bestseller
            </span>

            <h3 className="mt-3 text-2xl font-bold text-slate-900">
              ₹1,499
            </h3>

            <p className="mt-1 text-gray-500">
              Premium Cotton Kurti
            </p>

            <Link
              to="/shop"
              className="mt-4 inline-block rounded-full bg-[#E63946] px-5 py-2 text-sm font-semibold text-white transition duration-300 hover:bg-red-600"
            >
              Buy Now
            </Link>

            
          </motion.div>

          {/* Discount Badge */}
          <motion.div
            animate={{
              scale: [1, 1.08, 1],
              rotate: [0, 3, -3, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
            }}
            className="absolute -right-5 top-8 z-20 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#E63946] to-red-600 text-white shadow-2xl"
          >
            <p className="text-xs uppercase tracking-widest">
              Flat
            </p>

            <h2 className="text-3xl font-extrabold">
              50%
            </h2>

            <p className="text-sm">
              OFF
            </p>
          </motion.div>

          {/* Decorative Circle */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            className="absolute right-16 bottom-10 h-8 w-8 rounded-full bg-[#FFB703]"
          />

          {/* Decorative Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 15,
              ease: "linear",
            }}
            className="absolute left-6 top-16 h-14 w-14 rounded-full border-4 border-dashed border-[#E63946]/40"
          />
        </motion.div>

      </div>
    </section>
  );
}