import { Navigate } from "react-router-dom";

// This reads token from localStorage (later we will store JWT here)
export default function PrivateRoute({ children }) {
  const token = localStorage.getItem("token"); // null if not logged in

  return token ? children : <Navigate to="/login" replace />;
}
