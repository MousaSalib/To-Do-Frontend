import type { AuthState, User } from "@/types/auth";
import { signUp } from "@/features/auth/thunks/signUpThunk";
import type { PayloadAction } from "@reduxjs/toolkit";

export const signUpReducers = (builder: any) => {
  builder
    .addCase(signUp.pending, (state: AuthState) => {
      state.signUpLoading = true;
      state.signUpError = null;
      state.signUpSuccess = false;
    })
    .addCase(
      signUp.fulfilled,
      (
        state: AuthState,
        action: PayloadAction<{ user: User; token: string }>
      ) => {
        state.signUpLoading = false;
        state.signUpSuccess = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        localStorage.setItem("token", action.payload.token);
      }
    )
    .addCase(signUp.rejected, (state: AuthState, action: any) => {
      state.signUpLoading = false;
      state.signUpError = action.payload as string;
      state.signUpSuccess = false;
    });
};
