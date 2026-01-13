import { Navigate, Outlet } from "react-router-dom";

const UserOnly = () => {
  const role = localStorage.getItem("role");

  return role === "user" ? <Outlet /> : <Navigate to="/admin" replace />;
};

export default UserOnly;
