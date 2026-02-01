import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/slices/authSlice";

export default function UserLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((state: any) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-black text-white">
      <aside className="w-64 bg-gray-900 p-6 border-r border-gray-800 flex flex-col">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-cyan-400 mb-2">
            User Panel
          </h2>
          {auth?.user && (
            <p className="text-sm text-gray-400">{auth.user.name}</p>
          )}
        </div>

        <nav className="space-y-2 flex-1">
          <NavLink
            to="/user/dashboard"
            className={({ isActive }) =>
              `block px-4 py-2 rounded transition ${
                isActive
                  ? "bg-cyan-500 text-black font-semibold"
                  : "hover:bg-gray-800 text-gray-300"
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/user/active-bids"
            className={({ isActive }) =>
              `block px-4 py-2 rounded transition ${
                isActive
                  ? "bg-cyan-500 text-black font-semibold"
                  : "hover:bg-gray-800 text-gray-300"
              }`
            }
          >
            Active Bids
          </NavLink>

          <NavLink
            to="/user/history"
            className={({ isActive }) =>
              `block px-4 py-2 rounded transition ${
                isActive
                  ? "bg-cyan-500 text-black font-semibold"
                  : "hover:bg-gray-800 text-gray-300"
              }`
            }
          >
            My History
          </NavLink>

          <NavLink
            to="/user/results"
            className={({ isActive }) =>
              `block px-4 py-2 rounded transition ${
                isActive
                  ? "bg-cyan-500 text-black font-semibold"
                  : "hover:bg-gray-800 text-gray-300"
              }`
            }
          >
            Results
          </NavLink>
        </nav>

        <button
          onClick={handleLogout}
          className="mt-6 w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded transition"
        >
          Logout
        </button>
      </aside>

      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
