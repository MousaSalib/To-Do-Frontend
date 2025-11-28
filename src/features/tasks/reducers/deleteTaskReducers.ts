import { deleteTaskThunk } from "@/features/tasks/thunks/deleteTaskThunk";
import type { TaskState } from "@/features/tasks/types/tasks";
import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";

export const deleteTaskReducers = (
  builder: ActionReducerMapBuilder<TaskState>
) => {
  builder
    .addCase(deleteTaskThunk.pending, (state) => {
      state.deleteTaskLoading = true;
      state.deleteTaskError = null;
      state.deleteTaskSuccess = false;
    })
    .addCase(deleteTaskThunk.fulfilled, (state) => {
      state.deleteTaskLoading = false;
      state.deleteTaskSuccess = true;
      state.deleteTaskError = null;
    })
    .addCase(deleteTaskThunk.rejected, (state, action) => {
      state.deleteTaskLoading = false;
      state.deleteTaskError = action.payload as string;
      state.deleteTaskSuccess = false;
    });
};
