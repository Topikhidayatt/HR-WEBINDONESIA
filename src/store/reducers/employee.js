import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    data: []
}

export const employee = createSlice({
    name: 'employee',
    initialState,
    reducers: {
        setEmployee: (state, action) => {
            state.data = action.payload;
        }
    }
})

export const { setEmployee } = employee.actions;

export const selectEmployee = (state) => state.employee.data;

export default employee.reducer;