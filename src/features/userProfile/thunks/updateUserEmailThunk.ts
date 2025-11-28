import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const updateUserEmailThunk = createAsyncThunk(
  "user/updateUserEmailThunk",
  async (payload: { email: string }, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await api.put(
        "/user-profile/update-profile-email",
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
      return thunkAPI.rejectWithValue("Updating user email failed");
    }
  }
);
