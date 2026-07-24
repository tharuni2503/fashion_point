import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiCreditCard,
  FiMapPin,
  FiUser,
  FiMail,
  FiPhone,
} from "react-icons/fi";

import { useCart } from "../../context/CartContext";

export default function Checkout() {
  const { total } = useCart();

  const [orderPlaced, setOrderPlaced] = useState(false);

  const [payment, setPayment] = useState("card");

  if (orderPlaced) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-[#FFF8F2] px-6">

        <div className="w-full max-w-xl rounded-3xl bg-white p-10 text-center shadow-xl">

          <div className="text-7xl">
            🎉
          </div>

          <h1 className="mt-6 text-4xl font-bold text-slate-800">
            Order Placed Successfully!
          </h1>

          <p className="mt-4 text-gray-600">
            Thank you for shopping with FashionPoint.
          </p>

          <div className="mt-8 rounded-2xl bg-red-50 p-5">

            <p className="font-semibold">
              Order ID
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#E63946]">
              #FP102548
            </h2>

            <p className="mt-4 text-gray-600">
              Estimated Delivery
            </p>

            <p className="font-semibold">
              3–5 Business Days
            </p>

          </div>

          <Link
            to="/shop"
            className="mt-8 inline-block rounded-full bg-[#E63946] px-8 py-4 font-semibold text-white transition hover:bg-red-600"
          >
            Continue Shopping
          </Link>

        </div>

      </section>
    );
  }

  return (
    <section className="bg-[#FFF8F2] py-16">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-12">

          <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-[#E63946]">
            Secure Checkout
          </span>

          <h1 className="mt-5 text-5xl font-bold">
            Checkout
          </h1>

          <p className="mt-3 text-gray-500">
            Complete your purchase by filling in the details below.
          </p>

        </div>

        <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">

          {/* LEFT */}

          <div className="rounded-3xl bg-white p-8 shadow-lg">

            <h2 className="text-3xl font-bold">
              Shipping Information
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-2">

              <div className="relative">

                <FiUser className="absolute left-4 top-4 text-gray-400" />

                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full rounded-xl border py-4 pl-12 pr-4 outline-none focus:border-[#E63946]"
                />

              </div>

              <input
                type="text"
                placeholder="Last Name"
                className="rounded-xl border px-4 py-4 outline-none focus:border-[#E63946]"
              />

            </div>

            <div className="relative mt-5">

              <FiMail className="absolute left-4 top-4 text-gray-400" />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-xl border py-4 pl-12 pr-4 outline-none focus:border-[#E63946]"
              />

            </div>

            <div className="relative mt-5">

              <FiPhone className="absolute left-4 top-4 text-gray-400" />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full rounded-xl border py-4 pl-12 pr-4 outline-none focus:border-[#E63946]"
              />

            </div>

            <div className="relative mt-5">

              <FiMapPin className="absolute left-4 top-4 text-gray-400" />

              <textarea
                rows={4}
                placeholder="Complete Shipping Address"
                className="w-full rounded-xl border py-4 pl-12 pr-4 outline-none focus:border-[#E63946]"
              />

            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-3">

              <input
                type="text"
                placeholder="City"
                className="rounded-xl border px-4 py-4 outline-none focus:border-[#E63946]"
              />

              <input
                type="text"
                placeholder="State"
                className="rounded-xl border px-4 py-4 outline-none focus:border-[#E63946]"
              />

              <input
                type="text"
                placeholder="Pincode"
                className="rounded-xl border px-4 py-4 outline-none focus:border-[#E63946]"
              />

            </div>

            <h2 className="mt-12 text-3xl font-bold">
              Payment Method
            </h2>

            <div className="mt-6 space-y-4">

              <label className="flex cursor-pointer items-center gap-4 rounded-xl border p-5 hover:border-[#E63946]">

                <input
                  type="radio"
                  checked={payment === "card"}
                  onChange={() => setPayment("card")}
                />

                <FiCreditCard size={22} />

                Credit / Debit Card

              </label>

              <label className="flex cursor-pointer items-center gap-4 rounded-xl border p-5 hover:border-[#E63946]">

                <input
                  type="radio"
                  checked={payment === "upi"}
                  onChange={() => setPayment("upi")}
                />

                💳

                UPI Payment

              </label>

              <label className="flex cursor-pointer items-center gap-4 rounded-xl border p-5 hover:border-[#E63946]">

                <input
                  type="radio"
                  checked={payment === "cod"}
                  onChange={() => setPayment("cod")}
                />

                💵

                Cash on Delivery

              </label>

            </div>

          </div>
            {/* RIGHT */}
                      {/* RIGHT */}

          <div>

            <div className="sticky top-28 rounded-3xl bg-white p-8 shadow-lg">

              <h2 className="text-3xl font-bold">
                Order Summary
              </h2>

              <div className="mt-8 space-y-5">

                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>

                  <span className="font-semibold">
                    ₹{total}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>

                  <span className="font-semibold text-green-600">
                    FREE
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Discount</span>

                  <span className="font-semibold text-[#E63946]">
                    -₹0
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>GST (Included)</span>

                  <span>₹0</span>
                </div>

                <hr />

                <div className="flex justify-between text-2xl font-bold">

                  <span>Total</span>

                  <span className="text-[#E63946]">
                    ₹{total}
                  </span>

                </div>

              </div>

              {/* Offer */}

              <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#E63946] to-red-500 p-5 text-white">

                <p className="text-sm uppercase tracking-widest">
                  Special Offer
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  FASHION10
                </h3>

                <p className="mt-3 text-sm">
                  Use this coupon on your next purchase and enjoy
                  <strong> 10% OFF</strong>.
                </p>

              </div>

              {/* Security */}

              <div className="mt-8 rounded-2xl bg-gray-50 p-5">

                <h3 className="font-bold">
                  🔒 Secure Checkout
                </h3>

                <div className="mt-4 space-y-3 text-sm text-gray-600">

                  <p>✔ SSL Encrypted Payment</p>

                  <p>✔ Free Shipping Across India</p>

                  <p>✔ Easy 7-Day Returns</p>

                  <p>✔ Trusted by 10,000+ Customers</p>

                </div>

              </div>

              {/* Place Order */}

              <button
                onClick={() => setOrderPlaced(true)}
                className="mt-8 w-full rounded-xl bg-[#E63946] py-4 text-lg font-semibold text-white transition duration-300 hover:bg-red-600 hover:shadow-xl"
              >
                Place Order
              </button>

              <Link
                to="/cart"
                className="mt-5 block text-center font-semibold text-[#E63946] transition hover:underline"
              >
                ← Back to Cart
              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}