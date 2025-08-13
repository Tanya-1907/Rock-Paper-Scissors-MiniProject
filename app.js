let userScore = 0;
let compScore=0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () =>{
    const options = ["rock" , "paper" , "scissors"];
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx];
};
const drawGame = ()=> {
    msg.innerText = "It's a draw! 🤝";
    msg.style.color = "#bbb73fff";
    msg.style.backgroundColor = "pink";
};

const showWinner = (userWin , userchoice , compChoice) =>{
    if(userWin){
        userScore++;
        userScorePara.innerText =userScore;
        msg.innerText = `You Win! 🎉 ${userchoice} beats ${compChoice}`;
        msg.style.color = "#2a0e86ff";
        msg.style.backgroundColor="green";
    }else{
        compScore++;
        compScorePara.innerText=compScore;
        msg.innerText = `You Lose😢 ${compChoice} beats your ${userchoice}`;
        msg.style.color = "red";
        msg.style.backgroundColor="white";
    };
};



const playGame = (userchoice)=>{
    console.log("user choice = ", userchoice);
    //generate computer choice
    const compChoice = genCompChoice();
    console.log("comp choice = " , compChoice);

    if (userchoice === compChoice){
        drawGame();
    }else{
        let userWin = true;
        if(userchoice === "rock"){
            userWin = compChoice === "paper" ? false : true;
        }else if(userchoice === "paper"){
            userWin = compChoice === "scissors" ? false : true;
        }else{
            userWin = compChoice === "rock" ? false: true;
        }
        showWinner(userWin , userchoice , compChoice);
    }
    


};




choices.forEach((choice) => {
    // console.log(choice);
    choice.addEventListener("click",() => {
        const userchoice = choice.getAttribute("id");
        // console.log("choice was clicking", userchoice);
        playGame(userchoice)
    });
});