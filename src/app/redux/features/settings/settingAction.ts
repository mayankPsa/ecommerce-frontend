import { createAsyncThunk } from "@reduxjs/toolkit";
import { customAxios } from "../../../utlis/authService";
import { errorMessage, successMessage } from "../../../utlis/common";
import { SOME_WENT_WRONG } from "../../../utlis/messages";
import { setConfirmDeleteModal, setSelectedRow, setSettings } from "./settingSlice";

export const FetchSettingDetail = createAsyncThunk(
  "FetchSettingDetail",
  async (values: void, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).get(`admin/settings`);
      dispatch(setSettings(response.data.data));
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);

export const FetchSettingDetailById = createAsyncThunk(
  "FetchSettingDetailById",
  async ({ id }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).get(`admin/settings/detail/${id}`);
      dispatch(setSelectedRow(response.data.data));
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);

export const updateSetting = createAsyncThunk(
  "updateSetting",
  async (values: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).put(
        `admin/settings/update/${values.id}`,
        values,
      );
      successMessage(response?.data?.responseMessage)
      values.navigate('/settings')
      return response.data;
    } catch (error: any) {
      console.error("Error in updateUserDetail:", error);
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG);
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);

export const createSettings = createAsyncThunk(
  "createSettings",
  async (values: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).post(
        `admin/settings/add?`,
        values);
      dispatch(FetchSettingDetail());
      successMessage(response.data.responseMessage)
      values.navigate('/settings')
      return response.data;
    } catch (error: any) {
      console.error("Error in updateUserDetail:", error?.response?.data);
      errorMessage(error?.response?.data?.message || SOME_WENT_WRONG);
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);
 
export const DeleteSetting = createAsyncThunk(
  "DeleteSetting",
  async ({ id }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json').delete(`admin/settings/${id}`);
      dispatch(FetchSettingDetail());
      dispatch(dispatch(setConfirmDeleteModal(false)))
      return response.data;
    } catch (error: any) {      
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);