import { createAsyncThunk } from "@reduxjs/toolkit";
import { customAxios } from "../../../utlis/authService";
import { errorMessage, successMessage } from "../../../utlis/common";
import { SOME_WENT_WRONG } from "../../../utlis/messages";

export const FetchDashboardData = createAsyncThunk(
  "FetchDashboardData",
  async (params: { range?: string } = {}, { rejectWithValue, dispatch }) => {
    try {
      const query = params.range ? `?range=${params.range}` : "";
      const response = await customAxios('application/json', dispatch).get(`admin/dashboard${query}`);
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG);
      return rejectWithValue(error.response.data);
    }
  }
);