import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-white bg-black">
      <h1 className="text-6xl font-bold text-red-500 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-400 mb-6">
        Page Not Found
      </h2>
      <Link
        to="/"
        className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-6 py-3 rounded transition"
      >
        Go to Login
      </Link>
    </div>
  );
}
