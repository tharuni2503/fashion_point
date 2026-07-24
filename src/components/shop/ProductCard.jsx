import { Link } from "react-router-dom";
import { FiHeart, FiShoppingCart } from "react-icons/fi";
import { FaStar, FaHeart } from "react-icons/fa";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";

export default function ProductCard({ product }) {
    const { toggleWishlist, isWishlisted } = useWishlist();
    const { addToCart } = useCart();
  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      
      {/* Product Image */}
      {/* Product Image */}
<div className="relative overflow-hidden">

  <Link to={`/product/${product.id}`}>
    <img
      src={product.image}
      alt={product.name}
      className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
  </Link>

  {/* Badge */}
  <span className="absolute left-3 top-3 rounded-full bg-[#E63946] px-3 py-1 text-xs font-medium text-white">
    {product.badge}
  </span>

  {/* Wishlist */}
  <button
    onClick={(e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleWishlist(product);
    }}
    className="absolute right-3 top-3 rounded-full bg-white p-2 shadow transition hover:bg-[#E63946] hover:text-white"
  >
    {isWishlisted(product.id) ? (
      <FaHeart className="text-[#E63946]" size={18} />
    ) : (
      <FiHeart size={18} />
    )}
  </button>

</div>

      {/* Content */}
      <div className="p-4">

        {/* Category */}
        <p className="text-xs font-medium uppercase tracking-wider text-[#E63946]">
          {product.category}
        </p>

        {/* Name */}
        <Link to={`/product/${product.id}`}>
          <h3 className="mt-2 text-lg font-semibold text-slate-800 transition hover:text-[#E63946]">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1">
          <FaStar className="text-sm text-yellow-400" />
          <span className="text-sm font-medium">{product.rating}</span>
          <span className="text-sm text-gray-500">
            ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xl font-bold text-slate-900">
            ₹{product.price}
          </span>

          <span className="text-sm text-gray-400 line-through">
            ₹{product.oldPrice}
          </span>
        </div>

        {/* Add to Cart */}
        <button
        onClick={() => {
            console.log("Cart clicked");
            addToCart(product);
        }}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#E63946] py-3 text-white"
        >
        <FiShoppingCart />
        Add to Cart
        </button>
      </div>
    </div>
  );
}