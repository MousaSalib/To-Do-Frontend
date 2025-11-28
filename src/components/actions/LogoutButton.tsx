import { logout } from "@/features/auth/authSlice";
import { resetUserProfileState } from "@/features/userProfile/userProfileSlice";
import { LogOut } from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const LogoutButton = ({ onClick }: { onClick?: () => void }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    dispatch(resetUserProfileState());
    navigate("/login");

    if (onClick) onClick();
  };
  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition-colors shadow-md cursor-pointer"
    >
      <LogOut className="w-5 h-5 font-medium" />
      Logout
    </button>
  );
};

export default LogoutButton;
