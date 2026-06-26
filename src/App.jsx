import { useState } from "react";
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];

    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return squares[a];
    }
  }

  return null;
}
function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
const winner = calculateWinner(squares);
  function handleClick(index) {
    const nextSquares = [...squares];

    if (nextSquares[index] || winner) {
  return;
}

    if (xIsNext) {
      nextSquares[index] = "X";
    } else {
      nextSquares[index] = "O";
    }

    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  return (
    <div>
      <h1>Tic-Tac-Toe</h1>

      <h2>
  {winner ? `Winner: ${winner}` : `Current Player: ${xIsNext ? "X" : "O"}`}
</h2>

      <div className="board">
        <div className="row">
          <button onClick={() => handleClick(0)}>{squares[0]}</button>
          <button onClick={() => handleClick(1)}>{squares[1]}</button>
          <button onClick={() => handleClick(2)}>{squares[2]}</button>
        </div>
        

        <div className="row">
          <button onClick={() => handleClick(3)}>{squares[3]}</button>
          <button onClick={() => handleClick(4)}>{squares[4]}</button>
          <button onClick={() => handleClick(5)}>{squares[5]}</button>
        </div>

        <div className="row">
          <button onClick={() => handleClick(6)}>{squares[6]}</button>
          <button onClick={() => handleClick(7)}>{squares[7]}</button>
          <button onClick={() => handleClick(8)}>{squares[8]}</button>
        </div>
      </div>
      <button
        className="restart-btn"
        onClick={() => {
          setSquares(Array(9).fill(null));
          setXIsNext(true);
        }}
      >
        Restart Game
      </button>
    </div>
  );
}

export default App;