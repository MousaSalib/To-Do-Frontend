import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

interface CreateTaskPayload {
  title: string;
  description?: string;
  startDate?: string;
  dueDate?: string;
}

export const createTaskThunk = createAsyncThunk(
  "task/createTaskThunk",
  async (payload: CreateTaskPayload, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        return thunkAPI.rejectWithValue("User is not authenticated.");
      }

      const { data } = await api.post("/todos", payload, {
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
        "Something went wrong. Please try again later."
      );
    }
  }
);
