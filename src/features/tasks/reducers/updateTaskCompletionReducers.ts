import { updateTaskCompletionThunk } from "@/features/tasks/thunks/updateTaskCompletion";
import type { TaskState } from "@/features/tasks/types/tasks";
import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";

export const updateTaskCompletionReducers = (
  builder: ActionReducerMapBuilder<TaskState>
) => {
  builder
    .addCase(updateTaskCompletionThunk.pending, (state) => {
      state.completeTaskLoading = true;
      state.completeTaskError = null;
      state.completeTaskSuccess = false;
    })
    .addCase(updateTaskCompletionThunk.fulfilled, (state, action) => {
      state.completeTaskLoading = false;
      state.completeTaskSuccess = true;
      const updatedTask = action.payload;
      const index = state.tasks.findIndex(
        (task) => task._id === updatedTask._id
      );
      if (index !== -1) {
        state.tasks[index] = updatedTask;
      }
    })
    .addCase(updateTaskCompletionThunk.rejected, (state, action) => {
      state.completeTaskLoading = false;
      state.completeTaskError = action.payload as string;
      state.completeTaskSuccess = false;
    });
};
