import { Dispatch, SetStateAction } from "react";

type cellProps = {
    key: number,
    index: number,
    cells: string[],
    setCells: Dispatch<SetStateAction<string[]>>,
    turn: string,
    setTurn: Dispatch<SetStateAction<string>>,
    isWin: boolean,
    isDraw: boolean,

};
export default function Cell({index, cells, setCells, turn, setTurn, isWin, isDraw}: cellProps){
    const handleCellClick = () => {
        if (!isWin && !isDraw)
        if (cells[index] === ""){
            const newCells = [...cells];
            newCells[index] = turn;
            setCells(newCells);
            setTurn(turn === "X" ? "O" : "X");
        }
    }


    return (
            <div className={`cell ${(cells[index] && cells[index] === "X") ? "xStyle" : "oStyle"}`}  onClick={handleCellClick}>
            {cells[index]}
        </div>
    );
}