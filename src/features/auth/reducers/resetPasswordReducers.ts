import { resetPasswordThunk } from "@/features/auth/thunks/resetPasswordThunk";
import type { AuthState } from "@/types/auth";
import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";

export const resetPasswordReducers = (
  builder: ActionReducerMapBuilder<AuthState>
) => {
  builder
    .addCase(resetPasswordThunk.pending, (state) => {
      state.resetPasswordLoading = true;
      state.resetPasswordError = null;
      state.resetPasswordSuccess = false;
    })
    .addCase(resetPasswordThunk.fulfilled, (state) => {
      state.resetPasswordLoading = false;
      state.resetPasswordError = null;
      state.resetPasswordSuccess = true;
    })
    .addCase(resetPasswordThunk.rejected, (state, action) => {
      state.resetPasswordLoading = false;
      state.resetPasswordError = action.payload as string;
      state.resetPasswordSuccess = false;
    });
};
