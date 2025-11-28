import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getSingleTaskThunk = createAsyncThunk(
  "task/getSingleTaskThunk",
  async (taskId: string, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        return thunkAPI.rejectWithValue("No token found");
      }

      const { data } = await api.get(`/todos/${taskId}`, {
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
        "Something went wrong, please try again later"
      );
    }
  }
);
