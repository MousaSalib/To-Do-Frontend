import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { deleteUserAccountThunk } from "@/features/userProfile/thunks/deleteUserAccountThunk";
import { selectUserProfile } from "@/features/userProfile/userProfileSlice";
import type { AppDispatch } from "@/app/store";

export const useDeleteAccount = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { deleteUserAccountLoading } = useSelector(selectUserProfile);

  const [password, setPassword] = useState("");
  const [confirmText, setConfirmText] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleDeleteAccount = async () => {
    if (confirmText.trim().toLowerCase() !== "delete my account") {
      toast.error('You must type "delete my account" to confirm.');
      return;
    }

    if (!password) {
      toast.error("Please provide your password.");
      return;
    }

    try {
      await dispatch(deleteUserAccountThunk({ password })).unwrap();
      toast.success("Account deleted successfully.");
      localStorage.removeItem("token");
      window.location.href = "/";
    } catch (err: any) {
      const msg =
        (typeof err === "string" && err) ||
        err?.message ||
        "Failed to delete account.";
      toast.error(msg);
    }
  };

  return {
    password,
    setPassword,
    confirmText,
    setConfirmText,
    showPassword,
    setShowPassword,
    handleDeleteAccount,
    deleteUserAccountLoading,
  };
};
