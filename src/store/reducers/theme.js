import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    activeMenu: null,
    roleMenu: [],
}

export const theme = createSlice({
    name: 'theme',
    initialState,
    reducers: {
        setActiveMenu: (state, action) => {
            state.activeMenu = action.payload;
        },
        setRoleMenu: (state, action) => {
            state.roleMenu = action.payload;
        }
    }
})

export const { setActiveMenu, setRoleMenu } = theme.actions;

export const selectCurrentRoleMenu = (state) => state.theme.roleMenu;

export default theme.reducer;