"use client";
import { useEffect, useState } from "react";
import Cell from "./components/cell";

export default function Home() {
  const [cells, setCells] = useState(["", "", "", "", "", "", "", "", ""]);
  const [turn, setTurn] = useState("X");
  const [isWin, setIsWin] = useState(false);
  const [isDraw, setIsDraw] = useState(false);

  // check the winning/draw status
  useEffect(() => {
    const winningCombinations = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    winningCombinations.forEach(row => {
      const xWin = row.every((i) => cells[i] === "X");
      const oWin = row.every((i) => cells[i] === "O");
      if (xWin || oWin)
        setIsWin(true);
    });

    if (!cells.includes("") && !isWin)
      setIsDraw(true);

  }, [cells]);



  const resetGame = () => {
    setCells(["", "", "", "", "", "", "", "", ""]);
    setTurn("X");
    setIsWin(false);
    setIsDraw(false);
  };

  return (
    <div className={"container"}>
      <h1>Tic Tac Toe</h1>
      <div className={"board"}>
        {cells.map((cell, index) => {
          return (
            <Cell key={index} index={index} cells={cells} setCells={setCells} turn={turn} setTurn={setTurn} isWin={isWin} isDraw={isDraw} />
          );
        })}
      </div>
      {!isWin && <p className="turnMsg">{turn} should play</p>}
      {
      isWin && <div><p className="winMsg">{turn === "X" ? "O" : "X"} wins</p></div>
      }
      {
      isDraw && <div><p className="DrawMsg">Draw!</p></div>
      }
      {
        (isWin || isDraw) && <button className="resetBtn" onClick={resetGame}>ResetGame</button>
      }
    </div>
  );
}
