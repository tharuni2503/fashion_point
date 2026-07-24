import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  FiArrowRight,
  FiGift,
  FiShoppingBag,
} from "react-icons/fi";

const saleEnd = new Date();
saleEnd.setDate(saleEnd.getDate() + 5);

export default function OfferBanner() {
  const calculateTime = () => {
    const difference = saleEnd - new Date();

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#E63946] via-[#ff5f6d] to-[#FFB703] py-24 text-white">

      {/* Background */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 lg:flex-row lg:justify-between lg:px-8">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-xl"
        >

          <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#E63946] shadow-md">
            <FiGift />
            Limited Time Offer
          </span>

          <h2 className="mt-7 text-5xl font-extrabold leading-tight lg:text-6xl">
            Summer Sale
            <br />

            Up To
            <span className="block text-yellow-300">
              50% OFF
            </span>
          </h2>

          <p className="mt-7 text-lg leading-8 text-white/90">
            Refresh your wardrobe with premium fashion collections.
            Grab exclusive seasonal discounts before the timer runs out.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <button className="flex items-center gap-3 rounded-full bg-white px-8 py-4 font-semibold text-[#E63946] shadow-xl transition duration-300 hover:-translate-y-1">
              Shop Now
              <FiArrowRight />
            </button>

            <button className="flex items-center gap-3 rounded-full border-2 border-white px-8 py-4 font-semibold transition hover:bg-white hover:text-[#E63946]">
              <FiShoppingBag />
              Explore Deals
            </button>

          </div>
                  </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 gap-5 sm:grid-cols-4"
        >

          {[
            { label: "Days", value: timeLeft.days },
            { label: "Hours", value: timeLeft.hours },
            { label: "Minutes", value: timeLeft.minutes },
            { label: "Seconds", value: timeLeft.seconds },
          ].map((item) => (
            <motion.div
              whileHover={{
                scale: 1.08,
              }}
              key={item.label}
              className="rounded-3xl border border-white/20 bg-white/10 p-7 text-center shadow-xl backdrop-blur-md"
            >
              <h3 className="text-5xl font-extrabold">
                {String(item.value).padStart(2, "0")}
              </h3>

              <p className="mt-3 uppercase tracking-wider text-white/80">
                {item.label}
              </p>
            </motion.div>
          ))}

        </motion.div>

      </div>

      {/* Floating Decorations */}

      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{
          repeat: Infinity,
          duration: 4,
        }}
        className="absolute left-20 bottom-12 h-7 w-7 rounded-full bg-white/20"
      />

      <motion.div
        animate={{ x: [0, 15, 0] }}
        transition={{
          repeat: Infinity,
          duration: 5,
        }}
        className="absolute right-20 top-16 h-10 w-10 rounded-full bg-white/20"
      />

    </section>
  );
}