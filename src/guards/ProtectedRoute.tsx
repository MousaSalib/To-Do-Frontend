import { selectAuth } from "@/features/auth/authSlice";
import { selectUserProfile } from "@/features/userProfile/userProfileSlice";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const { token, loginLoading } = useSelector(selectAuth);
  const { profileLoading } = useSelector(selectUserProfile);

  if (loginLoading || profileLoading) return null;

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
