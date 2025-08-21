import { createSlice } from "@reduxjs/toolkit";
import { FetchCustomers } from "./customerAction";
import { CURRENT_PAGE, LIMIT } from "../../../../_metronic/helpers";

const initialState:any = {
  customers: [],
  loading: false,
  pagination: {},
  showConfirmModal: false,
  usersPerPage:LIMIT,
  currentPage:CURRENT_PAGE
};

const customers = createSlice({
  name: 'customerSlice',
  initialState,
  reducers: {
    updateUserStatus: (state, { payload }) => {
      state.users = state.users.map((user: any) =>
        user._id === payload.id
          ? { ...user, isBlocked: payload.isBlocked }
          : user 
      );
      state.showConfirmModal = false
    }

  },
  extraReducers: (builder: any) => {
    builder
      .addCase(FetchCustomers.pending, (state: any) => {
        state.loading = true;
      })
      .addCase(FetchCustomers.fulfilled, (state: any, { payload }: any) => {
        console.log(payload.data)
        state.customers = payload.data
        state.pagination = payload.pagination
        state.loading = false

      })
      .addCase(FetchCustomers.rejected, (state: any, action: any) => {
        state.loading = false;
      })

  }
});

export const customersReducer = customers.reducer;
