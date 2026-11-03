let gameSeq=[];
let userSeq=[];
let btns=["yellow","green","red","purple"];

let started=false;
let level=0;
let h3=document.querySelector("h3");


document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Game Started ");
        started=true;
        levelUp();
    }
});

function levelUp(){
    userSeq = [];
    level++;
    h3.innerText=`Level ${level}`;

    let randIdx=Math.floor(Math.random()*4);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    console.log(randBtn);

    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}



function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },180);
}

function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    },180);
}

function checkAns(){
    console.log("checkingggggg");
}

function btnPress(){
    let btn=this;
    userFlash(btn);
    
    userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    console.log(userSeq);

    checkAns();
}

let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}
