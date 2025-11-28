import { forgotPasswordThunk } from "@/features/auth/thunks/forgotPasswordThunk";
import type { AuthState } from "@/types/auth";
import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";

export const forgotPasswordReducers = (
  builder: ActionReducerMapBuilder<AuthState>
) => {
  builder
    .addCase(forgotPasswordThunk.pending, (state) => {
      state.forgotPasswordLoading = true;
      state.forgotPasswordError = null;
      state.forgotPasswordSuccess = false;
    })
    .addCase(forgotPasswordThunk.fulfilled, (state) => {
      state.forgotPasswordLoading = false;
      state.forgotPasswordError = null;
      state.forgotPasswordSuccess = true;
    })
    .addCase(forgotPasswordThunk.rejected, (state, action) => {
      state.forgotPasswordLoading = false;
      state.forgotPasswordError = action.payload as string;
      state.forgotPasswordSuccess = false;
    });
};
