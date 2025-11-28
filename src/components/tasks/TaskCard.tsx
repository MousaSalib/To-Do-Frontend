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

interface TaskCardProps {
  task: Task;
  index: number;
  onEdit?: (taskId: string) => void;
  onDelete?: (taskId: string) => void;
}

const TaskCard = ({ task, index, onEdit, onDelete }: TaskCardProps) => {
  return (
    <motion.div
      key={task._id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="rounded-xl p-4 text-white shadow-md bg-white/5 border border-white/10"
    >
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold text-lg">{task.title}</h3>
      </div>

      <TaskDescription description={task.description} />

      <div className="flex justify-between text-sm mb-3 mt-2">
        <span className="text-green-400 font-bold">
          Start: <span className="opacity-90">{task.startDate}</span>
        </span>
        <span className="text-amber-400 font-bold">
          End: <span className="opacity-90">{task.endDate}</span>
        </span>
      </div>

      <div className="flex justify-end gap-2">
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
      </div>
    </motion.div>
  );
};

export default TaskCard;
