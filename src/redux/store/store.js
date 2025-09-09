import { configureStore } from "@reduxjs/toolkit";
import matrixReducer from "./../slice/matrixSlice";
import matrixFuncReducer from "../slice/matrixFunction";

const store = configureStore({
    reducer: {
        matrix: matrixReducer,
        result:matrixFuncReducer
    }
})

export default store;