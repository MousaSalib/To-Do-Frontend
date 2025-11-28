import { Link } from "react-router-dom";
import { authLinks } from "@/constants/navLinks";
import { useSelector } from "react-redux";
import { selectAuth } from "@/features/auth/authSlice";
import LogoutButton from "@/components/actions/LogoutButton";
import { selectUserProfile } from "@/features/userProfile/userProfileSlice";

const AuthLinks = ({ onClick }: { onClick?: () => void }) => {
  const { token } = useSelector(selectAuth);
  const { profile } = useSelector(selectUserProfile);
  if (profile && token) {
    return (
      <>
        <Link
          to={"/profile"}
          onClick={onClick}
          className="flex items-center gap-2"
        >
          <img
            className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-md"
            src={profile.profileImage}
            alt={profile.name}
          />
        </Link>
        <LogoutButton onClick={onClick} />
      </>
    );
  }
  return (
    <>
      {authLinks.map((link) => (
        <Link
          key={link.name}
          to={link.path}
          onClick={onClick}
          className="px-4 py-2 rounded-lg bg-blue-500/80 text-white font-semibold shadow-lg hover:bg-blue-400 transition-colors"
        >
          {link.name}
        </Link>
      ))}
    </>
  );
};

export default AuthLinks;
