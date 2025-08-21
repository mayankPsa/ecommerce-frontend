import { createSlice } from "@reduxjs/toolkit";
import { FetchTransactions } from "./transactionAction";
import { CURRENT_PAGE, LIMIT } from "../../../../_metronic/helpers";

const initialState:any = {
  transactions: [],
  loading: false,
  pagination: {},
  showConfirmModal: false,
  usersPerPage:LIMIT,
  currentPage:CURRENT_PAGE
};

const transactions = createSlice({
  name: 'transactionSlice',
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
      .addCase(FetchTransactions.pending, (state: any) => {
        state.loading = true;
      })
      .addCase(FetchTransactions.fulfilled, (state: any, { payload }: any) => {
        console.log(payload.data)
        state.transactions = payload.data
        state.pagination = payload.pagination
        state.loading = false

      })
      .addCase(FetchTransactions.rejected, (state: any, action: any) => {
        state.loading = false;
      })

  }
});

export const transactionsReducer = transactions.reducer;
