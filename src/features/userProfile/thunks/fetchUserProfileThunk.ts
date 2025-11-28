import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchUserProfileThunk = createAsyncThunk(
  "auth/fetchUserProfile",
  async (_, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await api.get("/user-profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return data.user;
    } catch (error: any) {
      if (error.response && error.response.data.message) {
        return thunkAPI.rejectWithValue(error.response.data.message);
      }
      return thunkAPI.rejectWithValue("Fetching user profile failed");
    }
  }
);
