import { Loader2 } from "lucide-react";
import type React from "react";

interface ButtonProps {
  type?: "button" | "submit" | "reset";
  loading?: boolean;
  text?: string;
  loadingText?: string;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  children?: React.ReactNode;
}

const Button = ({
  type = "button",
  loading = false,
  text,
  loadingText,
  className = "cursor-pointer",
  onClick,
  disabled = false,
  children,
}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`w-full mt-4 px-4 py-2 bg-blue-500/80 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-400 transition disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer ${className}`}
    >
      {loading ? (
        <>
          <Loader2 className="animate-spin" size={20} strokeWidth={3} />
          <span>{loadingText || `${text}...`}</span>
        </>
      ) : (
        children || text
      )}
    </button>
  );
};

export default Button;
