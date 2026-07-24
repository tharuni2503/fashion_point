import { Link } from "react-router-dom";
import { useWishlist } from "../../context/WishlistContext";

export default function Wishlist() {
  const { wishlist } = useWishlist();

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">

      <h1 className="mb-8 text-4xl font-bold">
        My Wishlist
      </h1>

      {wishlist.length === 0 ? (
        <div className="rounded-2xl border p-12 text-center">

          <h2 className="text-2xl font-semibold">
            Your wishlist is empty
          </h2>

          <Link
            to="/shop"
            className="mt-6 inline-block rounded-xl bg-[#E63946] px-6 py-3 text-white"
          >
            Continue Shopping
          </Link>

        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {wishlist.map((product) => (
            <div key={product.id}>
              <img
                src={product.image}
                alt={product.name}
                className="aspect-[4/5] rounded-xl object-cover"
              />

              <h3 className="mt-4 font-semibold">
                {product.name}
              </h3>

              <p className="text-[#E63946] font-bold">
                ₹{product.price}
              </p>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}