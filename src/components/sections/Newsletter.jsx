import { motion } from "framer-motion";
import {
  FiMail,
  FiSend,
  FiGift,
  FiShield,
} from "react-icons/fi";

export default function Newsletter() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#E63946] via-[#ff5f6d] to-[#FFB703] py-24">

      {/* Background Blobs */}
      <div className="absolute -left-32 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto max-w-5xl rounded-[36px] border border-white/20 bg-white/10 p-10 text-center shadow-2xl backdrop-blur-xl lg:p-16"
        >

          {/* Offer Badge */}
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#E63946] shadow-md">
            <FiGift />
            Get 10% OFF on Your First Order
          </span>

          {/* Icon */}
          <div className="mx-auto mt-8 flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#E63946] shadow-lg">
            <FiMail size={36} />
          </div>

          {/* Heading */}
          <h2 className="mt-8 text-4xl font-extrabold text-white lg:text-5xl">
            Stay Ahead of Fashion Trends
          </h2>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/90">
            Join thousands of fashion lovers and receive exclusive discounts,
            latest collections, style inspiration, and early access to special
            sales directly in your inbox.
          </p>

          {/* Form */}
          <form className="mx-auto mt-12 flex max-w-3xl flex-col gap-4 md:flex-row">

            <div className="relative flex-1">

              <FiMail className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-gray-400" />

              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full rounded-full border-0 bg-white py-4 pl-14 pr-6 text-gray-700 shadow-lg outline-none"
              />

            </div>
                        <button
              type="submit"
              className="flex items-center justify-center gap-3 rounded-full bg-[#1F2937] px-10 py-4 font-semibold text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-black hover:shadow-2xl"
            >
              Subscribe Now
              <FiSend size={18} />
            </button>

          </form>

          {/* Benefits */}
          <div className="mt-10 grid gap-4 text-white md:grid-cols-3">

            <div className="flex items-center justify-center gap-2 rounded-2xl bg-white/10 px-5 py-4 backdrop-blur-md">

              <FiShield className="text-xl" />

              <span className="font-medium">
                100% Spam Free
              </span>

            </div>

            <div className="flex items-center justify-center gap-2 rounded-2xl bg-white/10 px-5 py-4 backdrop-blur-md">

              <FiGift className="text-xl" />

              <span className="font-medium">
                Exclusive Offers
              </span>

            </div>

            <div className="flex items-center justify-center gap-2 rounded-2xl bg-white/10 px-5 py-4 backdrop-blur-md">

              <FiMail className="text-xl" />

              <span className="font-medium">
                Weekly Fashion Updates
              </span>

            </div>

          </div>

          {/* Footer Text */}
          <p className="mt-8 text-sm text-white/80">
            By subscribing, you agree to receive promotional emails.
            You can unsubscribe anytime with one click.
          </p>

        </motion.div>

      </div>

      {/* Floating Decorative Circles */}

      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
        }}
        className="absolute left-16 bottom-16 h-8 w-8 rounded-full bg-white/20"
      />

      <motion.div
        animate={{
          x: [0, 20, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 5,
        }}
        className="absolute right-20 top-20 h-10 w-10 rounded-full bg-white/20"
      />

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
        }}
        className="absolute bottom-10 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-white/30"
      />

    </section>
  );
}