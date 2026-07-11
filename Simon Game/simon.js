let gameSeq = [];
let userSeq = [];
let hscore = [];

let btns = ["yellow","red","purple","green"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started == false){
        console.log("game is started");
        started = true;

        levelUp();
    }
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },1000);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    //random btn choose
    let randIdx = Math.floor(Math.random()*3);
    let randColor = btns[randIdx];
    let randbtn = document.querySelector(`.${randColor}`);

    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randbtn);
}

function checkAns(idx) {
    if(userSeq[idx] === gameSeq[idx] ){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000);
        }
    // } else {
    //     hscore.push(level);
    //     let largest = 0;
    //     for(let i=0;i<hscore.length;i++){
    //         if(largest<hscore[i]){
    //             largest = hscore[i];
    //         }
    //     }

    //     h2.innerHTML = `Game Over! Your score was <b>${level}</b><br> Your Highest Score :<b>${largest}</b><br>Preass any key to start`;
        
    //     document.querySelector("body").style.backgroundColor = "red";
    //     setTimeout(function() {
    //         document.querySelector("body").style.backgroundColor = "white";
    //     },150);
    //     reset();
    // }
    } else {
    hscore.push(level);
    let largest = Math.max(...hscore);

    h2.innerHTML = `❌ Wrong Button! <br> Your Score: <b>${level}</b> <br> Highest Score: <b>${largest}</b> <br>Press any key to restart`;
    h2.classList.add("game-over-text");

    document.body.classList.add("game-over");

    setTimeout(() => {
        document.body.classList.remove("game-over");
        h2.classList.remove("game-over-text");
    }, 1000);

    reset();
    }

}

function btnPress(){
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns) {
    btn.addEventListener("click",btnPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}