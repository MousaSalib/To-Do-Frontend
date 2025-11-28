import { Edit2 } from "lucide-react";

interface EditProfileInfoButtonProps {
  onEditName?: () => void;
  onEditEmail?: () => void;
  onEditProfileImage?: () => void;
  type: "name" | "email" | "profileImage";
}
const EditProfileInfoButton = ({
  onEditName,
  onEditEmail,
  onEditProfileImage,
  type,
}: EditProfileInfoButtonProps) => {
  const handleClick = () => {
    if (type === "name" && onEditName) onEditName();
    if (type === "email" && onEditEmail) onEditEmail();
    if (type === "profileImage" && onEditProfileImage) onEditProfileImage();
  };
  return (
    <span
      title={`Edit ${type}`}
      onClick={handleClick}
      className="cursor-pointer text-blue-500/80 hover:text-blue-400 transition"
    >
      <Edit2 />
    </span>
  );
};

export default EditProfileInfoButton;
