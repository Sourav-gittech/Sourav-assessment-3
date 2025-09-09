import React from "react";

const MartixOutput = ({ matrix, setMatrix }) => {

    const handleChange = (row, col, value) => {
        const updated = matrix.map((r, i) =>
            r.map((c, j) => (i === row && j === col ? Number(value) || 0 : c))
        );
        setMatrix(updated);
    };

    return (
        <table className="border-collapse border border-gray-400">
            <tbody>
                {matrix.map((row, i) => (
                    <tr key={i}>
                        {row.map((val, j) => (
                            <td key={j} className="border border-gray-400">
                                <input type="number" value={val} onChange={(e) => handleChange(i, j, e.target.value)}
                                    className="w-16 text-center" readOnly/>
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

export default MartixOutput;