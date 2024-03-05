import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import offerService from "./offerService";
// Get user from localStorage
// const user = JSON.parse(localStorage.getItem("user"));
const initialState = {
  offer: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
};
export const createNewOffer = createAsyncThunk(
  "offer/createNewOffer",
  async (offerDetils, thunkAPI) => {
    try {
      debugger
      return await offerService.createNewOffer(offerDetils); // Assuming offerService has a function for this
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
export const fetchOffer = createAsyncThunk(
  "offer/fetchOffer",
  async (filters, thunkAPI) => {
    try {
      debugger
      return await offerService.fetchOffer(filters); // Assuming offerService has a function for this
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

export const offerSlice = createSlice({
  name: "offer",
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.isLogin = false;
      state.message = "";
      state.offer = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createNewOffer.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createNewOffer.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.offer = action.payload;
      })
      .addCase(createNewOffer.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
        state.offer = null;
      })
      .addCase(fetchOffer.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchOffer.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.offer = action.payload;
      })
      .addCase(fetchOffer.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
        state.offer = null;
      })
      
     
  },
});

export const { reset } = offerSlice.actions;
export default offerSlice.reducer;
