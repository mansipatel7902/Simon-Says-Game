let gameSeq=[];
let userSeq=[];
let color=["pink","green","blue","yellow"];

let started=false;
let level=0;
let highscore=0;

let h2=document.querySelector("h2");
let button = document.querySelector("button");
button.addEventListener("click",function(){
    if(started == false){
        console.log("game is started")
        started=true;
        levelup();
    }
});

function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },1000);
}
function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },500);
}
function levelup(){
    userSeq=[];
    level++;
    h2.innerText=`level ${level}`;

    let idx = Math.floor(Math.random()*4);
    let rcol = color[idx];
    let randBtn= document.querySelector(`.${rcol}`);
    gameSeq.push(rcol);
    console.log(gameSeq);
    gameflash(randBtn);
}
let h3 = document.querySelector("h3");
function reset(){
    let score = level - 1;

    if (score > highscore) {
        highscore = score;
    }

    h3.innerHTML = `your high score is : ${highscore}`;

    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
function checkbtn(idx){
    if(gameSeq[idx]==userSeq[idx]){
        if(gameSeq.length==userSeq.length) {
            setTimeout(levelup,500);
        }
    } else{
        h2.innerHTML=`Game Over! your score is <b>${level}</b> tap start button`;
        console.log("game over");
        let body = document.querySelector("body");
        body.classList.add("bodycolor");
        setTimeout(function(){
            body.classList.remove("bodycolor");
        },150);
        if (level > highscore) {
            highscore = level;
        }
        reset();
    }
}
function btnPress(){
    console.log(this);
    let btn = this;
    userflash(btn);
    let usercolor = btn.getAttribute("id");
    userSeq.push(usercolor);
    console.log(userSeq);
    checkbtn(userSeq.length-1);
}
let btn = document.querySelectorAll(".btn");
for(btn of btn){
    btn.addEventListener("click",btnPress)
}
