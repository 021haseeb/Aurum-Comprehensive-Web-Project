// src/redux/statusSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import statusService from "../status/statusService";

const initialState = {
  status: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
};
// get All Status
export const fetchStatus = createAsyncThunk(
  "statuss/fetchStatus",
  async (_, thunkAPI) => {
    try {
      return await statusService.fetchStatus();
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

// create status
export const createStatus = createAsyncThunk(
  "statuss/createStatus",
  async (statusData, thunkAPI) => {
    try {
      return await statusService.createStatus(statusData);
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
// upadte status
export const updateStatus = createAsyncThunk(
  "statuss/updateStatus",
  async ({ id, statusData, thunkAPI }) => {
    try {
      return await statusService.updateStatus(id, statusData);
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
// delete status
export const deleteStatus = createAsyncThunk(
  "statuss/deleteStatus",
  async (statusId, thunkAPI) => {
    try {
      return await statusService.deleteStatus(statusId);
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

const statusSlice = createSlice({
  name: "statuss",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStatus.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchStatus.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.status = action.payload;
      })
      .addCase(fetchStatus.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(createStatus.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createStatus.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.status.push(action.payload);
      })
      .addCase(createStatus.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(updateStatus.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateStatus.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;

        const index = state.status.findIndex(
          (status) => status._id === action.payload._id
        );

        // If the status was found, update it in the array
        if (index !== -1) {
          state.statuss[index] = action.payload;
        }
      })
      .addCase(updateStatus.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(deleteStatus.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteStatus.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.status = state.status.filter(
          (status) => status._id !== action.payload.id
        );
      })
      .addCase(deleteStatus.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export default statusSlice.reducer;
