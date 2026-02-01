import { Outlet, Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../store/slices/authSlice";

export default function AdminLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-gray-950 text-white">
      <aside className="w-64 bg-gray-900 p-6 border-r border-gray-800">
        <h2 className="text-xl font-bold text-yellow-400 mb-6">
          Admin Panel
        </h2>

        <nav className="space-y-3">
          <Link to="/admin/dashboard" className="block hover:text-yellow-400">
            Dashboard
          </Link>

          <Link to="/admin/diamonds" className="block hover:text-yellow-400">
            Diamonds
          </Link>

          <Link to="/admin/create-bid" className="block hover:text-yellow-400">
            Create Bid
          </Link>

          <Link to="/admin/live-bids" className="block hover:text-yellow-400">
            Live Monitor
          </Link>

          <Link to="/admin/users" className="block hover:text-yellow-400">
            Users
          </Link>

          <Link to="/admin/results" className="block hover:text-yellow-400">
            Results
          </Link>

          <button onClick={handleLogout} className="text-red-500 mt-6">
            Logout
          </button>
        </nav>
      </aside>

      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
