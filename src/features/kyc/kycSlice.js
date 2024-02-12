import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import kycService from "./kycService";


const initialState = {
  kyc: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
};



// Register user

export const createKyc = createAsyncThunk(
  "kyc/createKyc",
  async (user, thunkAPI) => {
    debugger
    try {
      return await kycService.createKyc(user);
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






export const kycSlice = createSlice({
  name: "kyc",
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.isLogin = false;
      state.message = "";
      state.kyc = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createKyc.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createKyc.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.kyc = action.payload;
      })
      .addCase(createKyc.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
        state.kyc = null;
      })
      
  },
});

export const { reset } = kycSlice.actions;
export default kycSlice.reducer;
