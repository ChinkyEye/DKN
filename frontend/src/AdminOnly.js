import { Navigate, Outlet } from "react-router-dom";

const AdminOnly = () => {
  const role = localStorage.getItem("role");

  return role === "admin" ? <Outlet /> : <Navigate to="/home" replace />;
};

export default AdminOnly;
