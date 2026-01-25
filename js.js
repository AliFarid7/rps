function getComputerChoice(){
    let x = Math.floor(Math.random() * 3);
    let computerChoice;
    if(x == 0){
        computerChoice = "rock";
    }
    else if(x ==1){
        computerChoice = "paper";
    }
    else{
        computerChoice = "scissors";
    }
    return computerChoice;
}

function playGame(){
let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){
    humanChoice = humanChoice.toLowerCase();
    if(humanChoice === computerChoice){
        resultsDiv.textContent =("It's a tie");
    }
    else if(humanChoice == "rock" && computerChoice == "paper"){
        resultsDiv.textContent =(`Computer picked 📄 You lose! 📄 beats 🪨`);
        computerScore++; 
    }
    else if(humanChoice == "rock" && computerChoice == "scissors"){
        resultsDiv.textContent =("Computer picked ✂️ You win! 🪨 beats ✂️");
        humanScore++;
    }
    else if(humanChoice == "paper" && computerChoice == "rock"){
        resultsDiv.textContent =("Computer picked 🪨 You win! 📄 beats 🪨");
        humanScore++;
    }
    else if(humanChoice == "paper" && computerChoice == "scissors"){
        resultsDiv.textContent =("Computer picked ✂️ You lose! ✂️ beats 📄");
        computerScore++;
    }
    else if(humanChoice == "scissors" && computerChoice == "rock"){
        resultsDiv.textContent =("Computer picked 🪨 You lose! 🪨 beats ✂️");
        computerScore++;
    }
    else if(humanChoice == "scissors" && computerChoice == "paper"){
        resultsDiv.textContent =("Computer picked 📄 You win! ✂️ beats 📄");
        humanScore++;
    }
}

let humanSelection;
let computerSelection;

const rockButton = document.createElement("button");
const paperButton = document.createElement("button");
const scissorsButton = document.createElement("button");
const resultsDiv = document.createElement("div");
const scoreDiv = document.createElement("div");
const finalResultDiv = document.createElement("div");
const restartGameButton = document.createElement("button");
rockButton.textContent = "🪨";
paperButton.textContent = "📄";
scissorsButton.textContent = "✂️";
restartGameButton.textContent = "🔄 Restart game";
const myContainer = document.querySelector(".container");
const myButtonsContainer = document.querySelector(".button-container");

let roundsPlayed = 0;

rockButton.addEventListener("click", () =>{
    humanSelection = "rock";
    computerSelection = getComputerChoice()
    playRound(humanSelection, computerSelection);
    scoreDiv.textContent = `The current score is Player: ${humanScore} - Computer: ${computerScore}`;
    roundsPlayed++;
    if (humanScore < 5 && computerScore < 5) {
    finalResultDiv.textContent = `Round ${roundsPlayed}`;
}  else if (humanScore >= 5 && computerScore < 5){
    finalResultDiv.textContent = `Game Over! You Win! Final Score: Player: ${humanScore} - Computer: ${computerScore} `;
    rockButton.disabled = true;
    paperButton.disabled = true;
    scissorsButton.disabled = true;
}
else if(humanScore < 5 && computerScore >= 5){
    finalResultDiv.textContent = `Game Over! You Lose! Final Score: Player: ${humanScore} - Computer: ${computerScore} `;
    rockButton.disabled = true;
    paperButton.disabled = true;
    scissorsButton.disabled = true;
}
});

paperButton.addEventListener("click", () =>{
    humanSelection = "paper";
    computerSelection = getComputerChoice()
    playRound(humanSelection, computerSelection);
    scoreDiv.textContent = `The current score is Player: ${humanScore} - Computer: ${computerScore}`;
    roundsPlayed++;
    if (humanScore < 5 && computerScore < 5) {
    finalResultDiv.textContent = `Round ${roundsPlayed}`;
}  else if (humanScore >= 5 && computerScore < 5){
    finalResultDiv.textContent = `Game Over! You Win! Final Score: Player: ${humanScore} - Computer: ${computerScore} `;
    rockButton.disabled = true;
    paperButton.disabled = true;
    scissorsButton.disabled = true;
}
else if(humanScore < 5 && computerScore >= 5){
    finalResultDiv.textContent = `Game Over! You Lose! Final Score: Player: ${humanScore} - Computer: ${computerScore} `;
    rockButton.disabled = true;
    paperButton.disabled = true;
    scissorsButton.disabled = true;
}
}); 

scissorsButton.addEventListener("click", () =>{
    humanSelection = "scissors";
    computerSelection = getComputerChoice()
    playRound(humanSelection, computerSelection);
    scoreDiv.textContent = `The current score is Player: ${humanScore} - Computer: ${computerScore}`;
    roundsPlayed++;
    if (humanScore < 5 && computerScore < 5) {
    finalResultDiv.textContent = `Round ${roundsPlayed}`;
} else if (humanScore >= 5 && computerScore < 5){
    finalResultDiv.textContent = `Game Over! You Win! Final Score: Player: ${humanScore} - Computer: ${computerScore} `;
    rockButton.disabled = true;
    paperButton.disabled = true;
    scissorsButton.disabled = true;
}
else if(humanScore < 5 && computerScore >= 5){
    finalResultDiv.textContent = `Game Over! You Lose! Final Score: Player: ${humanScore} - Computer: ${computerScore} `;
    rockButton.disabled = true;
    paperButton.disabled = true;
    scissorsButton.disabled = true;
}
});

restartGameButton.addEventListener("click", () =>{
    humanScore = 0;
    computerScore = 0;
    roundsPlayed = 0;
    rockButton.disabled = false;
    paperButton.disabled = false;
    scissorsButton.disabled = false;
    resultsDiv.textContent = " ";
    scoreDiv.textContent = "The current score is Player: 0 - Computer: 0";
    finalResultDiv.textContent = "Round 0";
})

myButtonsContainer.appendChild(rockButton);
myButtonsContainer.appendChild(paperButton);
myButtonsContainer.appendChild(scissorsButton);
myContainer.appendChild(resultsDiv);
myContainer.appendChild(scoreDiv);
myContainer.appendChild(finalResultDiv);
myContainer.appendChild(restartGameButton);
rockButton.classList.add("game-button");
paperButton.classList.add("game-button");
scissorsButton.classList.add("game-button");
restartGameButton.classList.add("restart-button");
}
playGame();

