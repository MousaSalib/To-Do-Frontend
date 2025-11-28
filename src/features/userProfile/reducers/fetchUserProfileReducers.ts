import { fetchUserProfileThunk } from "@/features/userProfile/thunks/fetchUserProfileThunk";
import type { UserProfileState } from "@/features/userProfile/types/userProfileTypes";
import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";

export const fetchUserProfileReducers = (
  builder: ActionReducerMapBuilder<UserProfileState>
) => {
  builder
    .addCase(fetchUserProfileThunk.pending, (state) => {
      state.profileLoading = true;
      state.profileError = null;
      state.profileSuccess = false;
    })
    .addCase(fetchUserProfileThunk.fulfilled, (state, action) => {
      state.profileLoading = false;
      state.profileError = null;
      state.profileSuccess = true;
      state.profile = action.payload;
    })
    .addCase(fetchUserProfileThunk.rejected, (state, action) => {
      state.profileLoading = false;
      state.profileError = action.payload as string;
      state.profileSuccess = false;
    });
};
