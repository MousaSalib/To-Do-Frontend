import type { FC } from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import NavLinks from "@/components/header/NavLinks";
import AuthLinks from "@/components/header/AuthLinks";

const Header: FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full bg-black/40 backdrop-blur-md border-b border-white/20 z-50"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-white tracking-wider">
          🌌 TO<span className="text-blue-400">DO</span>
        </h1>
        <nav className="hidden md:flex space-x-8 text-white font-medium">
          <NavLinks />
        </nav>

        <div className="hidden md:flex items-center space-x-4">
          <AuthLinks />
        </div>
        <button
          className="md:hidden text-white cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black/70 backdrop-blur-md border-t border-white/10"
          >
            <div className="flex flex-col items-center py-6 space-y-6 text-white font-medium">
              <NavLinks onClick={() => setIsOpen(false)} />
              <AuthLinks onClick={() => setIsOpen(false)} />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
