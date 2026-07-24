import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FFF8F2] px-6 text-center">
      <h1 className="text-8xl font-bold text-[#E63946]">404</h1>

      <h2 className="mt-4 text-4xl font-bold">
        Page Not Found
      </h2>

      <p className="mt-4 text-gray-600">
        The page you're looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-8 rounded-full bg-[#E63946] px-8 py-4 text-white hover:bg-red-600"
      >
        <FaHome className="mr-2 inline" />
        Back Home
      </Link>
    </div>
  );
}