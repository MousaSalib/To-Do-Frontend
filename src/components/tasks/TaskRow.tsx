import { motion } from "framer-motion";
import { PencilIcon, Trash2 } from "lucide-react";
import Button from "@/components/actions/Button";
import TaskDescription from "./TaskDescription";

interface Task {
  _id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
}

interface TaskRowProps {
  task: Task;
  index: number;
  onEdit?: (taskId: string) => void;
  onDelete?: (taskId: string) => void;
}

const TaskRow = ({ task, index, onEdit, onDelete }: TaskRowProps) => {
  return (
    <motion.tr
      key={task._id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="border-t border-white/10 transition"
    >
      <td className="p-3 font-semibold whitespace-nowrap">{task.title}</td>
      <td className="p-3 text-sm opacity-80 max-w-xs">
        <TaskDescription description={task.description} />
      </td>
      <td className="p-3 text-green-400 whitespace-nowrap">{task.startDate}</td>
      <td className="p-3 text-amber-400 whitespace-nowrap">{task.endDate}</td>
      <td className="p-3 flex justify-center gap-2">
        <Button
          className="w-fit px-3 py-1 text-sm"
          onClick={() => onEdit && onEdit(task._id)}
        >
          <PencilIcon size={16} /> Edit
        </Button>
        <Button
          className="w-fit px-3 py-1 text-sm bg-red-500/80 hover:bg-red-400"
          onClick={() => onDelete && onDelete(task._id)}
        >
          <Trash2 size={16} /> Delete
        </Button>
      </td>
    </motion.tr>
  );
};

export default TaskRow;
