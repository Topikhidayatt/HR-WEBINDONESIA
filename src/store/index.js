import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "../utils/mainApiQuery";
import themeReducer from "./reducers/theme";
import authReducer from '../store/reducers/authSlice';
import employeeReducer from "./reducers/employee";


export const store = configureStore({
    reducer: {
        [apiSlice.reducerPath]: apiSlice.reducer,
        theme: themeReducer,
        auth: authReducer,
        employee: employeeReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({ serializableCheck: false }).concat(
            apiSlice.middleware
        ),
    devTools: true,
})