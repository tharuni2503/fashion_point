import { Link } from "react-router-dom";
import { FaHeart, FaStar } from "react-icons/fa";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

import p1 from "../assets/products/p1.jpg";
import p2 from "../assets/products/p2.jpg";
import p3 from "../assets/products/p3.jpg";
import p4 from "../assets/products/p4.jpg";
import p5 from "../assets/products/p5.jpg";
import p6 from "../assets/products/p6.jpg";

const products = [
  {
    id: 1,
    name: "Elegant Summer Dress",
    image: p1,
    price: 2499,
    rating: 4.8,
    badge: "NEW",
  },
  {
    id: 2,
    name: "Classic Men's Jacket",
    image: p2,
    price: 3499,
    rating: 4.7,
    badge: "TRENDING",
  },
  {
    id: 3,
    name: "Casual Cotton T-Shirt",
    image: p3,
    price: 999,
    rating: 4.6,
    badge: "HOT",
  },
  {
    id: 4,
    name: "Premium Sneakers",
    image: p4,
    price: 3999,
    rating: 4.9,
    badge: "BEST SELLER",
  },
  {
    id: 5,
    name: "Leather Handbag",
    image: p5,
    price: 2899,
    rating: 4.8,
    badge: "LIMITED",
  },
  {
    id: 6,
    name: "Stylish Sunglasses",
    image: p6,
    price: 1499,
    rating: 4.7,
    badge: "NEW",
  },
];

export default function NewArrivals() {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  return (
    <section className="bg-[#FFF8F2] py-16">

      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-[#E63946]">
            Fresh Collection
          </span>

          <h1 className="mt-5 text-5xl font-bold">
            New Arrivals
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Discover the newest fashion arrivals carefully selected
            to keep your wardrobe stylish all year round.
          </p>

        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => (
  <div
    key={product.id}
    className="group overflow-hidden rounded-3xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
  >
    {/* Product Image */}

    <div className="relative overflow-hidden">

      <img
        src={product.image}
        alt={product.name}
        className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
      />

      <span className="absolute left-4 top-4 rounded-full bg-[#E63946] px-4 py-1 text-xs font-semibold text-white">
        {product.badge}
      </span>

      <button
        onClick={() => toggleWishlist(product)}
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg transition hover:scale-110"
      >
        <FaHeart
  className={
    isWishlisted(product.id)
      ? "text-[#E63946]"
      : "text-gray-400"
  }
/>
      </button>

    </div>

    {/* Product Details */}

    <div className="p-6">

      <h2 className="text-xl font-bold text-slate-800">
        {product.name}
      </h2>

      <div className="mt-3 flex items-center gap-2">

        <FaStar className="text-yellow-500" />

        <span className="font-medium">
          {product.rating}
        </span>

      </div>

      <div className="mt-4 flex items-center justify-between">

        <span className="text-2xl font-bold text-[#E63946]">
          ₹{product.price}
        </span>

        <Link
          to={`/product/${product.id}`}
          className="text-sm font-semibold text-[#E63946] hover:underline"
        >
          View Details
        </Link>

      </div>

      <button
        onClick={() => addToCart(product)}
        className="mt-6 w-full rounded-full bg-[#E63946] py-3 font-semibold text-white transition duration-300 hover:bg-red-600"
      >
        Add to Cart
      </button>

    </div>

  </div>
))}

</div>

{/* View All */}

<div className="mt-14 text-center">

  <Link
    to="/shop"
    className="inline-block rounded-full bg-[#E63946] px-8 py-4 font-semibold text-white transition duration-300 hover:bg-red-600"
  >
    View All Products
  </Link>

</div>

{/* Newsletter */}

<div className="mt-20 rounded-3xl bg-gradient-to-r from-[#E63946] via-red-500 to-orange-500 px-8 py-14 text-center text-white shadow-xl">

  <h2 className="text-4xl font-bold">
    Stay Updated
  </h2>

  <p className="mx-auto mt-4 max-w-2xl text-red-100">
    Subscribe to receive updates on new arrivals, exclusive offers,
    and the latest fashion trends.
  </p>

  <div className="mx-auto mt-8 flex max-w-xl flex-col gap-4 sm:flex-row">

    <input
      type="email"
      placeholder="Enter your email"
      className="flex-1 rounded-full border-none px-6 py-4 text-slate-800 outline-none"
    />

    <button className="rounded-full bg-white px-8 py-4 font-semibold text-[#E63946] transition hover:scale-105">
      Subscribe
    </button>

  </div>

</div>

</div>

</section>
);
}
