"use client";
import { useState } from "react";
import Cell from "./components/cell";

export default function Home() {
  const [cells, setCells] = useState(["", "", "", "", "", "", "", "", ""]);
  const [turn, setTurn] = useState("X");

  return (
    <div className={"container"}>
      <h3>Tic Tac Toe</h3>
      <div className={"board"}>
        {cells.map((cell, index) => {
          return (
            <Cell key={index} index={index} cells={cells} setCells={setCells} turn={turn} setTurn={setTurn}/>
          );
        })}
      </div>
    </div>
  );
}
