import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="mt-20 bg-slate-900 text-gray-300">

      {/* Newsletter */}

      <div className="border-b border-slate-700">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 py-14 lg:flex-row">

          <div>

            <h2 className="text-4xl font-bold text-white">
              Stay in Style
            </h2>

            <p className="mt-3 max-w-xl text-gray-400">
              Subscribe to receive updates on new arrivals,
              exclusive offers, and fashion trends.
            </p>

          </div>

          <div className="flex w-full max-w-xl flex-col gap-4 sm:flex-row">

            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-full border border-slate-700 bg-slate-800 px-6 py-4 text-white outline-none focus:border-[#E63946]"
            />

            <button className="flex items-center justify-center gap-2 rounded-full bg-[#E63946] px-8 py-4 font-semibold text-white transition hover:bg-red-600">

              Subscribe

              <FaArrowRight />

            </button>

          </div>

        </div>

      </div>

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}

<div>

  <h2 className="text-3xl font-bold text-white">
    Fashion<span className="text-[#E63946]">Point</span>
  </h2>

  <p className="mt-5 leading-7 text-gray-400">
    Discover premium fashion for every occasion. We bring together
    quality, comfort, and modern style to help you look your best every day.
  </p>

  <div className="mt-8 flex gap-4">

    <a
      href="#"
      className="rounded-full bg-slate-800 p-3 transition hover:bg-[#E63946]"
    >
      <FaFacebookF />
    </a>

    <a
      href="#"
      className="rounded-full bg-slate-800 p-3 transition hover:bg-[#E63946]"
    >
      <FaInstagram />
    </a>

    <a
      href="#"
      className="rounded-full bg-slate-800 p-3 transition hover:bg-[#E63946]"
    >
      <FaTwitter />
    </a>

    <a
      href="#"
      className="rounded-full bg-slate-800 p-3 transition hover:bg-[#E63946]"
    >
      <FaLinkedinIn />
    </a>

  </div>

</div>

{/* Quick Links */}

<div>

  <h3 className="text-xl font-semibold text-white">
    Quick Links
  </h3>

  <ul className="mt-6 space-y-4">

    <li>
      <Link to="/" className="transition hover:text-[#E63946]">
        Home
      </Link>
    </li>

    <li>
      <Link to="/shop" className="transition hover:text-[#E63946]">
        Shop
      </Link>
    </li>

    <li>
      <Link to="/collections" className="transition hover:text-[#E63946]">
        Collections
      </Link>
    </li>

    <li>
      <Link to="/new-arrivals" className="transition hover:text-[#E63946]">
        New Arrivals
      </Link>
    </li>

    <li>
      <Link to="/about" className="transition hover:text-[#E63946]">
        About
      </Link>
    </li>

    <li>
      <Link to="/contact" className="transition hover:text-[#E63946]">
        Contact
      </Link>
    </li>

  </ul>

</div>

{/* Customer Service */}

<div>

  <h3 className="text-xl font-semibold text-white">
    Customer Service
  </h3>

  <ul className="mt-6 space-y-4">

    <li>
      <Link to="/login" className="transition hover:text-[#E63946]">
        Login
      </Link>
    </li>

    <li>
      <Link to="/wishlist" className="transition hover:text-[#E63946]">
        Wishlist
      </Link>
    </li>

    <li>
      <Link to="/cart" className="transition hover:text-[#E63946]">
        Shopping Cart
      </Link>
    </li>

    <li>
      <Link to="/checkout" className="transition hover:text-[#E63946]">
        Checkout
      </Link>
    </li>

    <li>
      <a href="#" className="transition hover:text-[#E63946]">
        Privacy Policy
      </a>
    </li>

    <li>
      <a href="#" className="transition hover:text-[#E63946]">
        Terms & Conditions
      </a>
    </li>

  </ul>

</div>

{/* Contact */}

<div>

  <h3 className="text-xl font-semibold text-white">
    Contact
  </h3>

  <div className="mt-6 space-y-5">

    <div className="flex items-start gap-3">

      <FaMapMarkerAlt className="mt-1 text-[#E63946]" />

      <p>
        Hyderabad, Telangana, India
      </p>

    </div>

    <div className="flex items-center gap-3">

      <FaPhoneAlt className="text-[#E63946]" />

      <p>+91 98765 43210</p>

    </div>

    <div className="flex items-center gap-3">

      <FaEnvelope className="text-[#E63946]" />

      <p>support@fashionpoint.com</p>

    </div>

  </div>

</div>

</div>

{/* Bottom Footer */}

<div className="mt-14 border-t border-slate-700 pt-8">

  <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row">

    <p className="text-gray-400">
      © {new Date().getFullYear()} Fashion Point. All Rights Reserved.
    </p>

    <p className="text-gray-500">
      Designed with ❤️ using React & Tailwind CSS
    </p>

  </div>

</div>

</div>

</footer>
);
}
      