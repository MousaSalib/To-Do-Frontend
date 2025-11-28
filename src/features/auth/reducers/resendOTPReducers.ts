import { resendOTP } from "@/features/auth/thunks/resentOTPThunk";
import type { AuthState } from "@/types/auth";
import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";

export const resendOtpReducers = (
  builder: ActionReducerMapBuilder<AuthState>
) => {
  builder
    .addCase(resendOTP.pending, (state) => {
      state.resendLoading = true;
      state.resendError = null;
      state.resendSuccess = false;
    })
    .addCase(resendOTP.fulfilled, (state, action) => {
      state.resendLoading = false;
      state.resendError = null;
      state.resendSuccess = true;
    })
    .addCase(resendOTP.rejected, (state, action) => {
      state.resendLoading = false;
      state.resendError = action.payload as string;
      state.resendSuccess = false;
    });
};
