// redux/store.js
"use client";

import { configureStore } from "@reduxjs/toolkit";
import authSlice from "../redux/authSlice";

export const store = configureStore({
  reducer: {
    auth: authSlice,
  },
});
