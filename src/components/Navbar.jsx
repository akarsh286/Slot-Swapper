// src/components/Navbar.jsx
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isAuthed = !!localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const linkCls = (path) =>
    `${location.pathname === path ? "text-blue-600 font-semibold" : "text-gray-700"} hover:text-blue-600`;

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-blue-600">SlotSwapper</Link>
        <div className="space-x-4">
          <Link to="/" className={linkCls("/")}>Dashboard</Link>
          <Link to="/market" className={linkCls("/market")}>Marketplace</Link>
          {!isAuthed ? (
            <>
               <Link to="/requests" className={linkCls("/requests")}>Requests</Link>

              <Link to="/login" className={linkCls("/login")}>Login</Link>
              <Link to="/register" className={linkCls("/register")}>Register</Link>
            </>
          ) : (
            <button onClick={logout} className="text-gray-700 hover:text-red-600">Logout</button>
          )}
        </div>
      </div>
    </nav>
  );
}
