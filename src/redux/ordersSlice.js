import { createSlice } from "@reduxjs/toolkit";

const ORDERS_STORAGE_KEY = "booknest-orders";

function loadOrders() {
  try {
    const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!savedOrders) {
      return [];
    }
    const parsedOrders = JSON.parse(savedOrders);
    return Array.isArray(parsedOrders) ? parsedOrders : [];
  } catch {
    return [];
  }
}

const ordersSlice = createSlice({
  name: "orders",
  initialState: loadOrders(),
  reducers: {
    orderPlaced(state, action) {
      state.push(action.payload);
    },
  },
});

export const { orderPlaced } = ordersSlice.actions;
export default ordersSlice.reducer;
