import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import shippingService from "./shippingService";
// Get user from localStorage
// const user = JSON.parse(localStorage.getItem("user"));
const initialState = {
  shipping: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
};
export const createshipping = createAsyncThunk(
  "shipping/createshipping",
  async (_, thunkAPI) => {
    try {
      return await shippingService.createshipping(_); // Assuming shippingService has a function for this
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);


export const shippingSlice = createSlice({
  name: "shipping",
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.isLogin = false;
      state.message = "";
      state.shipping = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createshipping.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createshipping.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.shipping = action.payload;
      })
      .addCase(createshipping.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
        state.shipping = null;
      })

  },
});

export const { reset } = shippingSlice.actions;
export default shippingSlice.reducer;
