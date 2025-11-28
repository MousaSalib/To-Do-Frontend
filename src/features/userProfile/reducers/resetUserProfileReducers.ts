import type { UserProfileState } from "@/features/userProfile/types/userProfileTypes";
import type { CaseReducer } from "@reduxjs/toolkit";

export const resetUserProfileStateReducer: CaseReducer<UserProfileState> = (
  state
) => {
  state.profileLoading = false;
  state.profileError = null;
  state.profileSuccess = false;
  state.profile = null;
};

export const resetUpdateUserNameStateReducer: CaseReducer<UserProfileState> = (
  state
) => {
  state.updateUserNameLoading = false;
  state.updateUserNameError = null;
  state.updateUserNameSuccess = false;
};

export const resetUpdateUserEmailStateReducer: CaseReducer<UserProfileState> = (
  state
) => {
  state.updateUserEmailLoading = false;
  state.updateUserEmailError = null;
  state.updateUserEmailSuccess = false;
};

export const resetVerifyEmailStateReducer: CaseReducer<UserProfileState> = (
  state
) => {
  state.verifyUserEmailLoading = false;
  state.verifyUserEmailError = null;
  state.verifyUserEmailSuccess = false;
};

export const resetUpdateUserPasswordStateReducer: CaseReducer<
  UserProfileState
> = (state) => {
  state.updatePasswordLoading = false;
  state.updatePasswordError = null;
  state.updatePasswordSuccess = false;
};

export const resetUpdateUserProfileImageStateReducer: CaseReducer<
  UserProfileState
> = (state) => {
  state.updateUserProfileImageLoading = false;
  state.updateUserProfileImageError = null;
  state.updateUserProfileImageSuccess = false;
};

export const resetDeleteUserAccountStateReducer: CaseReducer<
  UserProfileState
> = (state) => {
  state.deleteUserAccountLoading = false;
  state.deleteUserAccountError = null;
  state.deleteUserAccountSuccess = false;
};
