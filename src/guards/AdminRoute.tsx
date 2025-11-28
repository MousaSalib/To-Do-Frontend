import { selectAuth } from "@/features/auth/authSlice";
import { selectUserProfile } from "@/features/userProfile/userProfileSlice";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const AdminRoute = () => {
  const { token } = useSelector(selectAuth);
  const { profile, profileLoading } = useSelector(selectUserProfile);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (profileLoading) return null;

  if (profile?.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default AdminRoute;
