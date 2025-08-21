import { createSlice } from "@reduxjs/toolkit";
import { CURRENT_PAGE, LIMIT } from "../../../../_metronic/helpers";


const initialState:any = {
  loading: false,
  settingsInfo: {},
  selectedRow: {},
  confirmDeleteModal: false
};


const settingCommonSlice = createSlice({
  name: 'settingCommonSlice',
  initialState,
  reducers: {
    setSettings: (state, { payload }) => {
      state.settingsInfo = payload
    },
    setSelectedRow: (state, { payload }) => {
      state.selectedRow = payload
    },
    setConfirmDeleteModal: (state, {payload}) => {
      state.confirmDeleteModal = payload;
    },
  },

});

export const { setSettings, setSelectedRow,setConfirmDeleteModal } = settingCommonSlice.actions

export const settingCommonReducer = settingCommonSlice.reducer
