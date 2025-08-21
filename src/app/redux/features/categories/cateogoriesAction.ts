import { createAsyncThunk } from "@reduxjs/toolkit";
import { customAxios } from "../../../utlis/authService";
import { errorMessage, successMessage } from "../../../utlis/common";
import { SOME_WENT_WRONG } from "../../../utlis/messages";

export const Fetchcatgories = createAsyncThunk(
  "Fetchcatgories",
  async ({ page, usersPerPage, partnerId }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).get(`admin/category?partnerId=${partnerId}`);
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);

export const updateCategoryStatus = createAsyncThunk(
  "updateCategoryStatus",
  async ({ status, id, navigate }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('', dispatch).put(
        `admin/category/update-status/${id}`,
        { status : status },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      successMessage(response.data?.responseMessage)
      dispatch(Fetchcatgories({ page:1, usersPerPage:10,partnerId:"" }));
      // navigate('/partners')
      return response.data;
    } catch (error: any) {
      console.error("Error in updateUserDetail:", error);
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG);
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);
