import { combineReducers, configureStore } from "@reduxjs/toolkit";
import logger from "redux-logger";
import storage from "redux-persist/lib/storage";
import { authReducer, forgetPasswordReducer, resetPasswordReducer } from "./features/auth/authSlice";
import { partnerReducer, partnerCommonReducer} from "./features/partners/partnerSlice";
import { majorCategoryCommonReducer } from "./features/majors/majorSlice";
import { settingCommonReducer } from "./features/settings/settingSlice";
import { deliveryCommonReducer, deliveryOptionsReducer } from "./features/deliveryOptions/deliverySlice";
import { ordersReducer } from "./features/orders/orderSlice";
import { notificationsReducer } from "./features/notification/notificationSlice";
import { transactionsReducer } from "./features/transaction/transactionSlice";
import { customersReducer } from "./features/Customers/customerSlice";
import { dashboardReducer } from "./features/dashboard/dashbaordSlice";
import { categoriesReducer } from "./features/categories/categoriesSlice";
import { serviceIconsReducer } from "./features/icons/iconsSlice";
import { peakupTimingReducer } from "./features/peakupTiming/peakupTimingSlice";
import { policyDataReducer } from "./features/policies/policiesSlice";
import { persistReducer, persistStore } from "redux-persist";
import { contactusReducer } from "./features/Contactus/contactSlice";

const rootReducer = combineReducers({
  auth: authReducer,
  forgetPasswordSlice: forgetPasswordReducer,
  resetPasswordSlice: resetPasswordReducer,
  userSlice: partnerReducer,
  userCommonSlice: partnerCommonReducer,
  majorCategoryCommonSlice: majorCategoryCommonReducer,
  settingCommonSlice: settingCommonReducer,
  deliveryOptionsSlice: deliveryOptionsReducer,
  deliveryCommonSlice: deliveryCommonReducer,
  notificationsSlice: notificationsReducer, 
  ordersSlice: ordersReducer,
  transactionsSlice: transactionsReducer,
  customerSlice: customersReducer,
  dashboardSlice: dashboardReducer,
  categoriesSlice: categoriesReducer,
  serviceIconsSlice: serviceIconsReducer,
  peakupTimingSlice: peakupTimingReducer,
  policyDataSlice: policyDataReducer,
  contactusSlice: contactusReducer,
});

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['notificationsSlice'], 
};
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }).concat(logger as any),
});

export const persistor = persistStore(store); 
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
