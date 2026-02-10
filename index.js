let userscore=0;
let compscore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const userScorepara=document.querySelector("#user-score");
const compScorepara=document.querySelector("#comp-score");
  

const genCompChoice=()=>{
    const options=["rock","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];
};
const drawGame=()=>{
    msg.innerText="Game was draw.play again. ";
    msg.style.backgroundColor=" #081b31";
};
const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userscore++;
        userScorepara.innerText=userscore;
        msg.innerText=`you win! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    }else{
        compscore++;
        compScorepara.innerText=compscore;
        msg.innerText=`you lose. ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red";
    }
};


const playGame=(userChoice)=>{
    console.log("user choice=",userChoice);
    //generate computer choice
    const compChoice=genCompChoice();
    
    if(userChoice===compChoice){
        //draw game
        drawGame();
    }else{
       let userWin=true;
       if(userChoice==="rock"){
        //scissors,paper
        userWin=compChoice==="paper"?false:true;
       }else if(userChoice==="paper"){
        //rock,scissors
        userWin=compChoice==="scissors"? false : true;
       }else{
        //paper,rock
        userWin=compChoice==="rock"?false:true;
       }
       showWinner(userWin,userChoice,compChoice);
    }
};

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice= choice.getAttribute("id");
       playGame(userChoice);
    });
});