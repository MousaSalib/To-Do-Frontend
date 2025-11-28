import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const updateUserProfileImageThunk = createAsyncThunk(
  "user/updateUserProfileImage",
  async (formData: FormData, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await api.put(
        "/user-profile/update-profile-image",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return data;
    } catch (error: any) {
      if (error.response && error.response.data.message) {
        return thunkAPI.rejectWithValue(error.response.data.message);
      }
      return thunkAPI.rejectWithValue("Updating user profile image failed");
    }
  }
);
