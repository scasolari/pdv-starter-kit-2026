import { createSlice } from "@reduxjs/toolkit";

const initialState = null;

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setProfile(_state, action) {
      return action.payload;
    },
    clearProfile() {
      return null;
    },
  },
});

export const { setProfile, clearProfile } = profileSlice.actions;
export default profileSlice.reducer;
