import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User {
  uid: string;
  email: string;
  role: string;
}

const initialState: User = {
  uid: "",
  email: "",
  role: "User",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (
      state: User,
      action: PayloadAction<{ uid: string; email: string }>,
    ) => {
      state.uid = action.payload.uid;
      state.email = action.payload.email;
    },
    clearUser: (state: User) => {
      state.uid = "";
      state.email = "";
    },
  },
});

export const { setUser, clearUser } = authSlice.actions;
export default authSlice.reducer;
