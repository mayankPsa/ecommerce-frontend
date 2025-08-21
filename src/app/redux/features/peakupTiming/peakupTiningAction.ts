import { createAsyncThunk } from "@reduxjs/toolkit";
import { customAxios } from "../../../utlis/authService";
import { errorMessage, successMessage } from "../../../utlis/common";
import { SOME_WENT_WRONG } from "../../../utlis/messages";
import { setConfirmDeleteModal, setSelectedIcon } from "./peakupTimingSlice";

export const FetchTimings = createAsyncThunk(
  "FetchTimings",
  async ({ page, usersPerPage, query = "" }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).get(`peakupTiming/forAdmin?page=${page}&limit=${usersPerPage}`);
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);

export const addPeakupTiming = createAsyncThunk(
  "addPeakupTiming",
  async ({ values, navigate }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      console.log('values==>', values);
      const response = await customAxios('application/json', dispatch).post(
        `peakupTiming`,
        values);
      successMessage(response?.data?.responseMessage)
      navigate('/peakupTiming')
      return response.data;
    } catch (error: any) {
      console.error("Error in updateUserDetail:", error);
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG);
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);


export const DeleteIcon = createAsyncThunk(
  "DeleteIcon",
  async ({ id }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json').delete(`peakupTiming/${id}`);
      dispatch(FetchTimings({ page: 1, usersPerPage: 10 }));
      dispatch(dispatch(setConfirmDeleteModal(false)))
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);

export const updateTimingStatus = createAsyncThunk(
  "updateTimingStatus",
  async ({ status, id, navigate }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).put(
        `peakupTiming/${id}/status`,
        { status : status }
      );
      successMessage(response.data?.responseMessage)
      dispatch(FetchTimings({ page: 1, usersPerPage:10 }));
      return response.data;
    } catch (error: any) {
      console.error("Error in updateUserDetail:", error);
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG);
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);