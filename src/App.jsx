import { useState } from "react";
import { useRef } from "react";
import { useEffect } from "react";
import Die from "./components/Die";
import Confetti from "react-confetti";

export default function App() {
  const [diceArray, setDiceArray] = useState(() => generateNewDice());

  let gameWon =
    diceArray.every((dice) => dice.value == diceArray[0].value) &&
    diceArray.every((dice) => dice.isHeld);

  const buttonRef = useRef(null);
  useEffect(() => {
    if (gameWon) buttonRef.current.focus();
  }, [gameWon]);

  function generateNewDice() {
    const dice = new Array(10).fill(0);

    return dice.map((dice, index) => ({
      value: Math.ceil(Math.random() * 6),
      isHeld: false,
      id: index,
    }));
  }

  function toggleDice(id) {
    setDiceArray((prevDice) =>
      prevDice.map((dice) =>
        dice.id == id ? { ...dice, isHeld: !dice.isHeld } : dice
      )
    );
  }

  function rollDice() {
    if (gameWon) {
      setDiceArray(generateNewDice());
    } else {
      setDiceArray((prevDice) =>
        prevDice.map((dice) =>
          dice.isHeld ? dice : { ...dice, value: Math.ceil(Math.random() * 6) }
        )
      );
    }
  }

  const diceElems = diceArray.map((dice) => (
    <Die
      value={dice.value}
      key={dice.id}
      isHeld={dice.isHeld}
      id={dice.id}
      toggleDice={toggleDice}
    />
  ));

  return (
    <main>
      {gameWon ? <Confetti /> : null}
      <header>
        <h1>Tenzies</h1>
        <p>
          Roll until all dice are the same. Click each die to freeze it at its
          current value between rolls.
        </p>
      </header>
      <div className="die-container">{diceElems}</div>
      <button className="roll" onClick={rollDice} ref={buttonRef}>
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  );
}
