import { updateUserPasswordThunk } from "@/features/userProfile/thunks/updateUserPasswordThunk";
import type { UserProfileState } from "@/features/userProfile/types/userProfileTypes";
import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";

export const updateUserPasswordReducers = (
  builder: ActionReducerMapBuilder<UserProfileState>
) => {
  builder
    .addCase(updateUserPasswordThunk.pending, (state) => {
      state.updatePasswordLoading = true;
      state.updatePasswordError = null;
      state.updatePasswordSuccess = false;
    })
    .addCase(updateUserPasswordThunk.fulfilled, (state) => {
      state.updatePasswordLoading = false;
      state.updatePasswordError = null;
      state.updatePasswordSuccess = true;
    })
    .addCase(updateUserPasswordThunk.rejected, (state, action) => {
      state.updatePasswordLoading = false;
      state.updatePasswordError = action.payload as string;
      state.updatePasswordSuccess = false;
    });
};
