import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const signUp = createAsyncThunk(
  "auth/signUp",
  async (
    payload: {
      name: string;
      email: string;
      password: string;
      profileImage?: File;
    },
    thunkAPI
  ) => {
    try {
      const formData = new FormData();
      formData.append("name", payload.name);
      formData.append("email", payload.email);
      formData.append("password", payload.password);

      if (payload.profileImage) {
        formData.append("profileImage", payload.profileImage);
      }

      const { data } = await api.post("/auth/register", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return data;
    } catch (error: any) {
      if (error.response && error.response.data?.message) {
        return thunkAPI.rejectWithValue(error.response.data.message);
      }
      return thunkAPI.rejectWithValue("Sign up failed");
    }
  }
);
