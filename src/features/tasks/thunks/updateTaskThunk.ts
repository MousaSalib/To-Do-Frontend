import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

interface UpdateTaskPayload {
  id: string;
  title?: string;
  description?: string;
  startDate?: string;
  endDate?: string;
}

export const updateTaskThunk = createAsyncThunk(
  "task/updateTaskThunk",
  async (payload: UpdateTaskPayload, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await api.put(
        `/todos/${payload.id}`,
        {
          title: payload.title,
          description: payload.description,
          startDate: payload.startDate,
          endDate: payload.endDate,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return data;
    } catch (error: any) {
      if (error.reseponse && error.response.data.message) {
        return thunkAPI.rejectWithValue(error.response.data.message);
      }
      return thunkAPI.rejectWithValue(
        "Something went wrong. Please try again later."
      );
    }
  }
);
