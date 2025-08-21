import { createSlice } from "@reduxjs/toolkit";
import { ForgetPasswordAction, login, ResetPassword } from "./authActions";


const initialState = {
  name: null,
  token: null,
  error: null,
  loading: false,
  isAuthenticated: false,
  userDetails: { email: '' }
};


const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logoutLocalDetails: (state) => {
      state.name = null
      state.token = null
      state.error = null
      state.loading = false
      state.isAuthenticated = false
    },

    setEmail: (state, { payload }) => {
      state.userDetails['email'] = payload
    }
  },
  extraReducers: (builder: any) => {
    builder
      .addCase(login.pending, (state: any) => {
        state.loading = true;
      })
      .addCase(login.fulfilled, (state: any, action: any) => {
        const { name, accessToken } = action.payload.data;
        localStorage.setItem('token', accessToken);
        state.loading = false
        state.isAuthenticated = true
        state.token = accessToken
        state.name = name
      })
      .addCase(login.rejected, (state: any, action: any) => {
        state.loading = false;
        state.error = action?.payload?.error;
      })

  }
});

const forgetPassword = createSlice({
  name: 'forgetPassword',
  initialState,
  reducers: {
  

    
  },
  extraReducers: (builder: any) => {
    builder
      .addCase(ForgetPasswordAction.pending, (state: any) => {
        state.loading = true;
      })
      .addCase(ForgetPasswordAction.fulfilled, (state: any, action: any) => {
      
        state.loading = false
      })
      .addCase(ForgetPasswordAction.rejected, (state: any, action: any) => {
        state.error = action.payload.error;
        state.loading = false;
      })

  }
});

const resetPassword = createSlice({
  name: 'resetPassword',
  initialState,
  reducers: {
  

    
  },
  extraReducers: (builder: any) => {
    builder
      .addCase(ResetPassword.pending, (state: any) => {
        state.loading = true;
      })
      .addCase(ResetPassword.fulfilled, (state: any, action: any) => {
      
        state.loading = false
      })
      .addCase(ResetPassword.rejected, (state: any, action: any) => {
        state.error = action.payload.error;
        state.loading = false;
      })

  }
});

export const { logoutLocalDetails, setEmail } = authSlice.actions;

export const authReducer = authSlice.reducer;
export const forgetPasswordReducer = forgetPassword.reducer
export const resetPasswordReducer = resetPassword.reducer