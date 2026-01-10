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

//console.log(getComputerChoice());

function getHumanChoice(){
    let humanChoice = prompt("Please enter your pick: ");
    /* if (humanChoice == "rock" || humanChoice == "paper" || humanChoice == "scissors"){
        alert("Thanks for your input.");
    }
    else{
        alert("Please enter a valid pick!");
    }*/
    return humanChoice;
}

//console.log(getHumanChoice());

function playGame(){
let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){
    humanChoice = humanChoice.toLowerCase();
    if(humanChoice === computerChoice){
        console.log("It's a tie");
    }
    else if(humanChoice == "rock" && computerChoice == "paper"){
        console.log("You lose! Paper beats Rock");
        computerScore++; 
    }
    else if(humanChoice == "rock" && computerChoice == "scissors"){
        console.log("You win! rock beats scissors");
        humanScore++;
    }
    else if(humanChoice == "paper" && computerChoice == "rock"){
        console.log("You win! paper beats rock");
        humanScore++;
    }
    else if(humanChoice == "paper" && computerChoice == "scissors"){
        console.log("You lose! scissors beats paper");
        computerScore++;
    }
    else if(humanChoice == "scissors" && computerChoice == "rock"){
        console.log("You lose! rock beats scissors");
        computerScore++;
    }
    else if(humanChoice == "scissors" && computerChoice == "paper"){
        console.log("You win! scissors beats paper");
        humanScore++;
    }
}

for(let i =1; i<=5; i++){
    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
};
}
playGame();
