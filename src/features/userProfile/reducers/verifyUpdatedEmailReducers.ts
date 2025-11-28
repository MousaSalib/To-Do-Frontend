import { verifyUpdatedEmailThunk } from "@/features/userProfile/thunks/verifyUpdatedEmailThunk";
import type { UserProfileState } from "@/features/userProfile/types/userProfileTypes";
import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";

export const verifyUpdatedEmailReducers = (
  builder: ActionReducerMapBuilder<UserProfileState>
) => {
  builder
    .addCase(verifyUpdatedEmailThunk.pending, (state) => {
      state.verifyUserEmailLoading = true;
      state.verifyUserEmailError = null;
      state.verifyUserEmailSuccess = false;
    })
    .addCase(verifyUpdatedEmailThunk.fulfilled, (state, action) => {
      state.verifyUserEmailLoading = false;
      state.verifyUserEmailError = null;
      state.verifyUserEmailSuccess = true;

      if (state.profile) {
        state.profile.email = action.payload.email;
      }
    })
    .addCase(verifyUpdatedEmailThunk.rejected, (state, action) => {
      state.verifyUserEmailLoading = false;
      state.verifyUserEmailError = action.payload as string;
      state.verifyUserEmailSuccess = false;
    });
};
