import { createSlice } from "@reduxjs/toolkit";

const initialState = { rows: 3, cols: 3, matrixA: [], matrixB: [] };

const matrixSlice = createSlice({
  name: "matrixSlice",
  initialState,
  reducers: {
    setDimensions: (state, action) => {
      const { rows, cols } = action.payload;
      state.rows = rows;
      state.cols = cols;

      state.matrixA = Array.from({ length: rows }, () =>
        Array(cols).fill(0)
      )

      state.matrixB = Array.from({ length: rows }, () =>
        Array(cols).fill(0)
      )
    },

    updateMatrixA: (state, action) => {
      const { row, col, value } = action.payload;
      state.matrixA[row][col] = value;
    },

    updateMatrixB: (state, action) => {
      const { row, col, value } = action.payload;
      state.matrixB[row][col] = value;
    }
  }
})

export default matrixSlice.reducer;

export const { setDimensions, updateMatrixA, updateMatrixB } = matrixSlice.actions;