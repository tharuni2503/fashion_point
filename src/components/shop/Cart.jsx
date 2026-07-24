import { Link } from "react-router-dom";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { useCart } from "../../context/CartContext";

export default function Cart() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    total,
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
        <div className="mb-6 text-7xl">🛒</div>

        <h2 className="text-4xl font-bold text-slate-800">
          Your Cart is Empty
        </h2>

        <p className="mt-3 text-gray-500">
          Looks like you haven't added anything yet.
        </p>

        <Link
          to="/shop"
          className="mt-8 rounded-full bg-[#E63946] px-8 py-3 font-semibold text-white transition hover:bg-red-600"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <section className="bg-[#FFF8F2] py-14">
      <div className="mx-auto max-w-7xl px-6">

        <h1 className="mb-10 text-4xl font-bold text-slate-800">
          Shopping Cart
        </h1>

        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">

          {/* LEFT SIDE */}

          <div>

            {/* Cart Items */}

            <div className="space-y-6">

              {cart.map((item) => (

                <div
                  key={item.id}
                  className="flex flex-col gap-6 rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md md:flex-row md:items-center"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-32 w-28 rounded-xl object-cover"
                  />

                  <div className="flex-1">

                    <h3 className="text-xl font-semibold">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-xl font-bold text-[#E63946]">
                      ₹{item.price}
                    </p>

                    <p className="mt-2 text-gray-500">
                      Item Total :
                      <span className="ml-2 font-semibold text-slate-800">
                        ₹{item.price * item.quantity}
                      </span>
                    </p>

                  </div>

                  <div className="flex items-center gap-5">

                    <div className="flex items-center rounded-xl border">

                      <button
                        onClick={() => decreaseQty(item.id)}
                        className="px-4 py-3 transition hover:bg-gray-100"
                      >
                        <FiMinus />
                      </button>

                      <span className="w-10 text-center font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQty(item.id)}
                        className="px-4 py-3 transition hover:bg-gray-100"
                      >
                        <FiPlus />
                      </button>

                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="rounded-full p-3 text-red-500 transition hover:bg-red-50"
                    >
                      <FiTrash2 size={20} />
                    </button>

                  </div>

                </div>

              ))}

            </div>

            {/* Extra Cards */}

            <div className="mt-10 grid gap-6 md:grid-cols-2">

              {/* Coupon */}

              <div className="rounded-3xl bg-gradient-to-r from-[#E63946] to-red-500 p-7 text-white shadow-xl">

                <h2 className="text-3xl font-bold">
                  🎉 Exclusive Offer
                </h2>

                <p className="mt-4">
                  Get
                  <span className="mx-2 rounded-lg bg-white px-3 py-1 font-bold text-[#E63946]">
                    10% OFF
                  </span>
                  on orders above ₹2999
                </p>

                <div className="mt-5 rounded-xl bg-white p-3 text-center font-bold text-[#E63946]">
                  Coupon : FASHION10
                </div>

                <button className="mt-6 rounded-full bg-white px-6 py-3 font-semibold text-[#E63946] transition hover:scale-105">
                  Apply Coupon
                </button>

              </div>

              {/* Benefits */}

              <div className="rounded-3xl bg-white p-7 shadow-sm">

                <h2 className="text-2xl font-bold">
                  Why Shop With Us?
                </h2>

                <div className="mt-6 space-y-4">

                  <div>🚚 Free Shipping Across India</div>

                  <div>🔒 Secure Payments</div>

                  <div>🔄 7-Day Easy Returns</div>

                  <div>⭐ Premium Quality Products</div>

                  <div>💬 24×7 Customer Support</div>

                </div>

              </div>

            </div>

          </div>
                    {/* RIGHT SIDE */}

          <div>

            <div className="sticky top-28 rounded-3xl border border-gray-200 bg-white p-7 shadow-lg">

              <h2 className="text-3xl font-bold text-slate-800">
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

                <hr />

                <div className="flex justify-between text-2xl font-bold">

                  <span>Total</span>

                  <span className="text-[#E63946]">
                    ₹{total}
                  </span>

                </div>

              </div>

              {/* Checkout Button */}

              <button className="mt-8 w-full rounded-xl bg-[#E63946] py-4 text-lg font-semibold text-white transition duration-300 hover:bg-red-600 hover:shadow-lg">
                Proceed to Checkout
              </button>

              <Link
                to="/shop"
                className="mt-5 block text-center font-semibold text-[#E63946] transition hover:underline"
              >
                ← Continue Shopping
              </Link>

              {/* Free Gift Progress */}

              <div className="mt-10">

                <div className="flex justify-between text-sm">

                  <span className="font-medium">
                    Free Gift Progress
                  </span>

                  <span className="font-semibold">
                    ₹{Math.max(0, 5000 - total)} Away
                  </span>

                </div>

                <div className="mt-3 h-3 overflow-hidden rounded-full bg-gray-200">

                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#E63946] to-red-400"
                    style={{
                      width: `${Math.min((total / 5000) * 100, 100)}%`,
                    }}
                  />

                </div>

                

              </div>

              {/* Secure Checkout */}

              <div className="mt-10 rounded-2xl bg-gray-50 p-5">

                <h3 className="font-bold text-slate-800">
                  🔒 Secure Checkout
                </h3>

                <div className="mt-4 space-y-3 text-sm text-gray-600">

                  <p>✔ 100% Secure Payments</p>

                  <p>✔ Easy 7-Day Returns</p>

                  <p>✔ Free Shipping Across India</p>

                  <p>✔ Trusted by 10,000+ Customers</p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}