import type { AppDispatch } from "@/app/store";
import { setToken } from "@/features/auth/authSlice";
import { fetchUserProfileThunk } from "@/features/userProfile/thunks/fetchUserProfileThunk";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

export const useAuthInit = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      dispatch(setToken(token));
      dispatch(fetchUserProfileThunk());
    }
  }, [dispatch]);
};
