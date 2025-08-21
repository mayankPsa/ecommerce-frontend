import { createSlice } from "@reduxjs/toolkit";
import { Fetchcatgories } from "./cateogoriesAction";
import { CURRENT_PAGE, LIMIT } from "../../../../_metronic/helpers";

const initialState:any = {
  categories: [],
  loading: false,
  pagination: {},
  showConfirmModal: false,
  usersPerPage:LIMIT,
  currentPage:CURRENT_PAGE
};

const categories = createSlice({
  name: 'categoriesSlice',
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
      state.categories = []
    }
  },
  extraReducers: (builder: any) => {
    builder
      .addCase(Fetchcatgories.pending, (state: any) => {
        state.loading = true;
      })
      .addCase(Fetchcatgories.fulfilled, (state: any, { payload }: any) => {
        state.categories = payload.data
        state.pagination = payload.pagination
        state.loading = false
      })
      .addCase(Fetchcatgories.rejected, (state: any, action: any) => {
        state.loading = false;
      })
  }
});

export const {setEmptyList} = categories.actions;
export const categoriesReducer = categories.reducer;
