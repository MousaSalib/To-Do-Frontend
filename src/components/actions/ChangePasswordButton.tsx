import { Edit } from "lucide-react";

type ChangePasswordButtonProps = {
  onClick: () => void;
};
const ChangePasswordButton = ({ onClick }: ChangePasswordButtonProps) => {
  return (
    <button
      className="mt-4 px-4 py-2 bg-blue-500/80 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-400 transition disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
      onClick={onClick}
    >
      <Edit /> Change Password
    </button>
  );
};

export default ChangePasswordButton;
