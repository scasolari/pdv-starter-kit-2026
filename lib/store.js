import { configureStore } from "@reduxjs/toolkit";
import profileReducer from "./features/profile/profileSlice.js";

export function makeStore(profile = null) {
  return configureStore({
    reducer: {
      profile: profileReducer,
    },
    preloadedState: {
      profile,
    },
  });
}
