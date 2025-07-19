let gameBoard = document.querySelector("#game-board");
let snake = [];
let food = { x: 0, y: 0 };
let dx = 0;
let dy = 0;
const boardSize = 400; // pixels
let score = 0;
let cellSize = 20;
let intervalTime = 200;
let intervalId;
let lastDirection = "";

//Sound
const foodSound = new Audio("food.mp3");
const gameOverSound = new Audio("gameover.mp3");
const moveSound = new Audio("move.mp3");

document.getElementById("level-select").addEventListener("change", function () {

  const selectedValue = this.value; // always a string
  console.log(selectedValue);

  if (selectedValue == "easy") {
    intervalTime = 200;
  }
  if (selectedValue == "med") {
    intervalTime = 150;
  }
  if (selectedValue == "hard") {
    intervalTime = 100;
  }

  if (selectedValue == "veryhard") {
    intervalTime = 50;
  }
});

let star_btn = document.querySelector("#start-game-btn");

star_btn.addEventListener("click", () => {
  console.log("hi");
  startGame();
  star_btn.style.display = "none";
});

document.addEventListener("keydown", changeDirection);

function startGame() {
  // reset the start position
  snake = [{ x: 0, y: 0 }];

  // Initial direction: moving to the right
  dx = cellSize;
  dy = 0;
  // Reset score and update on screen
  score = 0;
  document.getElementById("score").innerText = "Score: " + score;
  // Place food at random spot
  placeFood();
  lastDirection = "RIGHT";

  clearInterval(intervalId);
  // Start game loop
  intervalId = setInterval(gameLoop, intervalTime);
}

function gameLoop() {
  const head = {
    x: snake[0].x + dx,
    y: snake[0].y + dy,
  };

  // === Collision checks ===
  if (
    head.x < 0 ||
    head.x >= boardSize || // wall left/right
    head.y < 0 ||
    head.y >= boardSize ||
    collisionWithSelf(head)
    // wall top/bottom
  ) {
    clearInterval(intervalId);
    // setTimeout(() => {
    //   alert("Game Over! Final Score: 0");
    //   startGame(); // Restart game cleanly
    // }, 50); // Give browser time to show alert
    gameBoard.innerHTML = "";
    let div = document.createElement("div");
    div.classList.add("err");

    let p = document.createElement("p");

    p.innerText = "You Lost!";
    gameOverSound.play();

    let btn_restart = document.createElement("button");
    btn_restart.innerText = "Play Again";
    div.appendChild(p);
    div.appendChild(btn_restart);
    gameBoard.appendChild(div);

    btn_restart.addEventListener("click", () => {
      startGame();
    });
    return;
  }

  // === Check if food is eaten ===
  if (head.x === food.x && head.y === food.y) {
    foodSound.play();
    score++; // Increase score
    document.getElementById("score").innerText = "Score: " + score;
    placeFood(); // Place new food
    // Don't remove tail → snake grows
  } else {
    // Didn't eat food → remove last segment to keep length
    snake.pop();
  }

  // Add new head to snake
  snake.unshift(head);

  draw();
}

function draw() {
  // Clear previous drawings
  gameBoard.innerHTML = "";

  // Draw snake: each segment is a green square
  snake.forEach((segment) => {
    const div = document.createElement("div");
    div.style.left = segment.x + "px";
    div.style.top = segment.y + "px";
    div.className = "snake";
    gameBoard.appendChild(div);
  });

  // Draw food: red square
  const foodDiv = document.createElement("div");
  foodDiv.style.left = food.x + "px";
  foodDiv.style.top = food.y + "px";
  foodDiv.className = "food";
  gameBoard.appendChild(foodDiv);
}

function placeFood() {
  // Compute random cell aligned coordinates
  food.x = Math.floor(Math.random() * (boardSize / cellSize)) * cellSize;
  food.y = Math.floor(Math.random() * (boardSize / cellSize)) * cellSize;

  // Optional: ensure food doesn't spawn inside snake (for extra robustness)
  while (
    snake.some((segment) => segment.x === food.x && segment.y === food.y)
  ) {
    food.x = Math.floor(Math.random() * (boardSize / cellSize)) * cellSize;
    food.y = Math.floor(Math.random() * (boardSize / cellSize)) * cellSize;
  }
}

// this function will handle keypress and move the snake
function changeDirection(event) {
  moveSound.play();

  // ArrowUp
  if (event.key === "ArrowUp" && lastDirection !== "DOWN") {
    dx = 0;
    dy = -cellSize;
    lastDirection = "UP";
  }
  // ArrowDown
  else if (event.key === "ArrowDown" && lastDirection !== "UP") {
    dx = 0;
    dy = cellSize;
    lastDirection = "DOWN";
  }
  // ArrowLeft
  else if (event.key === "ArrowLeft" && lastDirection !== "RIGHT") {
    dx = -cellSize;
    dy = 0;
    lastDirection = "LEFT";
  }
  // ArrowRight
  else if (event.key === "ArrowRight" && lastDirection !== "LEFT") {
    dx = cellSize;
    dy = 0;
    lastDirection = "RIGHT";
  }
}

function collisionWithSelf(head) {
  // Ignore first element (head itself): check rest
  return snake
    .slice(1)
    .some((segment) => segment.x === head.x && segment.y === head.y);
}
