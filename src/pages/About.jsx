import { Link } from "react-router-dom";
import {
  FaAward,
  FaShippingFast,
  FaUsers,
  FaLeaf,
} from "react-icons/fa";

export default function About() {
  return (
    <section className="bg-[#FFF8F2] py-16">

      <div className="mx-auto max-w-7xl px-6">

        {/* Hero */}

        <div className="text-center">

          <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-[#E63946]">
            About Fashion Point
          </span>

          <h1 className="mt-5 text-5xl font-bold text-slate-800">
            Style That Inspires Confidence
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-600">
            Fashion Point brings together premium clothing, footwear,
            and accessories for every lifestyle. We believe fashion is
            more than clothing—it's a way to express yourself with
            confidence and elegance.
          </p>

        </div>

        {/* Story */}

        <div className="mt-20 grid items-center gap-14 lg:grid-cols-2">

          <div>

            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900"
              alt="Fashion Store"
              className="rounded-3xl shadow-xl"
            />

          </div>

          <div>

            <h2 className="text-4xl font-bold text-slate-800">
              Our Story
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Founded with a passion for modern fashion, Fashion Point
              is dedicated to delivering quality apparel that combines
              comfort, style, and affordability.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Every product is carefully selected to ensure our
              customers receive premium quality and the latest trends.
              From casual wear to elegant outfits, our collections are
              designed for everyone.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-block rounded-full bg-[#E63946] px-8 py-4 font-semibold text-white transition hover:bg-red-600"
            >
              Explore Products
            </Link>

          </div>

        </div>

        {/* Statistics */}

        <div className="mt-24 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl bg-white p-8 text-center shadow-md">
  <FaUsers className="mx-auto text-5xl text-[#E63946]" />

  <h3 className="mt-5 text-4xl font-bold text-slate-800">
    10K+
  </h3>

  <p className="mt-2 text-gray-600">
    Happy Customers
  </p>
</div>

<div className="rounded-3xl bg-white p-8 text-center shadow-md">
  <FaAward className="mx-auto text-5xl text-[#E63946]" />

  <h3 className="mt-5 text-4xl font-bold text-slate-800">
    500+
  </h3>

  <p className="mt-2 text-gray-600">
    Premium Products
  </p>
</div>

<div className="rounded-3xl bg-white p-8 text-center shadow-md">
  <FaShippingFast className="mx-auto text-5xl text-[#E63946]" />

  <h3 className="mt-5 text-4xl font-bold text-slate-800">
    24/7
  </h3>

  <p className="mt-2 text-gray-600">
    Fast Delivery
  </p>
</div>

<div className="rounded-3xl bg-white p-8 text-center shadow-md">
  <FaLeaf className="mx-auto text-5xl text-[#E63946]" />

  <h3 className="mt-5 text-4xl font-bold text-slate-800">
    100%
  </h3>

  <p className="mt-2 text-gray-600">
    Sustainable Fashion
  </p>
</div>

</div>

{/* Our Values */}

<div className="mt-24">

  <div className="text-center">

    <h2 className="text-4xl font-bold text-slate-800">
      Our Values
    </h2>

    <p className="mx-auto mt-4 max-w-2xl text-gray-600">
      We focus on quality, customer satisfaction, and responsible
      fashion to create a better shopping experience.
    </p>

  </div>

  <div className="mt-12 grid gap-8 md:grid-cols-3">

    <div className="rounded-3xl bg-white p-8 shadow-md transition hover:-translate-y-2 hover:shadow-xl">

      <div className="text-5xl">✨</div>

      <h3 className="mt-5 text-2xl font-bold">
        Premium Quality
      </h3>

      <p className="mt-4 leading-7 text-gray-600">
        Every item is selected with attention to quality, comfort,
        and modern design.
      </p>

    </div>

    <div className="rounded-3xl bg-white p-8 shadow-md transition hover:-translate-y-2 hover:shadow-xl">

      <div className="text-5xl">🤝</div>

      <h3 className="mt-5 text-2xl font-bold">
        Customer First
      </h3>

      <p className="mt-4 leading-7 text-gray-600">
        We aim to provide a smooth shopping experience with quick
        support and hassle-free returns.
      </p>

    </div>

    <div className="rounded-3xl bg-white p-8 shadow-md transition hover:-translate-y-2 hover:shadow-xl">

      <div className="text-5xl">🌍</div>

      <h3 className="mt-5 text-2xl font-bold">
        Sustainability
      </h3>

      <p className="mt-4 leading-7 text-gray-600">
        We encourage responsible fashion with durable materials
        and environmentally conscious practices.
      </p>

    </div>

  </div>

</div>

{/* Call To Action */}

<div className="mt-24 overflow-hidden rounded-3xl bg-gradient-to-r from-[#E63946] via-red-500 to-orange-500 px-10 py-16 text-center text-white shadow-xl">

  <h2 className="text-4xl font-bold">
    Join the Fashion Point Family
  </h2>

  <p className="mx-auto mt-5 max-w-2xl text-lg text-red-100">
    Explore thousands of stylish products designed to make every
    occasion memorable. Discover your next favorite outfit today.
  </p>

  <Link
    to="/shop"
    className="mt-8 inline-block rounded-full bg-white px-8 py-4 font-semibold text-[#E63946] transition duration-300 hover:scale-105"
  >
    Shop Now
  </Link>

</div>

</div>

</section>
);
}