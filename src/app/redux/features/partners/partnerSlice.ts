import { createSlice } from "@reduxjs/toolkit";
import { FetchPartners } from "./partnerAction";
import { CURRENT_PAGE, LIMIT } from "../../../../_metronic/helpers";


const initialState:any = {
  users: [],
  testUsers: [],
  loading: false,
  pagination: {},
  selectedUser: {},
  showConfirmModal: false,
  usersPerPage:LIMIT,
  currentPage:CURRENT_PAGE,
  confirmDeleteModal: false
};


const partnerCommonSlice = createSlice({
  name: 'partnerCommonSlice',
  initialState,
  reducers: {

    setSelectedUser: (state, { payload }) => {
      state.selectedUser = payload
    },
    setConfirmDeleteModal: (state, {payload}) => {
      state.confirmDeleteModal = payload;
    },
    setTestUser: (state, { payload }) => {
      state.testUsers = payload
    },
    setShowConfirmModal: (state) => {
      state.showConfirmModal = true
    },
    setHideConfirmModal: (state) => {
      state.showConfirmModal = false
    },
    setCurrentPage:(state,{payload})=>{
      state.currentPage = payload
    }
  },

});

const partners = createSlice({
  name: 'userSlice',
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
      .addCase(FetchPartners.pending, (state: any) => {
        state.loading = true;
      })
      .addCase(FetchPartners.fulfilled, (state: any, { payload }: any) => {
        state.users = payload.data
        state.pagination = payload.pagination
        state.loading = false

      })
      .addCase(FetchPartners.rejected, (state: any, action: any) => {
        state.loading = false;
      })

  }
});

export const { setSelectedUser, setShowConfirmModal, setHideConfirmModal, setTestUser, setCurrentPage,setConfirmDeleteModal } = partnerCommonSlice.actions

export const partnerCommonReducer = partnerCommonSlice.reducer
export const partnerReducer = partners.reducer;
