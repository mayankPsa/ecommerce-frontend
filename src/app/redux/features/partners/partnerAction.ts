import { createAsyncThunk } from "@reduxjs/toolkit";
import { customAxios } from "../../../utlis/authService";
import { errorMessage, successMessage } from "../../../utlis/common";
import { SOME_WENT_WRONG } from "../../../utlis/messages";
import { setSelectedUser, setTestUser } from "./partnerSlice";

export const FetchPartners = createAsyncThunk(
  "FetchPartners",
  async ({ page, usersPerPage, query = "" }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).get(`admin/partners?page=${page}&limit=${usersPerPage}&search=${query}`);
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
      dispatch(setSelectedUser(response.data.data));
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);

export const updatePartnerStatus = createAsyncThunk(
  "updatePartnerStatus",
  async ({ status, id, navigate }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      console.log(status,'>>> values >>>')
      const response = await customAxios('', dispatch).put(
        `admin/partners/update-status/${id}`,
        { status : status },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      successMessage(response.data?.responseMessage)
      dispatch(FetchPartners({ page:1, usersPerPage:10 }));
      // navigate('/partners')
      return response.data;
    } catch (error: any) {
      console.error("Error in updateUserDetail:", error);
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG);
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);


export const updateUserDetail = createAsyncThunk(
  "updateUserDetail",
  async ({ values, id, navigate }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('', dispatch).put(
        `admin/partners/edit/${id}`,
        values,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      successMessage(response.data?.responseMessage)
      navigate('/partners')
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
      successMessage(response?.data?.responseMessage)
      navigate('/partners')
      return response.data;
    } catch (error: any) {
      console.error("Error in updateUserDetail:", error);
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG);
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);
