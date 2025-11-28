import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "@/app/store";
import { signUpReducers } from "@/features/auth/reducers/signUpReducers";
import { verifyAccountReducers } from "@/features/auth/reducers/verifyAccountReducers";
import type { AuthState } from "@/types/auth";
import { resendOtpReducers } from "@/features/auth/reducers/resendOTPReducers";
import { signUpInitialState } from "@/features/auth/state/signUpInitialState";
import { verifyInitialState } from "@/features/auth/state/verifyInitialState";
import { resendInitialState } from "@/features/auth/state/resendInitialState";
import { loginInitialState } from "@/features/auth/state/loginInitialState";
import { loginReducers } from "@/features/auth/reducers/loginReducers";
import { forgotPasswordInitialState } from "@/features/auth/state/forgotPasswordInitialState";
import { forgotPasswordReducers } from "@/features/auth/reducers/forgotPasswordReducers";
import { resetPasswordInitialState } from "@/features/auth/state/resetPasswordInitialState";
import { resetPasswordReducers } from "@/features/auth/reducers/resetPasswordReducers";

const storedToken = localStorage.getItem("token");
const initialState: AuthState = {
  user: null,
  token: storedToken || null,
  ...signUpInitialState,
  ...verifyInitialState,
  ...resendInitialState,
  ...loginInitialState,
  ...forgotPasswordInitialState,
  ...resetPasswordInitialState,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
    },
    setToken: (state, action) => {
      state.token = action.payload;
    },
    resetVerifyState: (state) => {
      state.verifyLoading = false;
      state.verifyError = null;
      state.verifySuccess = false;
    },
    resetLoginState: (state) => {
      state.loginLoading = false;
      state.loginError = null;
      state.loginSuccess = false;
    },
  },
  extraReducers: (builder) => {
    signUpReducers(builder);
    verifyAccountReducers(builder);
    resendOtpReducers(builder);
    loginReducers(builder);
    forgotPasswordReducers(builder);
    resetPasswordReducers(builder);
  },
});

export const { logout, setToken, resetVerifyState, resetLoginState } =
  authSlice.actions;
export const selectAuth = (state: RootState) => state.auth;
export default authSlice.reducer;
