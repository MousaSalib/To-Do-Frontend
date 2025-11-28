import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, type SignUpForm } from "@/lib/zodSchemas";
import type { AppDispatch } from "@/app/store";
import { selectAuth } from "@/features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { signUp } from "@/features/auth/thunks/signUpThunk";
import { toast } from "react-toastify";
export const useSignUp = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { signUpLoading, signUpError } = useSelector(selectAuth);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<SignUpForm>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = async (data: SignUpForm & { profileImage?: File }) => {
    try {
      await dispatch(
        signUp({
          name: data.name,
          email: data.email,
          password: data.password,
          profileImage: data.profileImage,
        })
      ).unwrap();
      localStorage.setItem("verifyEmail", data.email);
      toast.success("Sign up successful! Please verify your email.");
      navigate("/verify-account", { state: { email: data.email } });
    } catch (error: any) {
      toast.error(error || "Sign up failed. Please try again.");
      console.error("Sign up failed:", error);
    }
  };

  return {
    register,
    handleSubmit,
    errors,
    setValue,
    signUpLoading,
    signUpError,
    showPassword,
    setShowPassword,
    onSubmit,
  };
};
