import { useState } from "react";
import { useParams } from "react-router-dom";
import {
  FiHeart,
  FiShoppingCart,
  FiTruck,
  FiRefreshCcw,
} from "react-icons/fi";
import { FaStar, FaHeart } from "react-icons/fa";

import Newsletter from "../sections/Newsletter";
import products from "../../data/products";

import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";



export default function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const { toggleWishlist, isWishlisted } = useWishlist();
    const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center text-4xl font-bold">
        Product Not Found
      </div>
    );
  }

  return (
    <>
      <section className="bg-white py-20">

        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-8">

          {/* Product Image */}

          <div className="overflow-hidden rounded-3xl bg-gray-100 shadow-xl">

            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition duration-500 hover:scale-105"
            />

          </div>

          {/* Product Info */}

          <div>
            <div className="mb-6">
            <button
                onClick={() => window.history.back()}
                className="text-sm font-medium text-[#E63946] hover:underline"
            >
                ← Back to Shop
            </button>
            </div>

            <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-[#E63946]">
              {product.badge}
            </span>

            <h1 className="mt-6 text-5xl font-bold">
              {product.name}
            </h1>

            {/* Rating */}

            <div className="mt-5 flex items-center gap-2">

              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className="text-yellow-400"
                />
              ))}

              <span className="ml-2 text-gray-500">
                ({product.rating} • {product.reviews} Reviews)
              </span>

            </div>

            {/* Price */}

            <div className="mt-6 flex items-center gap-4">

              <span className="text-4xl font-bold text-[#E63946]">
                ₹{product.price}
              </span>

              <span className="text-2xl text-gray-400 line-through">
                ₹{product.oldPrice}
              </span>
              

            </div>
            <p className="mt-3 text-green-600 font-medium">
  ✓ In Stock
</p>

            {/* Description */}

            <p className="mt-8 leading-8 text-gray-600">
              {product.description}
            </p>

            {/* Sizes */}

            <div className="mt-10">

              <h3 className="mb-4 font-semibold">
                Select Size
              </h3>

              <div className="flex gap-3">

                {product.sizes.map((size) => (

                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-xl border px-5 py-3 transition ${
                      selectedSize === size
                        ? "bg-[#E63946] text-white"
                        : "hover:bg-[#E63946] hover:text-white"
                    }`}
                  >
                    {size}
                  </button>
                  

                ))}
                <p className="mt-3 text-sm text-gray-500">
                Selected Size: <span className="font-semibold">{selectedSize}</span>
                </p>

              </div>

            </div>

        
            {/* Quantity */}

            <div className="mt-10">

              <h3 className="mb-4 font-semibold">
                Quantity
              </h3>

              <div className="flex w-fit items-center rounded-xl border">

                <button
                  onClick={() =>
                    setQuantity(Math.max(1, quantity - 1))
                  }
                  className="px-5 py-3 text-xl"
                >
                  -
                </button>

                <span className="px-6 font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity(quantity + 1)
                  }
                  className="px-5 py-3 text-xl"
                >
                  +
                </button>

              </div>

            </div>

            {/* Buttons */}

            <div className="mt-10 flex gap-4">

              <button
                onClick={() => {
                    for (let i = 0; i < quantity; i++) {
                    addToCart(product);
                    }
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E63946] py-4 font-semibold text-white transition hover:bg-red-600"
                >
                <FiShoppingCart />
                Add to Cart
                </button>

             <button
                onClick={() => toggleWishlist(product)}
                className="rounded-full border p-4 transition hover:bg-gray-100"
                >
                {isWishlisted(product.id) ? (
                    <FaHeart className="text-[#E63946]" size={22} />
                ) : (
                    <FiHeart size={22} />
                )}
                </button>
            </div>

            {/* Services */}

            <div className="mt-12 space-y-4">

              <div className="flex items-center gap-3">

                <FiTruck className="text-[#E63946]" />

                <span>Free Delivery Across India</span>

              </div>

              <div className="flex items-center gap-3">

                <FiRefreshCcw className="text-[#E63946]" />

                <span>7 Days Easy Return Policy</span>

              </div>

            </div>

          </div>

        </div>

      </section>

      <Newsletter />
    </>
  );
}
