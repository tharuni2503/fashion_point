import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiChevronRight, FiHome } from "react-icons/fi";

export default function Breadcrumb() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#FFF8F8] via-white to-[#FFF8F0]">
      <div className="relative mx-auto max-w-7xl px-6 py-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-lg"
        >
          <Link to="/" className="flex items-center gap-2">
            <FiHome />
            Home
          </Link>

          <FiChevronRight />

          <span className="font-semibold text-[#E63946]">
            Shop
          </span>
        </motion.div>
      </div>
    </section>
  );
}
