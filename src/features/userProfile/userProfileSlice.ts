import type { RootState } from "@/app/store";
import { deleteUserAccountReducers } from "@/features/userProfile/reducers/deleteUserAccountReducers";
import { fetchUserProfileReducers } from "@/features/userProfile/reducers/fetchUserProfileReducers";
import {
  resetDeleteUserAccountStateReducer,
  resetUpdateUserEmailStateReducer,
  resetUpdateUserNameStateReducer,
  resetUpdateUserPasswordStateReducer,
  resetUpdateUserProfileImageStateReducer,
  resetUserProfileStateReducer,
  resetVerifyEmailStateReducer,
} from "@/features/userProfile/reducers/resetUserProfileReducers";
import { updateUserEmailReducers } from "@/features/userProfile/reducers/updateUserEmailReducers";
import { updateUserNameReducers } from "@/features/userProfile/reducers/updateUserNameReducers";
import { updateUserPasswordReducers } from "@/features/userProfile/reducers/updateUserPasswordReducers";
import { updateUserProfileImageReducers } from "@/features/userProfile/reducers/updateUserProfileImageReducers";
import { verifyUpdatedEmailReducers } from "@/features/userProfile/reducers/verifyUpdatedEmailReducers";
import {
  deleteUserAccountInitialState,
  fetchUserProfileInitialState,
  updateUserEmailInitialState,
  updateUserNameInitialState,
  updateUserPasswordInitialState,
  updateUserProfileImage,
  verifyUserEmailInitialState,
} from "@/features/userProfile/state/userProfileInitialState";
import type { UserProfileState } from "@/features/userProfile/types/userProfileTypes";
import { createSlice } from "@reduxjs/toolkit";

const initialState: UserProfileState = {
  profile: null,
  ...fetchUserProfileInitialState,
  ...updateUserNameInitialState,
  ...updateUserEmailInitialState,
  ...verifyUserEmailInitialState,
  ...updateUserProfileImage,
  ...updateUserPasswordInitialState,
  ...deleteUserAccountInitialState,
};

const userProfileSlice = createSlice({
  name: "userProfile",
  initialState,
  reducers: {
    resetUserProfileState: resetUserProfileStateReducer,
    resetUpdateUserNameState: resetUpdateUserNameStateReducer,
    resetUpdateUserEmailState: resetUpdateUserEmailStateReducer,
    resetVerifyEmailState: resetVerifyEmailStateReducer,
    resetUpdatePasswordState: resetUpdateUserPasswordStateReducer,
    resetUpdateUserProfileImageState: resetUpdateUserProfileImageStateReducer,
    resetDeleteUserAccountState: resetDeleteUserAccountStateReducer,
  },
  extraReducers: (builder) => {
    fetchUserProfileReducers(builder);
    updateUserNameReducers(builder);
    updateUserEmailReducers(builder);
    verifyUpdatedEmailReducers(builder);
    updateUserProfileImageReducers(builder);
    updateUserPasswordReducers(builder);
    deleteUserAccountReducers(builder);
  },
});

export const {
  resetUserProfileState,
  resetUpdateUserNameState,
  resetUpdateUserEmailState,
  resetVerifyEmailState,
  resetUpdatePasswordState,
  resetUpdateUserProfileImageState,
} = userProfileSlice.actions;
export const selectUserProfile = (state: RootState) => state.userProfile;
export default userProfileSlice.reducer;
