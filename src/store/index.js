import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./reducers/theme"
import { apiSlice } from "../utils/mainApiQuery";
import authReducer from '../store/reducers/authSlice';

export const store = configureStore({
    reducer: {
        [apiSlice.reducerPath]: apiSlice.reducer,
        theme: themeReducer,
        auth: authReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({ serializableCheck: false }).concat(
            apiSlice.middleware
        ),
    devTools: true,
})