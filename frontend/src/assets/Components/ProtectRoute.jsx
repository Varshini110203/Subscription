import { Navigate } from "react-router-dom";

export default function ProtectRoute({ children }) {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  return currentUser && currentUser.role === "user"
    ? children
    : <Navigate to="/login" />;
}
