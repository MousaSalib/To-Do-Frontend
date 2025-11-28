import type { RootState } from "@/app/store";
import { createTaskReducers } from "@/features/tasks/reducers/createTaskReducers";
import { deleteTaskReducers } from "@/features/tasks/reducers/deleteTaskReducers";
import { getAllTasksReducers } from "@/features/tasks/reducers/getAllTasksReducers";
import { getSingleTaskReducers } from "@/features/tasks/reducers/getSingleTaskReducers";
import {
  resetCreateTaskStateReducer,
  resetDeleteTaskStateReducer,
  resetGetSingleTaskStateReducer,
  resetTasksStateReducer,
  resetUpdateTaskStateReducer,
} from "@/features/tasks/reducers/resetTasksReducers";
import { updateTaskCompletionReducers } from "@/features/tasks/reducers/updateTaskCompletionReducers";
import { updateTaskReducers } from "@/features/tasks/reducers/updateTaskReducers";
import { createTaskInitialState } from "@/features/tasks/state/createTaskInitialState";
import { deleteTaskInitialState } from "@/features/tasks/state/deleteTaskInitialState";
import { getAllTasksInitialState } from "@/features/tasks/state/getAllTasksInitialState";
import { getSingleTaskInitialState } from "@/features/tasks/state/getSingleTaskInitialState";
import { updateTaskCompletionInitialState } from "@/features/tasks/state/updateTaskCompletionInitialState";
import { updateTaskInitialState } from "@/features/tasks/state/updateTaskInitialState";
import type { TaskState } from "@/features/tasks/types/tasks";
import { createSlice } from "@reduxjs/toolkit";

const initialState: TaskState = {
  tasks: [],
  ...createTaskInitialState,
  ...getAllTasksInitialState,
  ...getSingleTaskInitialState,
  ...updateTaskCompletionInitialState,
  ...updateTaskInitialState,
  ...deleteTaskInitialState,
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    resetCreateTaskState: resetCreateTaskStateReducer,
    resetTasksState: resetTasksStateReducer,
    resetGetSingleTaskState: resetGetSingleTaskStateReducer,
    resetUpdateTaskCompletionState: resetTasksStateReducer,
    resetUpdateTaskState: resetUpdateTaskStateReducer,
    resetDeleteTaskState: resetDeleteTaskStateReducer,
  },
  extraReducers: (builder) => {
    createTaskReducers(builder);
    getAllTasksReducers(builder);
    getSingleTaskReducers(builder);
    updateTaskCompletionReducers(builder);
    updateTaskReducers(builder);
    deleteTaskReducers(builder);
  },
});

export const {
  resetCreateTaskState,
  resetTasksState,
  resetGetSingleTaskState,
  resetUpdateTaskState,
  resetUpdateTaskCompletionState,
  resetDeleteTaskState,
} = tasksSlice.actions;
export const selectedTasks = (state: RootState) => state.tasks;
export default tasksSlice.reducer;
