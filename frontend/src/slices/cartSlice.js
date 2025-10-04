import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api";

// Fetch cart items
export const fetchCart = createAsyncThunk("cart/fetchCart", async () => {
  const res = await api.get("/cart");
  return res.data;
});

// Add item to cart
export const addToCart = createAsyncThunk("cart/addToCart", async (plantId) => {
  const res = await api.post("/cart", { plantId, quantity: 1 });
  return res.data;
});

// Update quantity
export const updateCartItem = createAsyncThunk("cart/updateCartItem", async ({ id, quantity }) => {
  const res = await api.put(`/cart/${id}`, { quantity });
  return res.data;
});

// Delete item
export const deleteCartItem = createAsyncThunk("cart/deleteCartItem", async (id) => {
  await api.delete(`/cart/${id}`);
  return id;
});

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    status: "idle",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        const index = state.items.findIndex(i => i._id === action.payload._id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(deleteCartItem.fulfilled, (state, action) => {
        state.items = state.items.filter(i => i._id !== action.payload);
      });
  },
});

export default cartSlice.reducer;
