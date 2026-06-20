import { Navigate } from "react-router-dom";

function RoleRoute({
  children,
  role
}) {
  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  if (!user)
    return (
      <Navigate to="/login" />
    );

  return user.role === role
    ? children
    : <Navigate to="/" />;
}

export default RoleRoute;