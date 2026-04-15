let userScore = 0;
let computerScore = 0;
let counter = 1;

let Msg = document.getElementById('msg');

let resetBtn = document.querySelector('#reset');

let resetGameContainer = document.querySelector('.resetgame');

const choices = document.querySelectorAll('.choice');


const getComputerChoice = () => {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

const drawgame = ()=>{
    console.log("It's a draw!");
    Msg.innerHTML = "It's a draw!";
    Msg.style.backgroundColor = "gray";
}

const showWinner = (userWin, userChoice, computerChoice) => {
    if(userWin){
        console.log("User wins!");
        Msg.innerHTML = `You win! you chose ${userChoice} beats ${computerChoice}`;
        userScore++;
        document.getElementById('user-score').innerHTML = userScore;
        Msg.style.backgroundColor = "green";

    }else {
        console.log("Computer wins!");
        Msg.innerHTML = `Computer wins! ${computerChoice} beats ${userChoice}`;
        computerScore++;
        document.getElementById('computer-score').innerHTML = computerScore;
        Msg.style.backgroundColor = "red";

    }
}

const playGame = (userChoice) => {

    console.log("User choice = ", userChoice);
    //Generate computer choice
    const computerChoice = getComputerChoice();
    console.log("Computer choice = ", computerChoice);

    if(userChoice === computerChoice){
        drawgame();
    }else {
        let userWin = true;
        if(userChoice === 'rock'){
            //scissrors lose, paper win
            userWin = computerChoice === "paper" ? false : true;
        }else if(userChoice === 'paper'){
            //rock lose, scissors win
            userWin = computerChoice === "scissors" ? false : true;
        }else if(userChoice === 'scissors'){
            userWin = computerChoice === "rock" ? false : true;
        }
        showWinner(userWin,userChoice, computerChoice);  
    }
};



const gameOver = (counter) => {
    choices.forEach((choice) => {
        choice.addEventListener('click', () => {
            if(counter > 10){
                return;
            }
            document.getElementById('counter').innerHTML = `Round: ${counter}`;
            const userChoice = choice.getAttribute('id');
            console.log("Choice was clicked", userChoice);
            playGame(userChoice);  
            counter++;
            if(counter > 10){
                declaringFinalWinner();
            }
        });
    });
};

    



const declaringFinalWinner = () => {
    if(userScore > computerScore){
        Msg.innerHTML = `Congratulations! You are the final winner with a score of ${userScore} to ${computerScore}.`;
        Msg.style.backgroundColor = "green";
    }else if(computerScore > userScore){
        Msg.innerHTML = `Computer is the final winner with a score of ${computerScore} to ${userScore}. Better luck next time!`;
        Msg.style.backgroundColor = "red";
    }else {
        Msg.innerHTML = `It's a tie! Both you and the computer have a score of ${userScore}.`;
        Msg.style.backgroundColor = "gray";
    }
    resetGameContainer.classList.remove('hide');

}

const resetGame = () => {
    userScore = 0;
    computerScore = 0;
    counter = 1;
    document.getElementById('user-score').innerHTML = userScore;
    document.getElementById('computer-score').innerHTML = computerScore;
    Msg.innerHTML = "Start playing!";
    Msg.style.backgroundColor = "black";
    resetGameContainer.classList.add('hide');
    gameOver(counter);
}


resetBtn.addEventListener('click', resetGame);
gameOver(counter);

