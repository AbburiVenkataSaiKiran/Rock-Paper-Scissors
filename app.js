let choices= document.querySelectorAll(".choice");
let result=document.querySelector(".msg");
let newGame=document.querySelector("#newgame");
let reset=document.querySelector("#reset");
let bs= document.querySelector(".bscore");
let us= document.querySelector(".pscore");
let botScore=0;
let userScore=0;
let userchoice;
let bot;
let ms="";

newGame.addEventListener("click",()=> n());
reset.addEventListener("click",()=> r());

function r(){
    location.reload();
}

function n(){
    for(let c of choices){
        c.style.pointerEvents="auto";
    }
    userchoice.classList.remove("select");
    result.innerText="Choose your Move!";
    result.classList.remove("draw", "win", "lose");
}

for(let c of choices){
    c.addEventListener("click",()=> select(c));
    
}

function select(choice){
    userchoice= choice;
    choice.classList.add("select");
    for(let c of choices){
        c.style.pointerEvents = "none";
    }
    winner(choice);
}
function botchoice(){
    const choices= ["Rock", "Paper", "Scissors"];
    const choice= choices[Math.floor(Math.random()*choices.length)];
    return choice;
}
function winner(choice){
    let user= choice.id;
    bot=botchoice();
    if(bot === user){
        ms="It's a Tie!";
        result.classList.add("draw");
    }
    else if(user==="Rock" && bot==="Scissors" || 
            user==="Paper" && bot==="Rock" || 
            user==="Scissors" && bot==="Paper"){
             ms="You Win!";
                userScore++;
                us.innerText=userScore;
                result.classList.add("win");
    }
    else{
        ms="You Lose!";
        botScore++;
        bs.innerText=botScore;
        result.classList.add("lose");
    }
    result.innerText="You chose " + user + ", Bot chose " + bot + ". " + ms;
}