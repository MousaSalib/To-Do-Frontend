import { deleteUserAccountThunk } from "@/features/userProfile/thunks/deleteUserAccountThunk";
import type { UserProfileState } from "@/features/userProfile/types/userProfileTypes";
import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";

export const deleteUserAccountReducers = (
  builder: ActionReducerMapBuilder<UserProfileState>
) => {
  builder
    .addCase(deleteUserAccountThunk.pending, (state) => {
      state.deleteUserAccountLoading = true;
      state.deleteUserAccountError = null;
      state.deleteUserAccountSuccess = false;
    })
    .addCase(deleteUserAccountThunk.fulfilled, (state) => {
      state.deleteUserAccountLoading = false;
      state.deleteUserAccountError = null;
      state.deleteUserAccountSuccess = true;
    })
    .addCase(deleteUserAccountThunk.rejected, (state, action) => {
      state.deleteUserAccountLoading = false;
      state.deleteUserAccountError = action.payload as string;
      state.deleteUserAccountSuccess = false;
    });
};
