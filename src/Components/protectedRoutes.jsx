import { Navigate } from "react-router-dom";

const ProtectedRoutes = ({ children, allowedRole }) => {
  const token = localStorage.getItem("token");
  const storedUser = localStorage.getItem("user");

  let user = null;
  try {
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch (e) {
    user = null;
  }

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (allowedRole && (!user || !allowedRole.includes(user.role))) {
    return <Navigate to="/tasks" />;
  }

  return children;
};

export default ProtectedRoutes;
