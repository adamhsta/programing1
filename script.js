let date = document.getElementById("day");

let timer = setInterval(setTime, 10);
let dice1img = document.getElementById("dice1");
let dice2img = document.getElementById("dice2");
let dice1label = document.getElementById("dice1-label");
let dice2label = document.getElementById("dice2-label");
let total = document.getElementById("total");
let result = document.getElementById("result");
function setTime(){
    const dates = new Date();
    let message = dates.getDate()+"/"+dates.getMonth()+"/"+dates.getFullYear() +" at " + dates.getHours()+":"+dates.getMinutes()+":"+dates.getSeconds();
    date.textContent = message;
}

document.getElementById("btn").addEventListener("click",roll);

function roll(){
    roll1 = Math.floor(Math.random()*6+1);
    roll2 = Math.floor(Math.random()*6+1);
    if(roll1 === 1){
        dice1img.src="dice-1.svg";
        dice1label.textContent = "Dice 1: 1";
    }
    if(roll1 === 2){
        dice1img.src="dice-2.svg";
         dice1label.textContent = "Dice 1: 2";
    }
    if(roll1 === 3){
        dice1img.src="dice-3.svg";
         dice1label.textContent = "Dice 1: 3";
    }
    if(roll1 === 4){
        dice1img.src="dice-4.svg";
         dice1label.textContent = "Dice 1: 4";
    }
    if(roll1 === 5){
        dice1img.src="dice-5.svg";
         dice1label.textContent = "Dice 1: 5";
    }
    if(roll1 === 6){
        dice1img.src="dice-6.svg";
         dice1label.textContent = "Dice 1: 6";
    }
    if(roll2 === 1){
        dice2img.src="dice-1.svg";
         dice2label.textContent = "Dice 2: 1";
    }
    if(roll2 === 2){
        dice2img.src="dice-2.svg";
         dice2label.textContent = "Dice 2: 2";
    }
    if(roll2 === 3){
        dice2img.src="dice-3.svg";
         dice2label.textContent = "Dice 2: 3";
    }
    if(roll2 === 4){
        dice2img.src="dice-4.svg";
         dice2label.textContent = "Dice 2: 4";
    }
    if(roll2 === 5){
        dice2img.src="dice-5.svg";
         dice2label.textContent = "Dice 2: 5";
    }
    if(roll2 === 6){
        dice2img.src="dice-6.svg";
         dice2label.textContent = "Dice 2: 6";
    }

    total.textContent = roll1 + roll2;

    if(total.textContent >=8){
        result.textContent = "You Won! Well Done!";
    } else{
        result.textContent = "You lost! Will you play again?";
    }
}