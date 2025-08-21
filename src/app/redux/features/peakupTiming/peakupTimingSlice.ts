import { createSlice } from "@reduxjs/toolkit";
import { CURRENT_PAGE, LIMIT } from "../../../../_metronic/helpers";
import { FetchTimings } from "./peakupTiningAction";

const initialState:any = {
  peakupTimings: [],
  loading: false,
  pagination: {},
  selectedIcon: {},
  selectedRow: {},
  showConfirmModal: false,
  usersPerPage:LIMIT,
  currentPage:CURRENT_PAGE,
  confirmDeleteModal: false
};

const peakupTiming = createSlice({
  name: 'peakupTimingSlice',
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
    setEmptyList: (state) => {
      state.peakupTimings = []
    },
    setSelectedIcon: (state, { payload }) => {
      state.selectedIcon = payload
    },
    setConfirmDeleteModal: (state, {payload}) => {
      state.confirmDeleteModal = payload;
    },
    setSelectedRow: (state, { payload }) => {
      state.selectedRow = payload
    }
  },
  extraReducers: (builder: any) => {
    builder
      .addCase(FetchTimings.pending, (state: any) => {
        state.loading = true;
      })
      .addCase(FetchTimings.fulfilled, (state: any, { payload }: any) => {
        state.peakupTimings = payload.data
        state.pagination = payload.pagination
        state.loading = false
      })
      .addCase(FetchTimings.rejected, (state: any, action: any) => {
        state.loading = false;
      })
  }
});

export const {setEmptyList,setSelectedIcon,setConfirmDeleteModal,setSelectedRow} = peakupTiming.actions;
export const peakupTimingReducer = peakupTiming.reducer;
