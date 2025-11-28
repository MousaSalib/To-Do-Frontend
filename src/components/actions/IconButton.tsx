import { forwardRef, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

interface IconButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  color?: "yellow" | "blue" | "red" | "gray";
}

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      children,
      size = "md",
      color = "yellow",
      className = "",
      type = "button",
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      sm: "p-1",
      md: "p-2",
      lg: "p-3",
    }[size];

    const colorClasses = {
      yellow:
        "bg-yellow-500 hover:bg-yellow-400 text-white focus:ring-yellow-300",
      blue: "bg-blue-500 hover:bg-blue-400 text-white focus:ring-blue-300",
      red: "bg-red-500 hover:bg-red-400 text-white focus:ring-red-300",
      gray: "bg-gray-600 hover:bg-gray-500 text-white focus:ring-gray-300",
    }[color];

    return (
      <motion.button
        ref={ref}
        type={type}
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.05 }}
        className={`rounded-full transition duration-200 shadow-md focus:outline-none focus:ring-2 ${sizeClasses} ${colorClasses} ${className}`}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

IconButton.displayName = "IconButton";

export default IconButton;
