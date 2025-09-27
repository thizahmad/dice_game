import { useState } from "react";
import './index.css'
import StartGame from "./components/StartGame";
import GamePlay from "./components/GamePlay";

function App() {
  const [gameStarted, setGameStarted] = useState(false)

  const toggleGame = () => {
    setGameStarted((prev) => (!prev))
  }
  return (
    <div>
     {gameStarted ? <GamePlay/> : <StartGame
     toggle={toggleGame}/>}
    </div>
  )
}
export default App


