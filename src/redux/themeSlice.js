import { createSlice } from "@reduxjs/toolkit";

function getInitialTheme() {
  try {
    return localStorage.getItem("booknest-theme") === "dark" ? "dark" : "light";
  } catch (error) {
    console.error("Could not read the saved BookNest theme.", error);
    return "light";
  }
}

const themeSlice = createSlice({
  name: "theme",
  initialState: { mode: getInitialTheme() },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === "light" ? "dark" : "light";
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
