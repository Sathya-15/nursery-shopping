// src/store.js
import { configureStore } from "@reduxjs/toolkit";
import plantsReducer from "./slices/plantsSlice";
import cartReducer from "./slices/cartSlice";

const store = configureStore({
  reducer: {
    plants: plantsReducer,
    cart: cartReducer,
  },
});

export default store;
