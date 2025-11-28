import { motion } from "framer-motion";
import { LucideCircleX } from "lucide-react";
import Card from "@/components/Card";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  maxWidth?: string;
}

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = "max-w-md",
}: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.3 }}
        className={`relative w-[90%] ${maxWidth}`}
      >
        <Card className="relative p-6">
          <button
            onClick={onClose}
            className="absolute top-2 right-2 text-red-600 hover:text-red-700 transition-transform hover:scale-110"
          >
            <div>
              <LucideCircleX size={24} className="cursor-pointer" />
            </div>
          </button>
          <div className="border border-white/20 rounded-2xl p-6 m-0.5">
            {title && (
              <h2 className="text-xl font-semibold text-center text-white mb-4">
                {title}
              </h2>
            )}

            <div>{children}</div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default Modal;
