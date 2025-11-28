import { motion } from "framer-motion";
import clsx from "clsx";
import TaskRow from "@/components/tasks/TaskRow";
import TaskCard from "@/components/tasks/TaskCard";

interface Task {
  _id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
}

interface TasksTableProps {
  tasks: Task[];
  onEdit?: (taskId: string) => void;
  onDelete?: (taskId: string) => void;
  className?: string;
}

const TasksTable = ({
  tasks,
  onEdit,
  onDelete,
  className,
}: TasksTableProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={clsx(
        "relative z-10 bg-black/40 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-lg overflow-hidden",
        className
      )}
    >
      <div className="hidden sm:block overflow-x-auto">
        <table className="min-w-full text-left text-white border-collapse">
          <thead>
            <tr className="bg-white/10">
              <th className="p-3">Title</th>
              <th className="p-3">Description</th>
              <th className="p-3 text-green-400">Start Date</th>
              <th className="p-3 text-amber-400">End Date</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task, index) => (
              <TaskRow
                key={task._id}
                task={task}
                index={index}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>

        {tasks.length === 0 && (
          <p className="text-center text-gray-300 mt-4">No tasks found</p>
        )}
      </div>
      <div className="block sm:hidden space-y-4">
        {tasks.length === 0 && (
          <p className="text-center text-gray-300 mt-2">No tasks found</p>
        )}

        {tasks.map((task, index) => (
          <TaskCard
            key={task._id}
            task={task}
            index={index}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default TasksTable;
