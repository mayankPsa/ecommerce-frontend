import { createAsyncThunk } from "@reduxjs/toolkit";
import { customAxios } from "../../../utlis/authService";
import { errorMessage, successMessage } from "../../../utlis/common";
import { SOME_WENT_WRONG } from "../../../utlis/messages";
import { setOderChatMessages, setSelectedOder, setUploadFile } from "./orderSlice";

export const FetchOrders = createAsyncThunk(
  "FetchOrders",
  async ({ page, usersPerPage }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).get(`admin/order?page=${page}&limit=${usersPerPage}`);
      console.log(response,">>> response >>>>")
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);


export const FetchDetailById = createAsyncThunk(
  "FetchOrderDetailById",
  async ({ id }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).get(`admin/order/${id}`);
      dispatch(setSelectedOder(response.data.data));
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);

export const updateOrderStatus = createAsyncThunk(
  "updateOrderStatus",
  async ({ status, id, navigate }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('', dispatch).put(
        `admin/order/update-status/${id}`,
        { status : status },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      successMessage(response.data?.responseMessage)
      dispatch(FetchOrders({ page: 1, usersPerPage:10 }))
      return response.data;
    } catch (error: any) {
      console.error("Error in updateUserDetail:", error);
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG);
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);


export const FetchOrderChatMessage = createAsyncThunk(
  "FetchOrderChatMessage",
  async ({ id }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).get('chat/orderChat', {
        params: { orderId: id }
      });      
      dispatch(setOderChatMessages(response.data?.data?.messages));
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);


export const uploadFile = createAsyncThunk(
  "uploadFile",
  async ({ values }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('', dispatch).post(
        'users/uploadFile',
        values,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      
      dispatch(setUploadFile(response.data.data))
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);

export const readOrderStatus = createAsyncThunk(
  "readOrderStatus",
  async ({ id }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('', dispatch).put(
        `chat/readChat`,
        {},
        {
          params: { orderId: id },
          headers: {"Content-Type": "application/json"},
        }
      );
      return response.data;
    } catch (error: any) {
      console.error("Error in updateUserDetail:", error);
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG);
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);
