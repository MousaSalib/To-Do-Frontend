import { useNavigate } from "react-router-dom";
import type { LucideIcon } from "lucide-react";

interface HomeActionButtonProps {
  icon: LucideIcon;
  label: string;
  link: string;
  className?: string;
}

const HomeActionButton = ({
  icon: Icon,
  label,
  link,
  className = "",
}: HomeActionButtonProps) => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(link)}
      className={`relative z-20 w-full mt-4 px-4 py-2 bg-blue-500/80 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-400 transition disabled:opacity-50 flex items-center justify-center gap-2 ${className} cursor-pointer`}
    >
      <Icon size={32} />
      <span className="font-semibold text-lg">{label}</span>
    </button>
  );
};

export default HomeActionButton;
