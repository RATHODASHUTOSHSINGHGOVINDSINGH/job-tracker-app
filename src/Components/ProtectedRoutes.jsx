import { Navigate } from "react-router";
import { useAuth } from "./context/Authcontext";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }
 
  return children;
};

export default ProtectedRoute;