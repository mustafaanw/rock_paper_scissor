const msg = document.createElement("h2");
msg.textContent = ("Welcome to Rock, Paper, Scissors! Please enter your choice: rock, paper, or scissors.");
document.body.appendChild(msg);

let humanScore = 0;
let computerScore = 0;
let myButtons;

function getComputerChoice() {  
    let numChoice = Math.floor(Math.random() * 3) + 1;
    let computerChoice;
    switch(numChoice) {
        case 1: computerChoice = "Paper";
        break;
        case 2: computerChoice = "Rock";
        break;
        case 3: computerChoice = "Scissors";
        break;
    }
    return computerChoice;
}

function getHumanChoice() {
    myButtons = document.createElement("div");
    const rockBtn = document.createElement("button");
    const paperBtn = document.createElement("button");
    const scissorsBtn = document.createElement("button");
    rockBtn.textContent = "Rock";
    paperBtn.textContent = "Paper";
    scissorsBtn.textContent = "Scissors";

    myButtons.appendChild(rockBtn);
    myButtons.appendChild(paperBtn);
    myButtons.appendChild(scissorsBtn);
    document.body.appendChild(myButtons);

    let humanChoice;
    myButtons.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", (e) => {
            humanChoice = btn.textContent;
            myButtons.remove(); 
            document.querySelectorAll("p").forEach(p => p.remove());
            playRound(humanChoice, getComputerChoice());       
        });
    });
}

    function playRound(humanChoice, computerChoice) {
  
        const roundResult = document.createElement("p");
        roundResult.textContent = `Bot: ${computerChoice}.`;
        document.body.appendChild (roundResult);

        let result;
        if (humanChoice === computerChoice) {
            result = "tie";
        } else if ((humanChoice === "Paper" && computerChoice === "Rock") || (humanChoice === "Rock" && computerChoice === "Scissors") || (humanChoice === "Scissors" && computerChoice === "Paper")) {
            result ="win";
        } else {
            result = "lose";
        }

        if (result === "tie") {
            const roundTieMsg = document.createElement("p");
            roundTieMsg.textContent = "It's a tie!";
            document.body.appendChild(roundTieMsg);
        } else if (result === "win") {
            const roundWinMsg = document.createElement("p");
            roundWinMsg.textContent = `You win! ${humanChoice} beats ${computerChoice}.`;
            document.body.appendChild(roundWinMsg);
            humanScore++;
        } else {
            const roundLoseMsg = document.createElement("p");
            roundLoseMsg.textContent = `You lose! ${computerChoice} beats ${humanChoice}.`;
            document.body.appendChild(roundLoseMsg);
            computerScore++;
        }

        const score = document.createElement("p");
        score.textContent = `You ${humanScore} - ${computerScore} Bot`;
        document.body.appendChild(score);

        if (humanScore === 5 || computerScore === 5) {
            const endMsg = document.createElement("p");
            endMsg.textContent = humanScore === 5 ? "CONGRATULATIONS! YOU WON." : "YOU LOST! HARD LUCK.";
            document.body.appendChild(endMsg);
            humanScore = 0;
            computerScore = 0;
            const playAgain = document.createElement("button");
            playAgain.textContent = "Play Again";
            playAgain.addEventListener("click", (e)=> {
                playAgain.remove();
                document.querySelectorAll("p").forEach(p => p.remove());
                getHumanChoice();
            });
            document.body.appendChild(playAgain);
        }  else getHumanChoice();

    }
    getHumanChoice();