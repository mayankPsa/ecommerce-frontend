import { createAsyncThunk } from "@reduxjs/toolkit";
import { customAxios } from "../../../utlis/authService";
import { errorMessage, successMessage } from "../../../utlis/common";
import { SOME_WENT_WRONG } from "../../../utlis/messages";

export const FetchPolicyData = createAsyncThunk(
  "FetchPolicyData",
  async (values: void, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).get(`policy`);
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);

export const addPolocies = createAsyncThunk(
  "addPolocies",
  async ({ values, navigate }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).post(
        `policy`,
        values);
      successMessage(response?.data?.responseMessage)
      // navigate('/policies')
      return response.data;
    } catch (error: any) {
      console.error("Error in updateUserDetail:", error);
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG);
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);
