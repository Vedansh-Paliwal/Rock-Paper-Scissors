let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector(".msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#computer-score");

const genComputerChoice = () => {
    let options = ["rock","paper","scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const resetMsgClasses = () => {
    msg.classList.remove("green", "red", "draw");
};

const drawGame = (userChoice) => {
    resetMsgClasses();
    msg.classList.add("draw");
    msg.innerText = `Game was a DRAW! You both choose ${userChoice}`;
}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        resetMsgClasses();
        msg.classList.add("green");
        msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
    }
    else {
        compScore++;
        compScorePara.innerText = compScore;
        resetMsgClasses();
        msg.classList.add("red");
        msg.innerText = `You Loose! ${compChoice} beats ${userChoice}`;
    }
};

const playGame = (userChoice) => {
    const compChoice = genComputerChoice();

    if(userChoice === compChoice){
        drawGame(userChoice);
    }
    else {
        let userWin = true;
        if(userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        }
        else if(userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        }
        else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});