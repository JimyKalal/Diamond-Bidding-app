import { useState, useEffect } from "react";
import { loginUser } from "../services/auth/authService";
import { useDispatch, useSelector } from "react-redux";
import { setAuth } from "../store/slices/authSlice";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((state: any) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && auth?.token) {
      const role = auth.role?.toLowerCase();
      if (role === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else if (role === "user") {
        navigate("/user/dashboard", { replace: true });
      }
    }
  }, [auth, navigate]);

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Enter email and password");
      return;
    }

    try {
      setError("");

      const res = await loginUser({
        email: email.trim(),
        password: password.trim(),
      });

      // Validate backend response
      if (!res?.token || !res?.role) {
        throw new Error("Invalid backend response");
      }

      // Store user in Redux
      dispatch(
        setAuth({
          user: {
            name: res.name,
            email,
            role: res.role,
          },
          token: res.token,
          role: res.role,
        })
      );

      // Save token
      localStorage.setItem("token", res.token);

      // Normalize role case
      const role = res.role.toLowerCase();

      if (role === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else {
        navigate("/user/dashboard", { replace: true });
      }
    } catch (err: any) {
      console.error("Login failed:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Login failed");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="bg-gray-900 p-10 rounded-xl shadow-xl w-[380px] border border-gray-700">
        <h1 className="text-2xl font-bold text-center mb-6 text-yellow-400">
          Diamond Bidding Login
        </h1>

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Email"
          className="w-full mb-3 p-3 rounded bg-gray-800 border border-gray-700 outline-none text-white placeholder-gray-500 focus:border-yellow-500 transition"
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Password"
          className="w-full mb-5 p-3 rounded bg-gray-800 border border-gray-700 outline-none text-white placeholder-gray-500 focus:border-yellow-500 transition"
        />

        <button
          type="button"
          onClick={handleLogin}
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 rounded transition"
        >
          Login
        </button>
      </div>
    </div>
  );
}
