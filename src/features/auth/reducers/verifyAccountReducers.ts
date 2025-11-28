import type { AuthState } from "@/types/auth";
import { verifyAccount } from "@/features/auth/thunks/verifyAccountThunk";

export const verifyAccountReducers = (builder: any) => {
  builder
    .addCase(verifyAccount.pending, (state: AuthState) => {
      state.verifyLoading = true;
      state.verifyError = null;
      state.verifySuccess = false;
    })
    .addCase(verifyAccount.fulfilled, (state: AuthState, action: any) => {
      state.verifyLoading = false;
      state.verifySuccess = true;
      if (action.payload.user) {
        state.user = action.payload.user;
      }
      if (action.payload.token) {
        state.token = action.payload.token;
        localStorage.setItem("token", action.payload.token);
      }
    })
    .addCase(verifyAccount.rejected, (state: AuthState, action: any) => {
      state.verifyLoading = false;
      state.verifyError = action.payload as string;
      state.verifySuccess = false;
    });
};
