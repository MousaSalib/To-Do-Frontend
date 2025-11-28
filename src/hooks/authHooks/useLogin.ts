import type { AppDispatch } from "@/app/store";
import { resetLoginState, selectAuth } from "@/features/auth/authSlice";
import { login } from "@/features/auth/thunks/loginThunk";
import { fetchUserProfileThunk } from "@/features/userProfile/thunks/fetchUserProfileThunk";
import { loginSchema, type LoginForm } from "@/lib/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const useLogin = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loginLoading, loginError, loginSuccess } = useSelector(selectAuth);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      dispatch(resetLoginState());
      const response = await dispatch(
        login({
          email: data.email,
          password: data.password,
        })
      ).unwrap();

      if (response.token) {
        localStorage.setItem("token", response.token);
        await dispatch(fetchUserProfileThunk());
      }

      toast.success("Login successful!");
      navigate("/tasks");
    } catch (error: any) {
      toast.error(error || "Login failed. Please try again.");
    }
  };
  return {
    register,
    handleSubmit,
    errors,
    loginLoading,
    loginError,
    loginSuccess,
    showPassword,
    setShowPassword,
    onSubmit,
  };
};
