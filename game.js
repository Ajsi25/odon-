
console.log("JavaScript is working!");

const Gameboard = (() => {
    let board = [
        [" ", " ", " "],
        [" ", " ", " "],
        [" ", " ", " "]
    ];

    const getBoard = () => {
        return board;
    };

    const setMark = (row, col, marker) => {
        if (board[row][col] !== " ") {
            return false;
        }

        board[row][col] = marker;
        return true;
    };

    const resetBoard = () => {
        board = [
            [" ", " ", " "],
            [" ", " ", " "],
            [" ", " ", " "]
        ];
    };

    return {
        getBoard,
        setMark,
        resetBoard
    };
})();

const Player = (name, marker) => {
    return {
        name: name,
        marker: marker
    };
};

let player1 = Player("Arta", "X");
let player2 = Player("Ana", "O");

let currentPlayer = player1;


const switchPlayer = () => {
    currentPlayer = currentPlayer === player1 ? player2 : player1;
};


const startButton = document.querySelector("#start-btn");
const restartButton = document.querySelector("#restart-btn");
const statusText = document.querySelector("#status");
const cells = document.querySelectorAll(".cell");

const player1Input = document.querySelector("#player1");
const player2Input = document.querySelector("#player2");

let gameActive = false;


const renderBoard = () => {
    const board = Gameboard.getBoard();

    cells.forEach((cell, index) => {
        const row = Math.floor(index / 3);
        const col = index % 3;

        cell.textContent =
            board[row][col] === " " ? " " : board[row][col];

        cell.disabled =
            !gameActive || board[row][col] !== " ";
    });
};


const startGame = () => {
    player1 = Player(player1Input.value.trim() || "Arta", "X");
    player2 = Player(player2Input.value.trim() || "Ana", "O");

    currentPlayer = player1;

    Gameboard.resetBoard();

    gameActive = true;

    renderBoard();

    statusText.textContent =
        `${currentPlayer.name}'s turn (${currentPlayer.marker})`;
};


const checkWinner = () => {
    const board = Gameboard.getBoard();

    const winningCombinations = [
        [[0, 0], [0, 1], [0, 2]],
        [[1, 0], [1, 1], [1, 2]],
        [[2, 0], [2, 1], [2, 2]],

        [[0, 0], [1, 0], [2, 0]],
        [[0, 1], [1, 1], [2, 1]],
        [[0, 2], [1, 2], [2, 2]],

        [[0, 0], [1, 1], [2, 2]],
        [[0, 2], [1, 1], [2, 0]]
    ];

    for (const combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            board[a[0]][a[1]] !== " " &&
            board[a[0]][a[1]] === board[b[0]][b[1]] &&
            board[a[0]][a[1]] === board[c[0]][c[1]]
        ) {
            return board[a[0]][a[1]];
        }
    }

    return null;
};


const boardIsFull = () => {
    const board = Gameboard.getBoard();

    return board.every(row =>
        row.every(cell => cell !== " ")
    );
};


const playTurn = (row, col) => {
    if (!gameActive) return;

    if (Gameboard.setMark(row, col, currentPlayer.marker)) {

        const winner = checkWinner();

        if (winner) {
            statusText.textContent = `${currentPlayer.name} wins!`;
            gameActive = false;

        } else if (boardIsFull()) {
            statusText.textContent = "It's a draw!";
            gameActive = false;

        } else {
            switchPlayer();

            statusText.textContent =
                `${currentPlayer.name}'s turn (${currentPlayer.marker})`;
        }

        renderBoard();
    }
};


startButton.addEventListener("click", startGame);

restartButton.addEventListener("click", startGame);

cells.forEach((cell, index) => {

    cell.addEventListener("click", () => {

        const row = Math.floor(index / 3);
        const col = index % 3;

        playTurn(row, col);
    });

});

renderBoard();
