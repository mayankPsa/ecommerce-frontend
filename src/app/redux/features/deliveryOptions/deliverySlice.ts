import { createSlice } from "@reduxjs/toolkit";
import { FetchDeliveryOptions } from "./deliveryAction";
import { CURRENT_PAGE, LIMIT } from "../../../../_metronic/helpers";


const initialState:any = {
  options: [],
  testUsers: [],
  loading: false,
  pagination: {},
  selectedRow: {},
  showConfirmModal: false,
  usersPerPage:LIMIT,
  currentPage:CURRENT_PAGE
};

const deliveryCommonSlice = createSlice({
  name: 'partnerCommonSlice',
  initialState,
  reducers: {
    setConfirmDeleteModal: (state, {payload}) => {
      state.confirmDeleteModal = payload;
    },
    setSelectedRow: (state, { payload }) => {
      state.selectedRow = payload
    }
  },
});



const deliveryOptions = createSlice({
  name: 'deliveryOptionsSlice',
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
      .addCase(FetchDeliveryOptions.pending, (state: any) => {
        state.loading = true;
      })
      .addCase(FetchDeliveryOptions.fulfilled, (state: any, { payload }: any) => {
        state.options = payload.data
        state.pagination = payload.pagination
        state.loading = false

      })
      .addCase(FetchDeliveryOptions.rejected, (state: any, action: any) => {
        state.loading = false;
      })

  }
});

export const { setConfirmDeleteModal, setSelectedRow } = deliveryCommonSlice.actions;
export const deliveryCommonReducer = deliveryCommonSlice.reducer;
export const deliveryOptionsReducer = deliveryOptions.reducer;
