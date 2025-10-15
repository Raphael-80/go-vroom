import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, userData, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
      <Link to="/" className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white font-bold">GV</div>
        <h1 className="text-xl font-bold">Go VROOM</h1>
      </Link>

      <nav className="flex items-center gap-4">
        <Link to="/" className="text-gray-600 hover:text-black">Home</Link>

        {!user && (
          <>
            <Link to="/login" className="text-gray-600 hover:text-black">Login</Link>
            <Link
              to="/signup"
              className="px-4 py-2 border border-black rounded hover:bg-black hover:text-white transition"
            >
              Sign Up
            </Link>
          </>
        )}

        {user && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-700">
              Hi, <span className="font-semibold">{userData?.name}</span> ({userData?.role})
            </span>
            <button
              onClick={handleLogout}
              className="px-3 py-1 border border-black rounded hover:bg-black hover:text-white text-sm transition"
            >
              Logout
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
