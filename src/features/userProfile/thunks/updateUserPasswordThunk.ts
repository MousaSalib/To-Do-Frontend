import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const updateUserPasswordThunk = createAsyncThunk(
  "user/updateUserPasswordThunk",
  async (payload: { oldPassword: string; newPassword: string }, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await api.patch(
        "/user-profile/change-password",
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
      return thunkAPI.rejectWithValue("Updating user password failed");
    }
  }
);
