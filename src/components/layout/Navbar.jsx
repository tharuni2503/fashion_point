import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";


import {
  FiMenu,
  FiX,
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiUser,
} from "react-icons/fi";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" },
  { name: "Collections", path: "/collections" },
  { name: "New Arrivals", path: "/new-arrivals" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { wishlist } = useWishlist();
  const { cart } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md shadow-sm">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold tracking-wide"
        >
          <span className="text-[#E63946]">Fashion</span>
          <span className="text-slate-800">Point</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `group relative text-sm font-semibold transition ${
                  isActive
                    ? "text-[#E63946]"
                    : "text-slate-700 hover:text-[#E63946]"
                }`
              }
            >
              {link.name}

              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[#E63946] transition-all duration-300 group-hover:w-full" />
            </NavLink>
          ))}
        </nav>

        {/* Desktop Icons */}
        <div className="hidden items-center gap-5 lg:flex">

          <Link
            to="/shop"
            className="transition hover:text-[#E63946]"
          >
            <FiSearch size={21} />
          </Link>

          <Link
            to="/wishlist"
            className="relative transition hover:text-[#E63946]"
          >
            <FiHeart size={21} />

  {wishlist.length > 0 && (
    <span className="absolute -top-2 -right-2 flex min-w-[18px] h-[18px] items-center justify-center rounded-full bg-[#E63946] px-1 text-[10px] font-semibold text-white">
      {wishlist.length}
    </span>
  )}
</Link>

          <Link
  to="/cart"
  className="relative transition hover:text-[#E63946]"
>
  <FiShoppingBag size={22} />

  {cart.length > 0 && (
    <span className="absolute -top-2 -right-2 flex min-w-[18px] h-[18px] items-center justify-center rounded-full bg-[#E63946] px-1 text-[10px] font-semibold text-white">
      {cart.reduce((total, item) => total + item.quantity, 0)}
    </span>
  )}
</Link>

          <Link
            to="/login"
            className="transition hover:text-[#E63946]"
          >
            <FiUser size={22} />
          </Link>

          <Link
            to="/shop"
            className="rounded-full bg-[#E63946] px-6 py-3 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-red-600 hover:shadow-xl"
          >
            Shop Now
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden"
        >
          {menuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>

      </div>
            {/* Mobile Menu */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: 0.3 }}
            className="border-t border-gray-200 bg-white shadow-lg lg:hidden"
          >
            <nav className="flex flex-col px-6 py-6">

              {/* Mobile Navigation Links */}

              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-3 text-base font-medium transition ${
                      isActive
                        ? "bg-red-50 text-[#E63946]"
                        : "text-slate-700 hover:bg-gray-100 hover:text-[#E63946]"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}

              {/* Divider */}

              <div className="my-5 border-t border-gray-200" />

              {/* Mobile Icons */}

              <div className="flex items-center justify-center gap-8">

                <Link
                  to="/shop"
                  className="transition hover:text-[#E63946]"
                >
                  <FiSearch size={23} />
                </Link>

                <Link
                  to="/wishlist"
                  className="relative transition hover:text-[#E63946]"
                >
                  <FiHeart size={23} />

                  {wishlist.length > 0 && (
                    <span className="absolute -top-2 -right-2 flex min-w-[18px] h-[18px] items-center justify-center rounded-full bg-[#E63946] px-1 text-[10px] font-semibold text-white">
                      {wishlist.length}
                    </span>
                  )}
                </Link>

                <Link
                  to="/cart"
                  className="relative transition hover:text-[#E63946]"
                >
                  <FiShoppingBag size={23} />

                  {cart.length > 0 && (
                    <span className="absolute -top-2 -right-2 flex min-w-[18px] h-[18px] items-center justify-center rounded-full bg-[#E63946] px-1 text-[10px] font-semibold text-white">
                      {cart.reduce((total, item) => total + item.quantity, 0)}
                    </span>
                  )}
                </Link>

                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="transition hover:text-[#E63946]"
                >
                  <FiUser size={23} />
                </Link>

              </div>

              {/* Shop Now Button */}

              <Link
                to="/shop"
                onClick={() => setMenuOpen(false)}
                className="mt-8 rounded-xl bg-gradient-to-r from-[#E63946] to-red-500 py-3 text-center font-semibold text-white shadow-lg transition duration-300 hover:scale-[1.02] hover:shadow-xl"
              >
                Shop Now
              </Link>

            </nav>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}