"use client";
import { useState } from "react";

export default function Home() {
  const [cells, setCells] = useState(["", "x", "", "", "", "", "", "", ""]);

  return (
    <div className={"container"}>
      <h3>Tic Tac Toe</h3>
      <div className={"board"}>
        {cells.map((cell, index) => {
          return (
            <div key={index} className="cell">
              {cells[index]}
            </div>
          );
        })}
      </div>
    </div>
  );
}
