import type { TaskState } from "@/features/tasks/types/tasks";
import type { CaseReducer } from "@reduxjs/toolkit";


export const resetCreateTaskStateReducer: CaseReducer<TaskState> = (state) => {
  state.createTaskLoading = false;
  state.createTaskError = null;
  state.createTaskSuccess = false;
}

export const resetTasksStateReducer: CaseReducer<TaskState> = (state) => {
  state.tasks = [];
  state.tasksLoading = false;
  state.tasksError = null;
  state.tasksSuccess = false;
};

export const resetTaskCompletionStateReducer: CaseReducer<TaskState> = (state) => {
  state.completeTaskLoading = false;
  state.completeTaskError = null;
  state.completeTaskSuccess = false;
}

export const resetUpdateTaskStateReducer: CaseReducer<TaskState> = (state) => {
  state.updateTaskLoading = false;
  state.updateTaskError = null;
  state.updateTaskSuccess = false;
}

export const resetGetSingleTaskStateReducer: CaseReducer<TaskState> = (state) => {
  state.getSingleTaskLoading = false;
  state.getSingleTaskError = null;
  state.getSingleTaskSuccess = false;
}

export const resetDeleteTaskStateReducer: CaseReducer<TaskState> = (state) => {
  state.deleteTaskLoading = false;
  state.deleteTaskError = null;
  state.deleteTaskSuccess = false;
}