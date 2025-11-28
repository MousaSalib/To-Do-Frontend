import type { Task } from "@/types/auth";

export interface TaskState {
  tasks: Task[];
  createTaskLoading: boolean;
  createTaskError: string | null;
  createTaskSuccess: boolean;
  tasksLoading: boolean;
  tasksError: string | null;
  tasksSuccess: boolean;
  completeTaskLoading: boolean;
  completeTaskError: string | null;
  completeTaskSuccess: boolean;
  updateTaskLoading: boolean;
  updateTaskError: string | null;
  updateTaskSuccess: boolean;
  getSingleTaskLoading: boolean;
  getSingleTaskError: string | null;
  getSingleTaskSuccess: boolean;
  deleteTaskLoading: boolean;
  deleteTaskError: string | null;
  deleteTaskSuccess: boolean;
}
