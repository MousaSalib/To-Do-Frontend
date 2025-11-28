import type { FC } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: FC<CardProps> = ({ children, className }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={clsx(
        "relative z-10 bg-black/40 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-lg max-w-lg mx-auto w-full",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export default Card;
