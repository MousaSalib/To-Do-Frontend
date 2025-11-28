import { updateUserProfileImageThunk } from "@/features/userProfile/thunks/updateUserProfileImageThunk";
import type { UserProfileState } from "@/features/userProfile/types/userProfileTypes";
import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";

export const updateUserProfileImageReducers = (
  builder: ActionReducerMapBuilder<UserProfileState>
) => {
  builder
    .addCase(updateUserProfileImageThunk.pending, (state) => {
      state.updateUserProfileImageLoading = true;
      state.updateUserProfileImageError = null;
      state.updateUserProfileImageSuccess = false;
    })
    .addCase(updateUserProfileImageThunk.fulfilled, (state, action) => {
      state.updateUserProfileImageLoading = false;
      state.updateUserProfileImageError = null;
      state.updateUserProfileImageSuccess = true;
      if (state.profile) {
        state.profile.profileImage = action.payload.profileImage;
      }
    })
    .addCase(updateUserProfileImageThunk.rejected, (state, action) => {
      state.updateUserProfileImageLoading = false;
      state.updateUserProfileImageError = action.payload as string;
      state.updateUserProfileImageSuccess = false;
    });
};
