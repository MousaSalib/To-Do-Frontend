import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getAllTasksThunk = createAsyncThunk(
  "task/getAllTasksThunk",
  async (_, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await api.get(`/todos`, {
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
