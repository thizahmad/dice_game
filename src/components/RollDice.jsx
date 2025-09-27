import { useState } from "react"
import styled from "styled-components"

const RollDice = ({rollDice, currentDice}) => {

    
  return (
    <RollDiceContainer>
        <div className="dice"
        onClick={rollDice}>
            <img src={`/images/dice/dice_${currentDice}.png`} alt="dice_1" />
        </div>
        <p>Click on Dice to roll</p>
        {/* <div className="buttonDiv">
            <Button> Reset Score</Button>
            <Button>Show Rules</Button>
        </div> */}
    </RollDiceContainer>
  )
}

export default RollDice

const RollDiceContainer = styled.div`
margin-top: 48px;
display: flex;
flex-direction: column;;
justify-content: center;
align-items: center;
p {
    font-size: 24px;
}
.dice{
    cursor: pointer;
}
/* .buttonDiv{
    display: flex;
    flex-direction: column;
    
} */
`
// const Button = styled.button`
// background-color: black;
// color: white;
// max-width: 250px;
// `