import { useState, useEffect } from "react";
import Button from "@/components/actions/Button";
import Modal from "@/components/Modal";
import Input from "@/components/Input";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "@/app/store";
import { selectedTasks } from "@/features/tasks/tasksSlice";
import { updateTaskThunk } from "@/features/tasks/thunks/updateTaskThunk";
import { Loader2 } from "lucide-react";
import { toast } from "react-toastify";

interface EditTaskModalProps {
  open: boolean;
  onClose: () => void;
  onSave?: (updatedTask: {
    id: string;
    title: string;
    description: string;
    startDate: string;
    endDate: string;
  }) => void;
  task?: {
    id: string;
    title: string;
    description: string;
    startDate: string;
    endDate: string;
  };
}

const EditTaskModal = ({ open, onClose, task }: EditTaskModalProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { updateTaskLoading, updateTaskSuccess, updateTaskError } =
    useSelector(selectedTasks);

  const [formData, setFormData] = useState({
    id: "",
    title: "",
    description: "",
    startDate: "",
    endDate: "",
  });

  // ✅ تحميل بيانات المهمة الحالية عند الفتح
  useEffect(() => {
    if (task) setFormData(task);
  }, [task]);

  // ✅ تحديث الحقول
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ عند الحفظ
  const handleSubmit = async () => {
    await dispatch(updateTaskThunk(formData));
  };

  // ✅ راقب حالة النجاح أو الخطأ بعد الـ dispatch
  useEffect(() => {
    if (updateTaskSuccess) {
      toast.success(updateTaskSuccess);
      onClose();
    }
    if (updateTaskError) {
      toast.error(updateTaskError);
    }
  }, [updateTaskSuccess, updateTaskError]);

  // ✅ لتسهيل تمرير الـ register
  const createRegister = (name: keyof typeof formData) => ({
    name,
    value: formData[name],
    onChange: handleChange,
  });

  return (
    <Modal
      isOpen={open}
      onClose={onClose}
      title="Edit Task"
      maxWidth="max-w-md"
    >
      <div className="text-white">
        <Input
          label="Title"
          name="title"
          placeholder="Enter task title"
          register={createRegister("title")}
        />

        <div className="flex flex-col mb-4">
          <label htmlFor="description" className="mb-1 font-medium text-white">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            placeholder="Enter task description"
            value={formData.description}
            onChange={handleChange}
            className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2
              bg-transparent text-white placeholder-gray-300
              border-white/30 focus:ring-blue-400 min-h-[100px]"
          />
        </div>

        <Input
          label="Start Date"
          name="startDate"
          type="date"
          register={createRegister("startDate")}
          className="[&::-webkit-calendar-picker-indicator]:invert"
        />

        <Input
          label="End Date"
          name="endDate"
          type="date"
          register={createRegister("endDate")}
          className="[&::-webkit-calendar-picker-indicator]:invert"
        />

        <div className="flex justify-end gap-3 mt-6">
          <Button
            className="bg-gray-500/70 hover:bg-gray-500"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={updateTaskLoading}>
            {updateTaskLoading ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              "Save"
            )}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default EditTaskModal;
