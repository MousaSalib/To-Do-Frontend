import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const verifyAccount = createAsyncThunk(
  "auth/verifyAccount",
  async (payload: { email: string; otp: string }, thunkAPI) => {
    try {
      const { data } = await api.post("/auth/verify-email", payload);
      return data;
    } catch (error: any) {
      if (error.response && error.response.data?.message) {
        return thunkAPI.rejectWithValue(error.response.data.message);
      }
      return thunkAPI.rejectWithValue("OTP verification failed");
    }
  }
);
