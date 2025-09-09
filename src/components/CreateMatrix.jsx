import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { updateMatrixA, updateMatrixB } from '../redux/slice/matrixSlice';
import { add, multiply, subtract } from '../redux/slice/matrixFunction';
import { Button, Card } from 'react-bootstrap';
import MartixOutput from './MartixOutput';

const CreateMatrix = () => {
    const { matrixA, matrixB } = useSelector((state) => state.matrix);
    const dispatch = useDispatch(),
        { result } = useSelector(state => state.result);

    return (
        <>
            <div className="flex justify-center gap-10 p-4">
                <div>
                    {matrixA.length > 0 ?
                        <h4 className="font-bold text-center">Matrix A</h4>
                        : null}

                    <table className="border-collapse border border-gray-400">
                        <tbody>
                            {matrixA.map((row, i) => (
                                <tr key={i}>
                                    {row.map((val, j) => (
                                        <td key={j} className="border border-gray-400">
                                            <input type="number" value={val} onChange={(e) => dispatch(updateMatrixA({ row: i, col: j, value: Number(e.target.value) }))}
                                                className="w-16 text-center" />
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div>
                    {matrixA.length > 0 ?
                        <h4 className="font-bold text-center">Matrix B</h4>
                        : null}

                    <table className="border-collapse border border-gray-400">
                        <tbody>
                            {matrixB.map((row, i) => (
                                <tr key={i}>
                                    {row.map((val, j) => (
                                        <td key={j} className="border border-gray-400">
                                            <input type="number" value={val} onChange={(e) => dispatch(updateMatrixB({ row: i, col: j, value: Number(e.target.value) }))}
                                                className="w-16 text-center" />
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {matrixA.length > 0 ?
                <div className="flex gap-2 justify-center mb-4">
                    {matrixA.length === matrixA[0].length ?
                        <Button variant="success" onClick={() => dispatch(multiply({ A: matrixA, B: matrixB }))}>A × B</Button>
                        : null}
                    <Button variant="success" onClick={() => dispatch(add({ A: matrixA, B: matrixB }))}>A + B</Button>
                    <Button variant="danger" onClick={() => dispatch(subtract({ A: matrixA, B: matrixB }))}>A - B</Button>
                </div> : null}

            {result &&
                <Card bg="dark" text="white" className='mx-72 flex justify-center items-center'>
                    <Card.Body>
                        <Card.Title className="text-center">Output</Card.Title>
                        <div className="bg-dark text-white p-2 rounded text-center">
                            <MartixOutput matrix={result} />
                        </div>
                    </Card.Body>
                </Card>
            }
        </>
    )
}

export default CreateMatrix