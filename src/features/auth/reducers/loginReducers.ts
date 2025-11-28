import { login } from "@/features/auth/thunks/loginThunk";
import type { AuthState } from "@/types/auth";
import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";

export const loginReducers = (builder: ActionReducerMapBuilder<AuthState>) => {
  builder
    .addCase(login.pending, (state) => {
      state.loginLoading = true;
      state.loginError = null;
      state.loginSuccess = false;
    })
    .addCase(login.fulfilled, (state, action) => {
      state.loginLoading = false;
      state.loginError = null;
      state.loginSuccess = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
    })
    .addCase(login.rejected, (state, action) => {
      state.loginLoading = false;
      state.loginError = action.payload as string;
      state.loginSuccess = false;
    });
};
