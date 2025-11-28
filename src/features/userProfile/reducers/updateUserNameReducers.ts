import { updateUserNameThunk } from "@/features/userProfile/thunks/updateUserNameThunk";
import type { UserProfileState } from "@/features/userProfile/types/userProfileTypes";
import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";

export const updateUserNameReducers = (
  builder: ActionReducerMapBuilder<UserProfileState>
) => {
  builder
    .addCase(updateUserNameThunk.pending, (state) => {
      state.updateUserNameLoading = true;
      state.updateUserNameError = null;
      state.updateUserNameSuccess = false;
    })
    .addCase(updateUserNameThunk.fulfilled, (state, action) => {
      state.updateUserNameLoading = false;
      state.updateUserNameError = null;
      state.updateUserNameSuccess = true;

      if (state.profile) {
        state.profile = {
          ...state.profile,
          ...action.payload.user,
        };
      }
    })
    .addCase(updateUserNameThunk.rejected, (state, action) => {
      state.updateUserNameLoading = false;
      state.updateUserNameError = action.payload as string;
      state.updateUserNameSuccess = false;
    });
};
