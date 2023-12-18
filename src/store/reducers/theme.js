import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    activeMenu: null
}

export const theme = createSlice({
    name: 'theme',
    initialState,
    reducers: {
        setActiveMenu: (state, action) => {
            state.activeMenu = action.payload
        }
    }
})

export const { setActiveMenu } = theme.actions;
export default theme.reducer;