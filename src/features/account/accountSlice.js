import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import accountService from "./accountService";
// Get user from localStorage
// const user = JSON.parse(localStorage.getItem("user"));
const initialState = {
  account: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
};
export const withdrawRequest = createAsyncThunk(
  "account/withdrawRequest",
  async (userId, thunkAPI) => {
    try {
      return await accountService.withdrawRequest(userId); // Assuming accountService has a function for this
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
export const transferRequest = createAsyncThunk(
  "account/transferRequest",
  async (userId, thunkAPI) => {
    try {
      return await accountService.transferRequest(userId); // Assuming accountService has a function for this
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
export const despositRequest = createAsyncThunk(
  "account/despositRequest",
  async (userId, thunkAPI) => {
    try {
      return await accountService.despositRequest(userId); // Assuming accountService has a function for this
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
export const accountSlice = createSlice({
  name: "account",
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.isLogin = false;
      state.message = "";
      state.account = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(withdrawRequest.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(withdrawRequest.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.account = action.payload;
      })
      .addCase(withdrawRequest.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
        state.account = null;
      })
      .addCase(transferRequest.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(transferRequest.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.account = action.payload;
      })
      .addCase(transferRequest.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
        state.account = null;
      })
      .addCase(despositRequest.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(despositRequest.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.account = action.payload;
      })
      .addCase(despositRequest.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
        state.account = null;
      })
  },
});

export const { reset } = accountSlice.actions;
export default accountSlice.reducer;
