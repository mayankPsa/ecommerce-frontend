import { createAsyncThunk } from "@reduxjs/toolkit";
import { customAxios } from "../../../utlis/authService";
import { errorMessage, successMessage } from "../../../utlis/common";
import { FORGET_PASSWORD_LINK_MESSAGE, SOME_WENT_WRONG } from "../../../utlis/messages";
import { setEmail } from "./authSlice";

const ADMIN_LOGIN_URL = `/auth/admin/login`
const ADMIN_LOGOUT_URL = `logout`
const FORGET_PASSWORD_URL = `/admin/forgotPassword`
const VERIFY_PASSWORD_LINK = `/resetLink`
const RESET_PASSWORD_URL = `/admin/resetPassword`


export const login = createAsyncThunk(
  "auth/login",
  async ({ values, navigate }: any, { rejectWithValue, dispatch, getState }) => {
    try {      
      const response = await customAxios('application/json', dispatch).post(ADMIN_LOGIN_URL, values);
     
     if(response.data.responseCode === 200){
        successMessage(response.data?.responseMessage)
      } else {
        errorMessage(response.data?.responseMessage || SOME_WENT_WRONG)
      }
      
      return response.data;
    } catch (error: any) {      
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);

export const ForgetPasswordAction = createAsyncThunk(
  "forgetPassword",
  async ({ values, navigate }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).post(FORGET_PASSWORD_URL, values);
      navigate('/auth/reset-link-sent')
      successMessage(response?.data?.responseMessage)
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);

export const SendAdminPasswordAction = createAsyncThunk(
  "SendAdminPasswordAction",
  async (values: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).post('/auth/send-reset-password-otp', values);
      successMessage(response?.data?.responseMessage)
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);


export const ConfirmResetAction = createAsyncThunk(
  "SendAdminPasswordAction",
  async (values: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).post('/auth/confirm-reset-password', values);
      successMessage(response?.data?.responseMessage)
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);

export const VerifyPasswordLink = createAsyncThunk(
  "VerifyPasswordLink",
  async ({ id, otp, navigate }: any, { rejectWithValue, dispatch, getState }) => {
    try {      
      const response = await customAxios('application/json', dispatch).get(`${VERIFY_PASSWORD_LINK}/${id}?otp=${otp}`);
      dispatch(setEmail(response.data.data.email));
      successMessage(response?.data?.responseMessage)
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)
      navigate('/auth/login')
      return rejectWithValue(error.response.data);
    }
  }
);
export const ResetPassword = createAsyncThunk(
  "ResetPassword",
  async ({ values, navigate }: any, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).put(`${RESET_PASSWORD_URL}`, values);
      successMessage(response?.data?.responseMessage)
      navigate('/auth/login')
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.responseMessage || SOME_WENT_WRONG)
      return rejectWithValue(error.response.data);
    }
  }
);

export const logout = createAsyncThunk(
  "auth/logout",
  async (values: void, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await customAxios('application/json', dispatch).post(ADMIN_LOGOUT_URL, {});
      localStorage.removeItem('token');
      window.location.href = '/';
      return response.data;
    } catch (error: any) {
      errorMessage(error?.response?.data?.responseMessage || SOME_WENT_WRONG)

      return rejectWithValue(error.response.data);
    }
  }
);



