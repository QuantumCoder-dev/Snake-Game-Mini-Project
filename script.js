const board = document.querySelector('.board');
const startButton = document.querySelector(".btn-start")
const modal = document.querySelector(".modal")
const scoreDisplay = document.getElementById("score")
const highScoreDisplay = document.getElementById("high-score")
const timeDisplay = document.getElementById("time")
const blockHeight = 50
const blockWidth = 50

const cols = Math.floor(board.clientWidth/blockWidth);
const rows = Math.floor(board.clientHeight/blockHeight);
 let intervalId = null;
 let food ={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}
const blocks = []
const snake = [{
    x: 1, y:3
}]

let score = 0;
let highScore = localStorage.getItem("highScore")||0;
highScoreDisplay.textContent=highScore;

let seconds = 0;
let timerId = null;


let direction = 'down'

for(let row = 0; row < rows; row++){
    for(let col=0;  col < cols;  col++){
        const block = document.createElement('div');
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${row}-${col}`] = block
    }
}
function render(){
    let head = null
    
   blocks[`${food.x}-${food.y}`].classList.add("food")

    if(direction === "left"){
        head =  {x:snake[0].x,y:snake[ 0 ].y-1}
    } else if( direction === "right"){
        head =  {x:snake[0].x,y:snake[ 0 ].y+1}
    } else if(direction === "down"){
        head =  {x:snake[0].x+1,y:snake[ 0 ].y}
    } else if(direction === "up"){
        head =  {x:snake[0].x-1,y:snake[ 0 ].y}
    }

    if(head.x <0 || head.x >= rows || head.y <0 ||head.y >= cols){
        showGameOverModal();
        clearInterval(intervalId);
        clearInterval(timerId);
    }

    if(head.x==food.x && head.y==food.y){
        blocks[`${food.x}-${food.y}`].classList.remove("food")
        food ={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}
       blocks[`${food.x}-${food.y}`].classList.add("food")
    
       snake.unshift(head)
    
        score+=10;
        scoreDisplay.textContent=score;

        
        highScore = parseInt(highScore) + 10;
        highScoreDisplay.textContent=highScore;
        localStorage.setItem("highScore",highScore);
    }

  
   snake.forEach(segment =>{
     blocks[`${segment.x}-${segment.y}`].classList.remove("fill")
   })
    
    snake.unshift(head)
    snake.pop()
 snake.forEach(segment=>{
    blocks[`${segment.x}-${segment.y}`].classList.add("fill")
    })
}

startButton.addEventListener("click",()=>{
    modal.style.display = "none"
    clearInterval(intervalId);
    clearInterval(timerId);
    intervalId = setInterval(() => { render() },300)
    
    

    score=0;
    seconds = 0;
    scoreDisplay.textContent = score;
    timeDisplay.textContent="00:00"


    timerId=setInterval(()=>{
        seconds++;
        const mins = Math.floor(seconds/60);
        const secs = seconds % 60;
        timeDisplay.textContent=`${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    },1000);

});


addEventListener("keydown",(event)=>{
    if(event.key == "ArrowUp"){
        direction="up"
    }else if(event.key == "ArrowDown"){
        direction="down"
    }else if(event.key=="ArrowRight"){
        direction="right"
    }else if(event.key=="ArrowLeft"){
        direction="left"
    }
});
function showGameOverModal() {
  clearInterval(intervalId);
  clearInterval(timerId);

  // Modal show karna
  const gameOverModal = document.getElementById("gameover-modal");
  const finalScore = document.getElementById("final-score");
  const finalHighScore = document.getElementById("🏆final-highscore");
  finalScore.textContent = score;
  finalHighScore.textContent=highScore;

  gameOverModal.style.display = "flex";

  // Restart button ka logic
  const restartBtn = document.getElementById("restart-btn");
  restartBtn.addEventListener("click", () => {
    gameOverModal.style.display = "none";
    location.reload();
  });
}
