import { createSlice } from "@reduxjs/toolkit";
import { CURRENT_PAGE, LIMIT } from "../../../../_metronic/helpers";
import { FetchIcons } from "./iconsAction";

const initialState:any = {
  serviceIcons: [],
  loading: false,
  pagination: {},
  selectedIcon: {},
  showConfirmModal: false,
  usersPerPage:LIMIT,
  currentPage:CURRENT_PAGE,
  confirmDeleteModal: false
};

const serviceIcons = createSlice({
  name: 'serviceIconsSlice',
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
      state.serviceIcons = []
    },
    setSelectedIcon: (state, { payload }) => {
      state.selectedIcon = payload
    },
    setConfirmDeleteModal: (state, {payload}) => {
      state.confirmDeleteModal = payload;
    },
  },
  extraReducers: (builder: any) => {
    builder
      .addCase(FetchIcons.pending, (state: any) => {
        state.loading = true;
      })
      .addCase(FetchIcons.fulfilled, (state: any, { payload }: any) => {
        state.serviceIcons = payload.data
        state.pagination = payload.pagination
        state.loading = false
      })
      .addCase(FetchIcons.rejected, (state: any, action: any) => {
        state.loading = false;
      })
  }
});

export const {setEmptyList,setSelectedIcon,setConfirmDeleteModal} = serviceIcons.actions;
export const serviceIconsReducer = serviceIcons.reducer;
