import { Link } from "react-router-dom";
import {
  FaFemale,
  FaMale,
  FaTshirt,
  FaShoppingBag,
  FaShoePrints,
} from "react-icons/fa";
import { GiLargeDress } from "react-icons/gi";
import FeaturedProducts from "../components/sections/FeaturedProducts";

const collections = [
  {
    id: 1,
    name: "Women's Wear",
    icon: <FaFemale size={45} />,
    color: "from-pink-500 to-rose-500",
    count: "120+ Products",
    path: "/shop",
  },
  {
    id: 2,
    name: "Men's Wear",
    icon: <FaMale size={45} />,
    color: "from-sky-500 to-blue-600",
    count: "95+ Products",
    path: "/shop",
  },
  {
    id: 3,
    name: "Dresses",
    icon: <GiLargeDress size={45} />,
    color: "from-purple-500 to-pink-500",
    count: "70+ Products",
    path: "/shop",
  },
  {
    id: 4,
    name: "T-Shirts",
    icon: <FaTshirt size={45} />,
    color: "from-orange-500 to-red-500",
    count: "80+ Products",
    path: "/shop",
  },
  {
    id: 5,
    name: "Footwear",
    icon: <FaShoePrints size={45} />,
    color: "from-green-500 to-emerald-600",
    count: "45+ Products",
    path: "/shop",
  },
  {
    id: 6,
    name: "Accessories",
    icon: <FaShoppingBag size={45} />,
    color: "from-yellow-500 to-orange-500",
    count: "60+ Products",
    path: "/shop",
  },
];

export default function Collections() {
  return (
    <section className="bg-[#FFF8F2] py-16">

      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-[#E63946]">
            Fashion Categories
          </span>

          <h1 className="mt-6 text-5xl font-bold">
            Explore Collections
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Discover the latest fashion trends and browse collections
            curated for every style and occasion.
          </p>

        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            
      
                {collections.map((collection) => (

          <Link
            key={collection.id}
            to={collection.path}
            className="group overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >

            <div
              className={`bg-gradient-to-r ${collection.color} flex h-48 items-center justify-center text-white`}
            >
              {collection.icon}
            </div>

            <div className="p-8">

              <h2 className="text-2xl font-bold text-slate-800">
                {collection.name}
              </h2>

              <p className="mt-3 text-gray-500">
                {collection.count}
              </p>

              <button className="mt-6 rounded-full bg-[#E63946] px-6 py-3 font-semibold text-white transition duration-300 group-hover:bg-red-600">
                Explore Collection
              </button>

            </div>

          </Link>

        ))}

      </div>
      {/* Featured Products */}

<div className="mt-24">
  <FeaturedProducts showHeading={false} />
</div>

      {/* Sale Banner */}

      <div className="mt-20 overflow-hidden rounded-3xl bg-gradient-to-r from-[#E63946] via-red-500 to-orange-500 p-10 text-white shadow-xl">

        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">

          <div>

            <p className="text-sm uppercase tracking-[4px]">
              Limited Time Offer
            </p>

            <h2 className="mt-3 text-5xl font-bold">
              Summer Sale
            </h2>

            <p className="mt-5 max-w-xl text-lg text-red-100">
              Enjoy up to <strong>50% OFF</strong> on selected
              collections. Refresh your wardrobe with the latest
              fashion trends before the offer ends.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-block rounded-full bg-white px-8 py-4 font-semibold text-[#E63946] transition duration-300 hover:scale-105"
            >
              Shop Now
            </Link>

          </div>

          <div className="hidden text-8xl lg:block">
            🛍️
          </div>

        </div>

      </div>

      {/* Fashion Tips */}

      <div className="mt-20 grid gap-8 md:grid-cols-3">

        <div className="rounded-3xl bg-white p-8 shadow-md">

          <div className="text-5xl">🚚</div>

          <h3 className="mt-5 text-2xl font-bold">
            Free Shipping
          </h3>

          <p className="mt-3 text-gray-600">
            Free delivery across India on eligible orders.
          </p>

        </div>

        <div className="rounded-3xl bg-white p-8 shadow-md">

          <div className="text-5xl">🔄</div>

          <h3 className="mt-5 text-2xl font-bold">
            Easy Returns
          </h3>

          <p className="mt-3 text-gray-600">
            Hassle-free 7-day return and exchange policy.
          </p>

        </div>

        <div className="rounded-3xl bg-white p-8 shadow-md">

          <div className="text-5xl">⭐</div>

          <h3 className="mt-5 text-2xl font-bold">
            Premium Quality
          </h3>

          <p className="mt-3 text-gray-600">
            Carefully selected products with premium fabrics.
          </p>

        </div>
        

      </div>

    </div>

  </section>
);
}