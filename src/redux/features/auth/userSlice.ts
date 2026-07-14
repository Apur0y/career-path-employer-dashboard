// src/redux/features/auth/userSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "../../../components/layouts/types";

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
}

const initialState: UserState = {
  user: null,
  isAuthenticated: false,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    clearUser: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
  // Add extra reducers to handle API responses
//   extraReducers: (builder) => {
//     builder
//       .addMatcher(
//         baseUrlApi.endpoints.getCurrentUser.matchFulfilled,
//         (state, { payload }) => {
//           if (payload?.data) {
//             state.user = payload.data;
//             state.isAuthenticated = true;
//           }
//         }
//       )
//       .addMatcher(
//         baseUrlApi.endpoints.signIn.matchFulfilled,
//         (state, { payload }) => {
//           if (payload?.data?.user) {
//             state.user = payload.data.user;
//             state.isAuthenticated = true;
//           }
//         }
//       )
//       .addMatcher(
//         baseUrlApi.endpoints.signUp.matchFulfilled,
//         (state, { payload }) => {
//           if (payload?.data?.user) {
//             state.user = payload.data.user;
//             state.isAuthenticated = true;
//           }
//         }
//       );
//   },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;