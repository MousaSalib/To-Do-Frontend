import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const resendOTP = createAsyncThunk(
  "auth/resendOTP",
  async (payload: { email: string }, thunkAPI) => {
    try {
      const { data } = await api.post("/auth/resend-otp", payload);
      return data;
    } catch (error: any) {
      if (error.response && error.response.data?.message) {
        return thunkAPI.rejectWithValue(error.response.data.message);
      }
      return thunkAPI.rejectWithValue("Resend OTP failed");
    }
  }
);
