import { createSlice } from "@reduxjs/toolkit";
import { FetchNotification } from "./notificationAction";
import { CURRENT_PAGE, LIMIT } from "../../../../_metronic/helpers";

const initialState:any = {
  notification: [],
  loading: false,
  pagination: {},
  showConfirmModal: false,
  usersPerPage:LIMIT,
  curentPage:CURRENT_PAGE,
  notificationCount:0
};

const notification = createSlice({
  name: 'notificationSlice',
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
    setNotificationCount:(state,{payload})=>{      
      state.notificationCount = payload
    }
  },
  extraReducers: (builder: any) => {
    builder
      .addCase(FetchNotification.pending, (state: any) => {
        state.loading = true;
      })
      .addCase(FetchNotification.fulfilled, (state: any, { payload }: any) => {
        console.log(payload,">>> payload >>>")
        console.log(payload.data)
        state.notification = payload.data
        state.pagination = payload.pagination
        state.loading = false

      })
      .addCase(FetchNotification.rejected, (state: any, action: any) => {
        state.loading = false;
      })

  }
});
export const {setNotificationCount} = notification.actions;
export const notificationsReducer = notification.reducer;
