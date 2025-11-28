import type { AppDispatch } from "@/app/store";
import { selectAuth } from "@/features/auth/authSlice";
import { verifyAccount } from "@/features/auth/thunks/verifyAccountThunk";
import { otpSchema, type OtpForm } from "@/lib/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

export const useVerifyAccount = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector(selectAuth);
  const [success, setSuccess] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<OtpForm>({
    resolver: zodResolver(otpSchema),
  });

  const onSubmit = async (otpValue: string) => {
    try {
      await dispatch(
        verifyAccount({
          email,
          otp: otpValue,
        })
      ).unwrap();
      setSuccess(true);
      navigate("/tasks");
    } catch (error) {
      console.error("OTP verification failed:", error);
    }
  };

  return {
    register,
    handleSubmit,
    errors,
    loading,
    error,
    success,
    onSubmit,
  };
};
