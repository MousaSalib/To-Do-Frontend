import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const deleteUserAccountThunk = createAsyncThunk(
  "user/deleteUserProfileThunk",
  async (payload: { password: string }, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Unauthorized");

      const { data } = await api.delete("/user-profile/delete-account", {
        data: payload,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return data;
    } catch (error: any) {
      if (error.response && error.response.data.message) {
        return thunkAPI.rejectWithValue(error.response.data.message);
      }
      return thunkAPI.rejectWithValue("An unexpected error occurred.");
    }
  }
);
