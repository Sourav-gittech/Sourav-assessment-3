import { createSlice } from "@reduxjs/toolkit";
import * as math from "mathjs";

const initialState = { result: null };

export const matrixFunc = createSlice({
    name: "matrixFunc",
    initialState,
    reducers: {
        multiply: (state, action) => {
            const { A, B } = action.payload;
            // console.log(A, B);

            state.result = math.multiply(A, B);
        },
        add: (state, action) => {
            const { A, B } = action.payload;
            // console.log(A, B);

            state.result = math.add(A, B);
        },
        subtract: (state, action) => {
            const { A, B } = action.payload;
            // console.log(A, B);

            state.result = math.subtract(A, B);
        }
    }
})

export default matrixFunc.reducer;

export const { multiply, add, subtract } = matrixFunc.actions;
