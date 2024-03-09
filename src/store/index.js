import { configureStore } from "@reduxjs/toolkit";
import { apiSlice, apiSliceCompany, apiSliceHrms, apiSliceRegional } from "../utils/mainApiQuery";
import themeReducer from "./reducers/theme";
import authReducer from '../store/reducers/authSlice';
import employeeReducer from "./reducers/employee";

export const store = configureStore({
    reducer: {
        [apiSlice.reducerPath]: apiSlice.reducer,
        [apiSliceHrms.reducerPath]: apiSliceHrms.reducer,
        [apiSliceCompany.reducerPath]: apiSliceCompany.reducer,
        [apiSliceRegional.reducerPath]: apiSliceRegional.reducer,
        theme: themeReducer,
        auth: authReducer,
        employee: employeeReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({ serializableCheck: false }).concat(
            apiSlice.middleware,
            apiSliceCompany.middleware,
            apiSliceRegional.middleware,
            apiSliceHrms.middleware
        ),
    devTools: true,
})