// src/redux/sizeSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import sizeService from "../size/sizeService";

const initialState = {
  sizes: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
};
// get All Sizes
export const fetchSizes = createAsyncThunk(
  "sizes/fetchSizes",
  async (_, thunkAPI) => {
    try {
      return await sizeService.fetchSizes();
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

// create size
export const createSize = createAsyncThunk(
  "sizes/createSize",
  async (sizeData, thunkAPI) => {
    try {
      return await sizeService.createSize(sizeData);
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
// upadte size
export const updateSize = createAsyncThunk(
  "sizes/updateSize",
  async ({ id, sizeData, thunkAPI }) => {
    try {
      return await sizeService.updateSize(id, sizeData);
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
// delete size
export const deleteSize = createAsyncThunk(
  "sizes/deleteSize",
  async (sizeId, thunkAPI) => {
    try {
      return await sizeService.deleteSize(sizeId);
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

const sizeSlice = createSlice({
  name: "sizes",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSizes.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchSizes.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.sizes = action.payload;
      })
      .addCase(fetchSizes.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(createSize.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createSize.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.sizes.push(action.payload);
      })
      .addCase(createSize.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(updateSize.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateSize.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;

        const index = state.sizes.findIndex(
          (size) => size._id === action.payload._id
        );

        // If the size was found, update it in the array
        if (index !== -1) {
          state.sizes[index] = action.payload;
        }
      })
      .addCase(updateSize.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(deleteSize.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteSize.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.sizes = state.sizes.filter(
          (size) => size._id !== action.payload.id
        );
      })
      .addCase(deleteSize.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export default sizeSlice.reducer;
