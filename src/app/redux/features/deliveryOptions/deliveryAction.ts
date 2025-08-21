import { createAsyncThunk } from "@reduxjs/toolkit";
import { customAxios } from "../../../utlis/authService";
import { errorMessage, successMessage } from "../../../utlis/common";
import { SOME_WENT_WRONG } from "../../../utlis/messages";
import { setConfirmDeleteModal } from "./deliverySlice";

export const FetchDeliveryOptions = createAsyncThunk(
  "FetchDeliveryOptions",
  async (values: void, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).get(`options`);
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
      const response = await customAxios('application/json', dispatch).get(`admin/partners/detail/${id}`);
      // dispatch(setSelectedUser(response.data.data));
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);

export const updateDeliveryDetail = createAsyncThunk(
  "updateUserDetail",
  async ({ values, id, navigate }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).put(
        `options/update/${id}`,
        values,
      );
      successMessage(response?.data?.responseMessage)
      navigate('/deliveryoptions')
      return response.data;
    } catch (error: any) {
      console.error("Error in updateUserDetail:", error);
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG);
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);

export const createPartnerAccount = createAsyncThunk(
  "createPartnerAccount",
  async ({ values, navigate }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('', dispatch).post(
        `admin/partners/create`,
        values,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      successMessage(response.data.message['details'])
      navigate('/partners')
      return response.data;
    } catch (error: any) {
      console.error("Error in updateUserDetail:", error);
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG);
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);

export const createDeliveryOptions = createAsyncThunk(
  "createDeliveryOptions",
  async ({values,navigate}: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).post(
        `options/create`,
        values);
        navigate('/deliveryoptions')
      successMessage(response.data.data?.responseMessage )
      return response.data;
    } catch (error: any) {
      console.error("Error in updateUserDetail:", error);
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG);
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);

export const DeleteOption = createAsyncThunk(
  "DeleteUser",
  async ({id}:any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json').delete(`options/delete/${id}`);
      successMessage(response.data.message||"Deleted successfully!");
      dispatch(FetchDeliveryOptions())
      dispatch(dispatch(setConfirmDeleteModal(false)))
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);
