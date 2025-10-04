import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api";

// Fetch all plants from backend
export const fetchPlants = createAsyncThunk("plants/fetchPlants", async () => {
  const res = await api.get("/plants");
  return res.data;
});

const plantsSlice = createSlice({
  name: "plants",
  initialState: {
    items: [],
    status: "idle",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlants.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPlants.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchPlants.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export default plantsSlice.reducer;
