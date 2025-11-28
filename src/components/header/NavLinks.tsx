import { NavLink } from "react-router-dom";
import { navLinks } from "@/constants/navLinks";
import { useSelector } from "react-redux";
import { selectUserProfile } from "@/features/userProfile/userProfileSlice";

const NavLinks = ({ onClick }: { onClick?: () => void }) => {
  const { profile } = useSelector(selectUserProfile);
  return (
    <>
      {navLinks.map((link) => {
        if (link.name === "Admin Dashboard" && profile?.role !== "admin") {
          return null;
        }
        return (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `hover:text-blue-400 transition-colors ${
                isActive ? "text-blue-400 font-semibold" : ""
              }`
            }
            end
            onClick={onClick}
          >
            {link.name}
          </NavLink>
        );
      })}
    </>
  );
};

export default NavLinks;
