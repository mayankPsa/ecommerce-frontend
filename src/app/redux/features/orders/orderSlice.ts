import { createSlice } from "@reduxjs/toolkit";
import { FetchOrders } from "./orderAction";
import { CURRENT_PAGE, LIMIT } from "../../../../_metronic/helpers";

const initialState: any = {
  orders: [],
  loading: false,
  pagination: {},
  showConfirmModal: false,
  usersPerPage: LIMIT,
  currentPage: CURRENT_PAGE,
  selectedOrder: {},
  chatMessages: [],
  uploadFileArr: [],
  message: "",
  fileType:""
};

const order = createSlice({
  name: 'ordersSlice',
  initialState,
  reducers: {
    updateUserStatus: (state, { payload }) => {
      state.users = state.users.map((user: any) =>
        user._id === payload.id
          ? { ...user, isBlocked: payload.isBlocked }
          : user
      );
      state.showConfirmModal = false
    },
    setSelectedOder: (state, { payload }) => {
      state.selectedOrder = payload
    },
    setOderChatMessages: (state, { payload }) => {
      state.chatMessages = payload
    },
    setMessage: (state, { payload }) => {
      state.message = payload
    },
    appendOrderChatMessage: (state, { payload }) => {
      state.chatMessages.push(payload);
    },
    setUploadFile: (state, { payload }) => {
      state.uploadFileArr = payload;
    },
    setFileType: (state, { payload }) => {
      state.fileType = payload;
    },
  },
  extraReducers: (builder: any) => {
    builder
      .addCase(FetchOrders.pending, (state: any) => {
        state.loading = true;
      })
      .addCase(FetchOrders.fulfilled, (state: any, { payload }: any) => {
        // console.log(payload.data)
        state.orders = payload.data
        state.pagination = payload.pagination
        state.loading = false

      })
      .addCase(FetchOrders.rejected, (state: any, action: any) => {
        state.loading = false;
      })
  }
});

export const { setSelectedOder, setOderChatMessages, setMessage, appendOrderChatMessage, setUploadFile, setFileType } = order.actions
export const ordersReducer = order.reducer;
