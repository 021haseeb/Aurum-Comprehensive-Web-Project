// src/redux/bannerSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import bannerService from "../banner/bannerService";

const initialState = {
  banners: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
};
// get All Active Banners
export const fetchBanners = createAsyncThunk(
  "banners/fetchBanners",
  async (_, thunkAPI) => {
    try {
      return await bannerService.fetchBanners();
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
// get All Banners
export const fetchAllBanners = createAsyncThunk(
  "banners/fetchBanners",
  async (_, thunkAPI) => {
    try {
      return await bannerService.fetchAllBanners();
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

// create banner
export const createBanner = createAsyncThunk(
  "banners/createBanner",

  async (bannerData, thunkAPI) => {
    
    try {
      const token = thunkAPI.getState().auth.user.Token;
      return await bannerService.createBanner(bannerData, token);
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
// upadte banner
export const updateBanner = createAsyncThunk(
  "banners/updateBanner",
  async (bannerData, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.Token;
      return await bannerService.updateBanner(bannerData.id, bannerData, token);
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
// delete banner
export const deleteBanner = createAsyncThunk(
  "banners/deleteBanner",
  async (bannerId, thunkAPI) => {
    try {
      
      const token = thunkAPI.getState().auth.user.Token;
      
      return await bannerService.deleteBanner(bannerId, token);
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

const bannerSlice = createSlice({
  name: "banners",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBanners.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchBanners.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.banners = action.payload;
      })
      .addCase(fetchBanners.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(createBanner.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createBanner.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.banners.push(action.payload);
      })
      .addCase(createBanner.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(updateBanner.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateBanner.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;

        const index = state.banners.findIndex(
          (banner) => banner._id === action.payload._id
        );

        // If the banner was found, update it in the array
        if (index !== -1) {
          state.banners[index] = action.payload;
        }
      })
      .addCase(updateBanner.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(deleteBanner.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteBanner.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.banners = state.banners.filter(
          (banner) => banner._id !== action.payload.id
        );
      })
      .addCase(deleteBanner.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export default bannerSlice.reducer;
