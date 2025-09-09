import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { setDimensions } from '../redux/slice/matrixSlice';

const MatrixInput = () => {
  const dispatch = useDispatch();
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);

  const handleGenerate = () => {
    dispatch(setDimensions({ rows, cols }));
  };

  return (
    <div className='flex flex-col justify-center items-center mt-3'>
      <h2>Matrix Calculator</h2>

      <p className='mt-3'>Enter Row and Column</p>
      <div className="my-2">
        <input type="number" value={rows} min="1" onChange={(e) => setRows(Number(e.target.value))} placeholder="Rows" className="border p-2 mx-1" />
        <input type="number" value={cols} min="1" onChange={(e) => setCols(Number(e.target.value))} placeholder="Cols" className="border p-2 mx-1" />
      </div>
      <button onClick={handleGenerate} className="bg-blue-500 text-white px-4 py-2 rounded">Generate</button>
    </div>
  )
}


export default MatrixInput