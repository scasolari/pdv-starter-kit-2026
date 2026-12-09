"use client";

import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { makeStore } from "../lib/store.js";
import {
  clearProfile,
  setProfile,
} from "../lib/features/profile/profileSlice.js";

export function StoreProvider({ children, profile }) {
  const [store] = useState(() => makeStore(profile));

  useEffect(() => {
    if (profile) {
      store.dispatch(setProfile(profile));
    } else {
      store.dispatch(clearProfile());
    }
  }, [store, profile]);

  return <Provider store={store}>{children}</Provider>;
}
