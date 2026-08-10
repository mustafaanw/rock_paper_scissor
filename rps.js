function getComputerChoice() {  
    let numChoice = Math.floor(Math.random() * 3) + 1;
    let computerChoice;
    switch(numChoice) {
        case 1: computerChoice = "paper";
        break;
        case 2: computerChoice = "rock";
        break;
        case 3: computerChoice = "scissors";
        break;
    }
    return computerChoice;
}

function getHumanChoice() {
let playerChoice = prompt("Welcome to Rock, Paper, Scissors! Please enter your choice: rock, paper, or scissors.");
return playerChoice;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        humanChoice = (humanChoice.toLowerCase()).replace(humanChoice.charAt(0), (humanChoice.charAt(0)).toUpperCase());
        computerChoice = computerChoice.replace(computerChoice.charAt(0), computerChoice.charAt(0).toUpperCase());
        
        console.log(`Bot: ${computerChoice}.`);
        let result;
        if (humanChoice === computerChoice) {
            result = "tie";
        } else if ((humanChoice === "Paper" && computerChoice === "Rock") || (humanChoice === "Rock" && computerChoice === "Scissors") || (humanChoice === "Scissors" && computerChoice === "Paper")) {
            result ="win";
        } else {
            result = "lose";
        }

        if (result === "tie") {
            console.log("It's a tie!");
        } else if (result === "win") {
            console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
            humanScore++;
        } else {
            console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
            computerScore++;
        }

        console.log(`You ${humanScore} - ${computerScore} Bot`);
    }

    for(let round = 1; round <= 5; round++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }
    if (humanScore > computerScore) {
        console.log("CONGRATULATIONS! YOU WON.")
    } else if (humanScore < computerScore) {
        console.log("YOU LOST! HARD LUCK.");
    } else {
        console.log("THE GAME IS A TIE!");
    }
}

playGame();