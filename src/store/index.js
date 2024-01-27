import { configureStore } from "@reduxjs/toolkit";
import { apiSlice, apiSliceHrms, apiSliceRegional } from "../utils/mainApiQuery";
import themeReducer from "./reducers/theme";
import authReducer from '../store/reducers/authSlice';
import employeeReducer from "./reducers/employee";


export const store = configureStore({
    reducer: {
        [apiSlice.reducerPath]: apiSlice.reducer,
        [apiSliceRegional.reducerPath]: apiSliceRegional.reducer,
        [apiSliceHrms.reducerPath]: apiSliceHrms.reducer,
        theme: themeReducer,
        auth: authReducer,
        employee: employeeReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({ serializableCheck: false }).concat(
            apiSlice.middleware,
            apiSliceRegional.middleware,
            apiSliceHrms.middleware
        ),
    devTools: true,
})