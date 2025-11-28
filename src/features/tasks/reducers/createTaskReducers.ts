import { createTaskThunk } from "@/features/tasks/thunks/createTaskThunk";
import type { TaskState } from "@/features/tasks/types/tasks";
import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";

export const createTaskReducers = (
  builder: ActionReducerMapBuilder<TaskState>
) => {
  builder
    .addCase(createTaskThunk.pending, (state) => {
      state.createTaskLoading = true;
      state.createTaskError = null;
      state.createTaskSuccess = false;
    })
    .addCase(createTaskThunk.fulfilled, (state, action) => {
      state.createTaskLoading = false;
      state.createTaskSuccess = true;
      state.tasks.push(action.payload);
    })
    .addCase(createTaskThunk.rejected, (state, action) => {
      state.createTaskLoading = false;
      state.createTaskError = action.payload as string;
      state.createTaskSuccess = false;
    });
};
