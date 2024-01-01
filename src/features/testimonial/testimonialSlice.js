// src/redux/testimonialSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import testimonialService from "../testimonial/testimonialService";

const initialState = {
  testimonials: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
};
// get All Active Testimonials
export const fetchTestimonials = createAsyncThunk(
  "testimonials/fetchTestimonials",
  async (_, thunkAPI) => {
    try {
      
      return await testimonialService.fetchTestimonials();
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
// get All Testimonials
export const fetchAllTestimonials = createAsyncThunk(
  "testimonials/fetchTestimonials",
  async (_, thunkAPI) => {
    try {
      return await testimonialService.fetchAllTestimonials();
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

// create testimonial
export const createTestimonial = createAsyncThunk(
  "testimonials/createTestimonial",

  async (testimonialData, thunkAPI) => {
    
    try {
      const token = thunkAPI.getState().auth.user.Token;
      return await testimonialService.createTestimonial(testimonialData, token);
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
// upadte testimonial
export const updateTestimonial = createAsyncThunk(
  "testimonials/updateTestimonial",
  async (testimonialData, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.Token;
      return await testimonialService.updateTestimonial(
        testimonialData.id,
        testimonialData,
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
// delete testimonial
export const deleteTestimonial = createAsyncThunk(
  "testimonials/deleteTestimonial",
  async (testimonialId, thunkAPI) => {
    try {
      
      const token = thunkAPI.getState().auth.user.Token;
      
      return await testimonialService.deleteTestimonial(testimonialId, token);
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

const testimonialSlice = createSlice({
  name: "testimonials",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTestimonials.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchTestimonials.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.testimonials = action.payload;
      })
      .addCase(fetchTestimonials.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(createTestimonial.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createTestimonial.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.testimonials.push(action.payload);
      })
      .addCase(createTestimonial.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(updateTestimonial.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateTestimonial.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;

        const index = state.testimonials.findIndex(
          (testimonial) => testimonial._id === action.payload._id
        );

        // If the testimonial was found, update it in the array
        if (index !== -1) {
          state.testimonials[index] = action.payload;
        }
      })
      .addCase(updateTestimonial.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(deleteTestimonial.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteTestimonial.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.testimonials = state.testimonials.filter(
          (testimonial) => testimonial._id !== action.payload.id
        );
      })
      .addCase(deleteTestimonial.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export default testimonialSlice.reducer;
