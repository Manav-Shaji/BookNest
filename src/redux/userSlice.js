import { createSlice } from "@reduxjs/toolkit";

export const DEMO_ADMIN_EMAIL = "admin@booknest.demo";

function getUserKey(state) {
  return state.currentUser?.email || "guest";
}

const userSlice = createSlice({
  name: "user",
  initialState: {
    users: [],
    currentUser: null,
    wishlistByUser: {},
  },
  reducers: {
    userRegister(state, action) {
      state.users.push({
        ...action.payload,
        role: action.payload.email === DEMO_ADMIN_EMAIL ? "admin" : "user",
      });
    },
    userLogin(state, action) {
      state.currentUser = action.payload;
    },
    userLogout(state) {
      state.currentUser = null;
    },
    wishlistToggled(state, action) {
      const key = getUserKey(state);
      const wishlist = state.wishlistByUser[key] || [];
      state.wishlistByUser[key] = wishlist.includes(action.payload)
        ? wishlist.filter((id) => id !== action.payload)
        : [...wishlist, action.payload];
    },
  },
});

export const {
  userRegister,
  userLogin,
  userLogout,
  wishlistToggled,
} = userSlice.actions;
export default userSlice.reducer;
