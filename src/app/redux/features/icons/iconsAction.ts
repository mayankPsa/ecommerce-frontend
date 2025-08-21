import { createAsyncThunk } from "@reduxjs/toolkit";
import { customAxios } from "../../../utlis/authService";
import { errorMessage, successMessage } from "../../../utlis/common";
import { SOME_WENT_WRONG } from "../../../utlis/messages";
import { setSelectedIcon } from "./iconsSlice";

export const FetchIcons = createAsyncThunk(
  "FetchIcons",
  async (values: void, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).get(`admin/category/icons`);
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);


export const addIcon = createAsyncThunk(
  "addIcon",
  async ({ values, navigate }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('', dispatch).post(
        `admin/category/icon`,
        values,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      successMessage(response?.data?.responseMessage)
      navigate('/serviceIcon')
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
  async ({id}:any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json').delete(`admin/category/icon/${id}`);
      dispatch(FetchIcons());
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);

export const FetchDetailById = createAsyncThunk(
  "FetchUserDetailById",
  async ({ id }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).get(`admin/category/icon/${id}`);
      dispatch(setSelectedIcon(response.data.data));
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);


export const updateiconDetail = createAsyncThunk(
  "updateiconDetail",
  async ({ values, id, navigate }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('', dispatch).put(
        `admin/category/icon/${id}`,
        values,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      successMessage(response.data?.responseMessage)
      navigate('/serviceIcon')
      return response.data;
    } catch (error: any) {
      console.error("Error in updateUserDetail:", error);
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG);
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);