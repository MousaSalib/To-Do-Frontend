import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const forgotPasswordThunk = createAsyncThunk(
  "auth/forgotPasswordThunk",
  async (payload: { email: string }, thunkAPI) => {
    try {
      const { data } = await api.post("/auth/forgot-password", payload);
      return data;
    } catch (error: any) {
      if (error.response && error.response.data.message) {
        return thunkAPI.rejectWithValue(error.response.data.message);
      }
      return thunkAPI.rejectWithValue("Forgot password failed");
    }
  }
);
