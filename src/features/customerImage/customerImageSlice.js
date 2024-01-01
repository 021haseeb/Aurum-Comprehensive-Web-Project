// src/redux/customerImageSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import customerImageService from "../customerImage/customerImageService";

const initialState = {
  customerImages: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
};
// get All Active CustomerImages
export const fetchCustomerImages = createAsyncThunk(
  "customerImages/fetchCustomerImages",
  async (_, thunkAPI) => {
    try {
      return await customerImageService.fetchCustomerImages();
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
// get All CustomerImages
export const fetchAllCustomerImages = createAsyncThunk(
  "customerImages/fetchCustomerImages",
  async (_, thunkAPI) => {
    try {
      
      return await customerImageService.fetchAllCustomerImages();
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

// create customerImage
export const createCustomerImage = createAsyncThunk(
  "customerImages/createCustomerImage",

  async (customerImageData, thunkAPI) => {
    
    try {
      const token = thunkAPI.getState().auth.user.Token;
      return await customerImageService.createCustomerImage(
        customerImageData,
        token
      );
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
// upadte customerImage
export const updateCustomerImage = createAsyncThunk(
  "customerImages/updateCustomerImage",
  async (customerImageData, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.Token;
      return await customerImageService.updateCustomerImage(
        customerImageData.id,
        customerImageData,
        token
      );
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
// delete customerImage
export const deleteCustomerImage = createAsyncThunk(
  "customerImages/deleteCustomerImage",
  async (customerImageId, thunkAPI) => {
    try {
      
      const token = thunkAPI.getState().auth.user.Token;
      
      return await customerImageService.deleteCustomerImage(
        customerImageId,
        token
      );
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

const customerImageSlice = createSlice({
  name: "customerImages",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCustomerImages.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchCustomerImages.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.customerImages = action.payload;
      })
      .addCase(fetchCustomerImages.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(createCustomerImage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createCustomerImage.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.customerImages.push(action.payload);
      })
      .addCase(createCustomerImage.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(updateCustomerImage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateCustomerImage.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;

        const index = state.customerImages.findIndex(
          (customerImage) => customerImage._id === action.payload._id
        );

        // If the customerImage was found, update it in the array
        if (index !== -1) {
          state.customerImages[index] = action.payload;
        }
      })
      .addCase(updateCustomerImage.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(deleteCustomerImage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteCustomerImage.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.customerImages = state.customerImages.filter(
          (customerImage) => customerImage._id !== action.payload.id
        );
      })
      .addCase(deleteCustomerImage.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export default customerImageSlice.reducer;
