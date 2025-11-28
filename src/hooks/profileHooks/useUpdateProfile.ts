import type { AppDispatch } from "@/app/store";
import { updateUserEmailThunk } from "@/features/userProfile/thunks/updateUserEmailThunk";
import { updateUserNameThunk } from "@/features/userProfile/thunks/updateUserNameThunk";
import { updateUserPasswordThunk } from "@/features/userProfile/thunks/updateUserPasswordThunk";
import { updateUserProfileImageThunk } from "@/features/userProfile/thunks/updateUserProfileImageThunk";
import { verifyUpdatedEmailThunk } from "@/features/userProfile/thunks/verifyUpdatedEmailThunk";
import {
  resetUpdatePasswordState,
  resetUpdateUserEmailState,
  resetUpdateUserNameState,
  resetUpdateUserProfileImageState,
  selectUserProfile,
} from "@/features/userProfile/userProfileSlice";
import {
  updateEmailSchema,
  updateNameSchema,
  updatePasswordSchema,
  updateProfileImageSchema,
  verifyUpdatedEmailSchema,
  type NameForm,
  type EmailForm,
  type PasswordForm,
  type ProfileImageForm,
  type VerifyEmailForm,
} from "@/lib/userProfileSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

type UpdateType =
  | "name"
  | "email"
  | "password"
  | "profileImage"
  | "verifyEmail";

export const useUpdateProfile = <T extends UpdateType>(type: T) => {
  const dispatch = useDispatch<AppDispatch>();
  const profileState = useSelector(selectUserProfile);
  const navigate = useNavigate();

  const schemaMap = {
    name: updateNameSchema,
    email: updateEmailSchema,
    password: updatePasswordSchema,
    profileImage: updateProfileImageSchema,
    verifyEmail: verifyUpdatedEmailSchema,
  } as const;

  const formTypeMap = {
    name: {} as NameForm,
    email: {} as EmailForm,
    password: {} as PasswordForm,
    profileImage: {} as ProfileImageForm,
    verifyEmail: {} as VerifyEmailForm,
  } as const;

  type FormData = (typeof formTypeMap)[T];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schemaMap[type] as any),
  });

  const onSubmit = async (data: FormData) => {
    try {
      switch (type) {
        case "name":
          await dispatch(updateUserNameThunk(data as NameForm)).unwrap();
          toast.success("Name updated successfully");
          dispatch(resetUpdateUserNameState());
          reset();
          return { success: true };

        case "email":
          await dispatch(updateUserEmailThunk(data as EmailForm)).unwrap();
          toast.success("Verification OTP sent to your new email.");
          dispatch(resetUpdateUserEmailState());
          navigate("/profile/verify-updated-email");
          reset();
          return { success: true };

        case "password":
          await dispatch(
            updateUserPasswordThunk(data as PasswordForm)
          ).unwrap();
          toast.success("Password updated successfully");
          dispatch(resetUpdatePasswordState());
          reset();
          return { success: true };

        case "profileImage": {
          const formData = new FormData();
          const files = (data as any).profileImage;

          if (files && files.length > 0) {
            formData.append("profileImage", files[0]);
          } else {
            throw new Error("No file selected");
          }

          await dispatch(updateUserProfileImageThunk(formData)).unwrap();
          toast.success("Profile image updated successfully");
          dispatch(resetUpdateUserProfileImageState());
          reset();
          return { success: true };
        }

        case "verifyEmail":
          await dispatch(
            verifyUpdatedEmailThunk(data as VerifyEmailForm)
          ).unwrap();
          toast.success("New email verified successfully");
          navigate("/profile");
          reset();
          return { success: true };

        default:
          return { success: false };
      }
    } catch (error: any) {
      const errorMsg =
        typeof error === "string"
          ? error
          : error?.message || `Failed to update ${type}`;
      toast.error(errorMsg);
      return { success: false };
    }
  };

  useEffect(() => {
    return () => {
      dispatch(resetUpdateUserNameState());
      dispatch(resetUpdateUserEmailState());
      dispatch(resetUpdatePasswordState());
      dispatch(resetUpdateUserProfileImageState());
    };
  }, [dispatch]);

  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    profileState,
  };
};
