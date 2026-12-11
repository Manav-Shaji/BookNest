import { createSlice } from "@reduxjs/toolkit";
import starterBooks from "../data/books.js";

const booksSlice = createSlice({
  name: "books",
  initialState: starterBooks,
  reducers: {
    bookAdded(state, action) {
      state.push({ ...action.payload, id: Math.max(Date.now(), ...state.map((book) => book.id + 1)) });
    },
    bookUpdated(state, action) {
      const index = state.findIndex((book) => book.id === action.payload.id);
      if (index !== -1) state[index] = action.payload;
    },
    bookDeleted(state, action) {
      return state.filter((book) => book.id !== action.payload);
    },
  },
});

export const { bookAdded, bookUpdated, bookDeleted } = booksSlice.actions;
export default booksSlice.reducer;
