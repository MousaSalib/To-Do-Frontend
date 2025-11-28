import { getAllTasksThunk } from "@/features/tasks/thunks/getAllTasksThunk";
import type { TaskState } from "@/features/tasks/types/tasks";
import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";

export const getAllTasksReducers = (
  builder: ActionReducerMapBuilder<TaskState>
) => {
  builder
    .addCase(getAllTasksThunk.pending, (state) => {
      state.tasksLoading = true;
      state.tasksError = null;
      state.tasksSuccess = false;
    })
    .addCase(getAllTasksThunk.fulfilled, (state, action) => {
      state.tasksLoading = false;
      state.tasks = action.payload;
      state.tasksError = null;
      state.tasksSuccess = true;
    })
    .addCase(getAllTasksThunk.rejected, (state, action) => {
      state.tasksLoading = false;
      state.tasksError = action.payload as string;
      state.tasksSuccess = false;
    });
};
