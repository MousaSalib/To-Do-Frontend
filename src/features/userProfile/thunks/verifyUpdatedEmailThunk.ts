import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const verifyUpdatedEmailThunk = createAsyncThunk(
  "user/verifyUpdatedEmail",
  async (payload: { otp: string }, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await api.put(
        "/user-profile/verify-updated-email",
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return data;
    } catch (error: any) {
      if (error.response && error.response.data.message) {
        return thunkAPI.rejectWithValue(error.response.data.message);
      }
      return thunkAPI.rejectWithValue("Verifying updated email failed");
    }
  }
);
