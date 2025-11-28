import type { AppDispatch } from "@/app/store";
import { selectAuth } from "@/features/auth/authSlice";
import { resetPasswordThunk } from "@/features/auth/thunks/resetPasswordThunk";
import { resetPasswordSchema, type ResetPasswordForm } from "@/lib/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

export const useResetPassword = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { resetPasswordLoading, resetPasswordError, resetPasswordSuccess } = useSelector(selectAuth);
  const navigate = useNavigate();
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { token } = useParams<{ token: string }>();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordForm>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data: ResetPasswordForm) => {
    try {
      if (!token) {
        toast.error("Invalid or missing token");
        return;
      }

      await dispatch(
        resetPasswordThunk({
          resetToken: token,
          newPassword: data.newPassword,
          confirmPassword: data.confirmPassword,
        })
      ).unwrap();

      toast.success("Password reset successful");
      navigate("/login");
    } catch (error: any) {
      toast.error(error || "Failed to reset password");
    }
  };

  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    resetPasswordLoading,
    resetPasswordError,
    resetPasswordSuccess,
    showNewPassword,
    setShowNewPassword,
    showConfirmPassword,
    setShowConfirmPassword,
  };
};
