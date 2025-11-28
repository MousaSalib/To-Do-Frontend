import { updateUserEmailThunk } from "@/features/userProfile/thunks/updateUserEmailThunk";
import type { UserProfileState } from "@/features/userProfile/types/userProfileTypes";
import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";

export const updateUserEmailReducers = (
  builder: ActionReducerMapBuilder<UserProfileState>
) => {
  builder
    .addCase(updateUserEmailThunk.pending, (state) => {
      state.updateUserEmailLoading = true;
      state.updateUserEmailError = null;
      state.updateUserEmailSuccess = false;
    })
    .addCase(updateUserEmailThunk.fulfilled, (state) => {
      state.updateUserEmailLoading = false;
      state.updateUserEmailError = null;
      state.updateUserEmailSuccess = true;
    })
    .addCase(updateUserEmailThunk.rejected, (state, action) => {
      state.updateUserEmailLoading = false;
      state.updateUserEmailError = action.payload as string;
      state.updateUserEmailSuccess = false;
    });
};
