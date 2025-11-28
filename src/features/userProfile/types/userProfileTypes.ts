import type { User } from "@/types/auth";

export interface UserProfileState {
  profile: User | null;
  profileLoading: boolean;
  profileError: string | null;
  profileSuccess: boolean;
  updateUserNameLoading: boolean;
  updateUserNameError: string | null;
  updateUserNameSuccess: boolean;
  updateUserEmailLoading: boolean;
  updateUserEmailError: string | null;
  updateUserEmailSuccess: boolean;
  verifyUserEmailLoading: boolean;
  verifyUserEmailError: string | null;
  verifyUserEmailSuccess: boolean;
  updateUserProfileImageLoading: boolean;
  updateUserProfileImageError: string | null;
  updateUserProfileImageSuccess: boolean;
  updatePasswordLoading: boolean;
  updatePasswordError: string | null;
  updatePasswordSuccess: boolean;
  deleteUserAccountLoading: boolean;
  deleteUserAccountError: string | null;
  deleteUserAccountSuccess: boolean;
}
