import type { AppDispatch } from "@/app/store";
import { selectAuth } from "@/features/auth/authSlice";
import { forgotPasswordThunk } from "@/features/auth/thunks/forgotPasswordThunk";
import {
  type ForgotPasswordForm,
  forgotPasswordSchema,
} from "@/lib/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const useForgotPassword = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { forgotPasswordError, forgotPasswordLoading, forgotPasswordSuccess } =
    useSelector(selectAuth);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordForm) => {
    try {
      await dispatch(
        forgotPasswordThunk({
          email: data.email,
        })
      ).unwrap();
      toast.success("If the email is registered, a reset link has been sent.");
      navigate("/check-email");
    } catch (error: any) {
      toast.error(error || "Request failed. Please try again.");
    }
  };

  return {
    register,
    handleSubmit,
    errors,
    forgotPasswordLoading,
    forgotPasswordError,
    forgotPasswordSuccess,
    onSubmit,
  };
};
