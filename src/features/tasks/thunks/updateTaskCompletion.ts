import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const updateTaskCompletionThunk = createAsyncThunk(
  "tasks/updateCompletion",
  async (taskId: string, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Unauthorized: No token found");

      const { data } = await api.patch(
        `/todos/complete/${taskId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return data;
    } catch (error: any) {
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        return thunkAPI.rejectWithValue(error.response.data.message);
      }
      return thunkAPI.rejectWithValue(
        "Failed to update task completion status"
      );
    }
  }
);
