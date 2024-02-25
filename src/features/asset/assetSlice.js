import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import assetService from "./assetService";
// Get user from localStorage
// const user = JSON.parse(localStorage.getItem("user"));
const initialState = {
  asset: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
};
export const currentUserAsset = createAsyncThunk(
  "asset/currentUserAsset",
  async (_, thunkAPI) => {
    try {
      return await assetService.currentUserAsset(_); // Assuming assetService has a function for this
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


export const assetSlice = createSlice({
  name: "asset",
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.isLogin = false;
      state.message = "";
      state.asset = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(currentUserAsset.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(currentUserAsset.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.asset = action.payload;
      })
      .addCase(currentUserAsset.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
        state.asset = null;
      })

  },
});

export const { reset } = assetSlice.actions;
export default assetSlice.reducer;
