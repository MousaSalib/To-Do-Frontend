import { updateTaskThunk } from "@/features/tasks/thunks/updateTaskThunk";
import type { TaskState } from "@/features/tasks/types/tasks";
import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";

export const updateTaskReducers = (
  builder: ActionReducerMapBuilder<TaskState>
) => {
  builder
    .addCase(updateTaskThunk.pending, (state) => {
      state.updateTaskLoading = true;
      state.updateTaskError = null;
      state.updateTaskSuccess = false;
    })
    .addCase(updateTaskThunk.fulfilled, (state) => {
      state.updateTaskLoading = false;
      state.updateTaskError = null;
      state.updateTaskSuccess = true;
    })
    .addCase(updateTaskThunk.rejected, (state, action) => {
      state.updateTaskLoading = false;
      state.updateTaskError = action.payload as string;
      state.updateTaskSuccess = false;
    });
};
