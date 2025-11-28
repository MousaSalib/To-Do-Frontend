import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const resetPasswordThunk = createAsyncThunk(
  "auth/resetPasswordThunk",
  async (
    payload: {
      resetToken: string;
      newPassword: string;
      confirmPassword: string;
    },
    thunkAPI
  ) => {
    try {
      const { data } = await api.post(
        `/auth/reset-password/${payload.resetToken}`,
        {
          newPassword: payload.newPassword,
          confirmPassword: payload.confirmPassword,
        }
      );
      return data;
    } catch (error: any) {
      if (error.response && error.response.data.message) {
        return thunkAPI.rejectWithValue(error.response.data.message);
      }
      return thunkAPI.rejectWithValue("Reset password failed");
    }
  }
);
