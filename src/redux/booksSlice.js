import { createSlice } from "@reduxjs/toolkit";

const booksSlice = createSlice({
  name: "books",
  initialState: [],
  reducers: {
    booksLoaded(_state, action) {
      return action.payload;
    },
    bookAdded(state, action) {
      state.push({ ...action.payload, id: Date.now() });
    },
    bookUpdated(state, action) {
      const index = state.findIndex((book) => book.id === action.payload.id);
      if (index !== -1 && !state[index].isApiBook) {
        state[index] = action.payload;
      }
    },
    bookDeleted(state, action) {
      const book = state.find((item) => item.id === action.payload);
      if (book?.isApiBook) {
        return state;
      }
      return state.filter((book) => book.id !== action.payload);
    },
    bookStockPurchased(state, action) {
      action.payload.forEach((item) => {
        const book = state.find((catalogBook) => catalogBook.id === item.id);
        if (book) {
          book.stock = Math.max(0, book.stock - item.quantity);
        }
      });
    },
  },
});

export const {
  booksLoaded,
  bookAdded,
  bookUpdated,
  bookDeleted,
  bookStockPurchased,
} =
  booksSlice.actions;
export default booksSlice.reducer;
