import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const deleteTaskThunk = createAsyncThunk(
  "task/deleteTaskThunk",
  async (taskId: string, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        return thunkAPI.rejectWithValue("User is not authenticated.");
      }

      const { data } = await api.delete(`/todos/${taskId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return data;
    } catch (error: any) {
      if (error.response && error.response.data.message) {
        return thunkAPI.rejectWithValue(error.response.data.message);
      }
      return thunkAPI.rejectWithValue(
        "Something went wrong. Please try again."
      );
    }
  }
);
