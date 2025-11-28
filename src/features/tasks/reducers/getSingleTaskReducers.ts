import { getSingleTaskThunk } from "@/features/tasks/thunks/getSingleTaskThunk";
import type { TaskState } from "@/features/tasks/types/tasks";
import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";

export const getSingleTaskReducers = (
  builder: ActionReducerMapBuilder<TaskState>
) => {
  builder
    .addCase(getSingleTaskThunk.pending, (state) => {
      state.getSingleTaskLoading = true;
      state.getSingleTaskError = null;
      state.getSingleTaskSuccess = false;
    })
    .addCase(getSingleTaskThunk.fulfilled, (state) => {
      state.getSingleTaskLoading = false;
      state.getSingleTaskSuccess = true;
      state.getSingleTaskError = null;
    })
    .addCase(getSingleTaskThunk.rejected, (state, action) => {
      state.getSingleTaskLoading = false;
      state.getSingleTaskError = action.payload as string;
      state.getSingleTaskSuccess = false;
    });
};
