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
        resultsDiv.textContent =("You lose! Paper beats Rock");
        computerScore++; 
    }
    else if(humanChoice == "rock" && computerChoice == "scissors"){
        resultsDiv.textContent =("You win! rock beats scissors");
        humanScore++;
    }
    else if(humanChoice == "paper" && computerChoice == "rock"){
        resultsDiv.textContent =("You win! paper beats rock");
        humanScore++;
    }
    else if(humanChoice == "paper" && computerChoice == "scissors"){
        resultsDiv.textContent =("You lose! scissors beats paper");
        computerScore++;
    }
    else if(humanChoice == "scissors" && computerChoice == "rock"){
        resultsDiv.textContent =("You lose! rock beats scissors");
        computerScore++;
    }
    else if(humanChoice == "scissors" && computerChoice == "paper"){
        resultsDiv.textContent =("You win! scissors beats paper");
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
rockButton.textContent = "Rock";
paperButton.textContent = "Paper";
scissorsButton.textContent = "Scissors";
const mybuttonsContainer = document.querySelector("div");

let roundsPlayed = 0;

rockButton.addEventListener("click", () =>{
    humanSelection = "rock";
    computerSelection = getComputerChoice()
    playRound(humanSelection, computerSelection);
    scoreDiv.textContent = `The current score is Player: ${humanScore} - Computer: ${computerScore}`;
    roundsPlayed++;
    if (roundsPlayed <= 5) {
    finalResultDiv.textContent = `Round ${roundsPlayed} of 5`;
} else {
    finalResultDiv.textContent = `Game Over! Final Score: Player: ${humanScore} - Computer: ${computerScore} `;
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
    if (roundsPlayed <= 5) {
    finalResultDiv.textContent = `Round ${roundsPlayed} of 5`;
} else {
    finalResultDiv.textContent = `Game Over! Final Score: Player: ${humanScore} - Computer: ${computerScore} `;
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
    if (roundsPlayed <= 5) {
    finalResultDiv.textContent = `Round ${roundsPlayed} of 5`;
} else {
    finalResultDiv.textContent = `Game Over! Final Score: Player: ${humanScore} - Computer: ${computerScore} `;
    rockButton.disabled = true;
    paperButton.disabled = true;
    scissorsButton.disabled = true;
}
});

mybuttonsContainer.appendChild(rockButton);
mybuttonsContainer.appendChild(paperButton);
mybuttonsContainer.appendChild(scissorsButton);
mybuttonsContainer.appendChild(resultsDiv);
mybuttonsContainer.appendChild(scoreDiv);
mybuttonsContainer.appendChild(finalResultDiv);
}
playGame();

