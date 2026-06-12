const board = document.querySelector('.board');

const blockHeight = 10;
const blockWidth = 10;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

const blocks = [];
const snake = [{ x: 1, y: 3 }];

let direction = "right";
let interval = null;

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement("div");
        block.classList.add("block");
        board.appendChild(block);

        blocks[`${row}-${col}`] = block;
    }
}

function generateFood() {
    let newFood;

    do {
        newFood = {
            x: Math.floor(Math.random() * rows),
            y: Math.floor(Math.random() * cols)
        };
    } while (
        snake.some(
            segment =>
                segment.x === newFood.x &&
                segment.y === newFood.y
        )
    );

    return newFood;
}

let food = generateFood();

function render() {

    let head = null;

    if (direction === "left") {
        head = {
            x: snake[0].x,
            y: snake[0].y - 1
        };
    }
    else if (direction === "right") {
        head = {
            x: snake[0].x,
            y: snake[0].y + 1
        };
    }
    else if (direction === "up") {
        head = {
            x: snake[0].x - 1,
            y: snake[0].y
        };
    }
    else if (direction === "down") {
        head = {
            x: snake[0].x + 1,
            y: snake[0].y
        };
    }

    // remove old snake color
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });

    // wall collision
    if (
        head.x < 0 ||
        head.x >= rows ||
        head.y < 0 ||
        head.y >= cols
    ) {
        alert("Game Over");
        clearInterval(interval);
        return;
    }

    // self collision
    if (
        snake.some(
            segment =>
                segment.x === head.x &&
                segment.y === head.y
        )
    ) {
        alert("Game Over");
        clearInterval(interval);
        return;
    }

    let ateFood = false;

    if (
        head.x === food.x &&
        head.y === food.y
    ) {
        ateFood = true;

        blocks[`${food.x}-${food.y}`].classList.remove("food");

        food = generateFood();
    }

    snake.unshift(head);

    if (!ateFood) {
        snake.pop();
    }

    blocks[`${food.x}-${food.y}`].classList.add("food");

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    });
}

interval = setInterval(() => {
    render();
}, 400);

addEventListener("keydown", (event) => {

    if (
        event.key === "ArrowUp" &&
        direction !== "down"
    ) {
        direction = "up";
    }
    else if (
        event.key === "ArrowDown" &&
        direction !== "up"
    ) {
        direction = "down";
    }
    else if (
        event.key === "ArrowLeft" &&
        direction !== "right"
    ) {
        direction = "left";
    }
    else if (
        event.key === "ArrowRight" &&
        direction !== "left"
    ) {
        direction = "right";
    }
});

const bubbleSort = (arr)=>{
 for(let i=0; i<navigation; i++){
    for(j=0; j,n-i-1; j++){
        if(arr[j]>arr[j+1]){
            [arr[j], arr[j+1]] = [arr[j+1,arr[j]]];
        }
    }
    
 }
 return arr
}


