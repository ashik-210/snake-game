const board = document.querySelector(".board");
const startBtn = document.querySelector(".btn-start");
const modal = document.querySelector(".modal")
const startGameModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");
const restartBtn = document.querySelector(".btn-restart");
const scorElement = document.querySelector("#score");
const highScoreElement = document.querySelector("#high-score");
const timeElement = document.querySelector("#time");
const leftSide = document.querySelector(".leftward");
const rightSide = document.querySelector(".rightward");
const upSide = document.querySelector(".upward");
const downSide = document.querySelector(".downward");




let intervalId = null;
let timeinternal = null;

const blocks = [];

let highScore = JSON.parse(localStorage.getItem("highScore")) || 0;

highScoreElement.innerText = highScore;
let score = 0;
let time = `00-00`;

let direction = 'right';

let snake = [{
    x: 1,
    y: 3
}, { x: 1, y: 4 }
]

const blockSize = 50;

const cols = Math.floor(board.clientWidth / blockSize);
const rows = Math.floor(board.clientHeight / blockSize);
board.style.setProperty("--cols", cols);
board.style.setProperty("--rows", rows);

let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };



for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement("div");
        block.classList.add("block");
        board.appendChild(block);
        blocks[`${row}-${col}`] = block

    }
}

function render() {
    let head = null;
    blocks[`${food.x}-${food.y}`].classList.add('food');
    if (direction === 'left') {
        head = { x: snake[0].x, y: snake[0].y - 1 }
    }
    else if (direction === 'right') {
        head = { x: snake[0].x, y: snake[0].y + 1 }
    }
    else if (direction === 'down') {
        head = { x: snake[0].x + 1, y: snake[0].y }
    }
    else if (direction === 'up') {
        head = { x: snake[0].x - 1, y: snake[0].y }
    }
    //out of boundery logic
    if (head.x < 0 || head.x >= rows || head.y >= cols || head.y < 0) {
        modal.style.display = "flex";
        startGameModal.style.display = "none";
        gameOverModal.style.display = "flex";
        clearInterval(intervalId);
        return;
    }

    // food consume logic here
    if (head.x == food.x && head.y == food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove('food');
        food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
        blocks[`${food.x}-${food.y}`].classList.add('food');
        snake.unshift(head);
        score +=10;
        scorElement.innerText = score;
        if (score > highScore) {
            highScore = score;
            localStorage.setItem("highScore",JSON.stringify(highScore));
        }
    }
    snake.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill')
    })
    snake.unshift(head)
    snake.pop()
    snake.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.add('fill')
    })
}



startBtn.addEventListener("click", () => {
    modal.style.display = "none";
    intervalId = setInterval(() => {
        render()
    }, 300);
    timeinternal = setInterval(()=>{
        let [min,sec] = time.split("-").map(Number);
        if (sec > 59) {
            min+=1;
            sec = 0;
        }
        else{
            sec+=1;
        }
        time = `${min}-${sec}`;
        timeElement.innerText = time;
    },1000)
});
restartBtn.addEventListener("click", restartGame)

function restartGame() {
    blocks[`${food.x}-${food.y}`].classList.remove('food');
    snake.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill')
    });
    modal.style.display = "none";
    time =`00-00`;
    score = 0;
    scorElement.innerText = score;
    highScoreElement.innerText = highScore;
    timeElement.innerText = time;

    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
    blocks[`${food.x}-${food.y}`].classList.add('food');
    snake = [{
        x: 1,
        y: 3
    }, { x: 1, y: 4 }
    ];
    direction = "down"
    
    intervalId = setInterval(() => {
        render()
    }, 300);
}

addEventListener("keydown", (event) => {
    if (event.key == "ArrowDown") {
        direction = "down"
    }
    else if (event.key == "ArrowUp") {
        direction = "up"
    } else if (event.key == "ArrowLeft") {
        direction = "left"
    } else if (event.key == "ArrowRight") {
        direction = "right"
    }



});

leftSide.addEventListener("click",()=>{
    direction = "left"
})
rightSide.addEventListener("click",()=>{
    direction = "right"
})
upSide.addEventListener("click",()=>{
    direction = "up"
})
downSide.addEventListener("click",()=>{
    direction = "down"
})