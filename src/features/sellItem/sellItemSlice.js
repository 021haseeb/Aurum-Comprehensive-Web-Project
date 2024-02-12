import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import sellItemService from "./sellItemService";


const initialState = {
  sellItem: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
};



// Register user
export const createSellItem = createAsyncThunk(
  "sellItem/createSellItem",
  async (user, thunkAPI) => {
    debugger
    try {
      return await sellItemService.createSellItem(user);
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






export const sellItemSlice = createSlice({
  name: "sellItem",
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.isLogin = false;
      state.message = "";
      state.sellItem = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createSellItem.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createSellItem.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.sellItem = action.payload;
      })
      .addCase(createSellItem.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
        state.sellItem = null;
      })
      
  },
});

export const { reset } = sellItemSlice.actions;
export default sellItemSlice.reducer;
