import { motion } from "framer-motion";

const NotFoundTask = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="text-center text-gray-300 py-6"
    >
      <p className="text-lg font-medium">🚫 No tasks available</p>
      <p className="text-sm opacity-70">Start by adding a new task</p>
    </motion.div>
  );
};

export default NotFoundTask;
