import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaGoogle,
  FaFacebookF,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Login Successful!");

    console.log(form);
  };

  return (
    <section className="min-h-screen bg-[#FFF8F2] flex items-center justify-center py-16">

      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-2">

        {/* Left Side */}

        <div className="hidden bg-gradient-to-br from-[#E63946] via-red-500 to-orange-500 p-12 text-white lg:flex lg:flex-col lg:justify-center">

          <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold w-fit">
            Welcome Back
          </span>

          <h1 className="mt-8 text-5xl font-bold leading-tight">
            Fashion That Matches Your Style
          </h1>

          <p className="mt-6 text-lg text-red-100 leading-8">
            Sign in to manage your wishlist, orders, cart, and enjoy
            exclusive member-only offers.
          </p>

          <div className="mt-12 space-y-5">

            <div>✔ Easy Order Tracking</div>

            <div>✔ Faster Checkout</div>

            <div>✔ Exclusive Discounts</div>

            <div>✔ Save Your Wishlist</div>

          </div>

        </div>

        {/* Right Side */}

        <div className="p-10 lg:p-14">

          <h2 className="text-4xl font-bold text-slate-800">
            Login
          </h2>

          <p className="mt-3 text-gray-500">
            Welcome back! Please login to continue.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-6"
          >

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full rounded-xl border p-4 outline-none focus:border-[#E63946]"
            />

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full rounded-xl border p-4 pr-14 outline-none focus:border-[#E63946]"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>

            </div>

        <div className="flex items-center justify-between">

  <label className="flex items-center gap-2 text-sm">

    <input
      type="checkbox"
      name="remember"
      checked={form.remember}
      onChange={handleChange}
    />

    Remember Me

  </label>

  <Link
    to="/forgot-password"
    className="text-sm font-semibold text-[#E63946] hover:underline"
  >
    Forgot Password?
  </Link>

</div>

<button
  type="submit"
  className="w-full rounded-xl bg-[#E63946] py-4 font-semibold text-white transition duration-300 hover:bg-red-600"
>
  Login
</button>

            <div className="flex items-center gap-4">

              <div className="h-px flex-1 bg-gray-300"></div>

              <span className="text-sm text-gray-500">
                OR
              </span>

              <div className="h-px flex-1 bg-gray-300"></div>

            </div>

            {/* Google */}

            <button
              type="button"
              className="flex w-full items-center justify-center gap-3 rounded-xl border py-4 font-semibold transition hover:bg-gray-50"
            >
              <FaGoogle className="text-red-500" />

              Continue with Google

            </button>

            {/* Facebook */}

            <button
              type="button"
              className="flex w-full items-center justify-center gap-3 rounded-xl border py-4 font-semibold transition hover:bg-gray-50"
            >
              <FaFacebookF className="text-blue-600" />

              Continue with Facebook

            </button>

          </form>

          {/* Register */}

          <div className="mt-10 text-center">

            <p className="text-gray-600">

              Don't have an account?

              <Link
                to="/register"
                className="ml-2 font-semibold text-[#E63946] hover:underline"
              >
                Create Account
              </Link>

            </p>

          </div>

        </div>

      </div>

    </section>
  );
}