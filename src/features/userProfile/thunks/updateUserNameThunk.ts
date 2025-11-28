import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const updateUserNameThunk = createAsyncThunk(
  "user/updateUserName",
  async (payload: { name: string }, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await api.put("user-profile/update-profile", payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return data;
    } catch (error: any) {
      if (error.response && error.response.data.message) {
        return thunkAPI.rejectWithValue(error.response.data.message);
      }
      return thunkAPI.rejectWithValue("Updating user name failed");
    }
  }
);
