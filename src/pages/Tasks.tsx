import { useSelector } from "react-redux";
import TasksTable from "@/components/tasks/TasksTable";
import { selectedTasks } from "@/features/tasks/tasksSlice";
import NotFoundTask from "@/components/tasks/NotFoundTask";
import GlobalLoading from "@/components/common/GlobalLoading";
import { useState } from "react";
import EditTaskModal from "@/components/tasks/EditTaskModal";

const Tasks = () => {
  const { tasks, tasksLoading } = useSelector(selectedTasks);
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [openEdit, setOpenEdit] = useState(false);

  if (tasksLoading) return <GlobalLoading />;

  if (!tasks) return <NotFoundTask />;

  const handleEdit = (id: string) => {
    const task = tasks.find((t) => t._id === id);
    if (task) {
      setSelectedTask(task);
      setOpenEdit(true);
    }
  };

  const handleSave = (updatedTask: any) => {
    console.log("Updated task:", updatedTask);
  };

  const handleDelete = (id: string) => {
    console.log("Delete task", id);
  };

  return (
    <div>
      <TasksTable
        tasks={tasks}
        onEdit={handleEdit}
        onDelete={handleDelete}
        className="text-white"
      />

      <EditTaskModal
        open={openEdit}
        onClose={() => setOpenEdit(false)}
        onSave={handleSave}
        task={selectedTask}
      />
    </div>
  );
};

export default Tasks;
