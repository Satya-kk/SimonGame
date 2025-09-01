let gameSeq = [];
let userSeq = [];

let started = false;
let level = 0;
let h2 = document.querySelector("h2");
let btns = ["yellow","red","green","blue"];
let highScore = localStorage.getItem("highScore") || 0;

//Step 1 keypress->game start
document.addEventListener("keypress",function(){
    if(started ==false){
      console.log("Game Started");
      started = true;
      levelUp();  

    }
});

//Step 2 btnflash+level1
function levelUp(){
    userSeq=[];
    level++;
    h2.innerText = `Level ${level}`;
    let randIdx = Math.floor(Math.random()*4);
    let randColor = btns[randIdx];
    let randbtn = document.querySelector(`.${randColor}`)
    gameSeq.push(randColor);
    btnFlash(randbtn);
}
function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },200);
}
function btnPress(){
    let btn = this;
    btnFlash(btn);
    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkSeq(userSeq.length-1);
}
function checkSeq(idx){
    // console.log("Curr level :", level);
    
    if(userSeq[idx]==gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
           setTimeout(levelUp,500);
        }
    }else{
         if (level > highScore) {
            highScore = level;
            localStorage.setItem("highScore", highScore);
        }
        h2.innerHTML = `Game over! Your Score was <b>${level}</b> <br>Press any key to start`;
        document.querySelector("h3").innerText = `Highest Score: ${highScore}`;
        reset();
    }
}

let allbtns = document.querySelectorAll(".btn");
for(let btn of allbtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}