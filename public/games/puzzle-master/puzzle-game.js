document.addEventListener("DOMContentLoaded", () => {
  const puzzleBoard = document.getElementById("puzzle-board");
  const movesDisplay = document.getElementById("moves");
  const timerDisplay = document.getElementById("timer");
  const shuffleBtn = document.getElementById("shuffle-btn");
  const hintBtn = document.getElementById("hint-btn");
  const winModal = document.getElementById("win-modal");
  const playAgainBtn = document.getElementById("play-again");
  const finalMovesDisplay = document.getElementById("final-moves");
  const finalTimeDisplay = document.getElementById("final-time");

  let tiles = [];
  let emptyIndex = 8;
  let moves = 0;
  let timeElapsed = 0;
  let timerInterval = null;
  let gameStarted = false;

  // Initialize the puzzle
  function initPuzzle() {
    tiles = [1, 2, 3, 4, 5, 6, 7, 8, 0]; // 0 represents empty space
    emptyIndex = 8;
    moves = 0;
    timeElapsed = 0;
    gameStarted = false;

    clearInterval(timerInterval);
    movesDisplay.textContent = moves;
    timerDisplay.textContent = "00:00";

    renderBoard();
  }

  // Render the puzzle board
  function renderBoard() {
    puzzleBoard.innerHTML = "";
    tiles.forEach((tile, index) => {
      const tileElement = document.createElement("button");
      tileElement.className = tile === 0 ? "tile empty" : "tile";
      tileElement.textContent = tile === 0 ? "" : tile;
      tileElement.dataset.index = index;

      if (tile !== 0) {
        tileElement.addEventListener("click", () => handleTileClick(index));
      }

      puzzleBoard.appendChild(tileElement);
    });
  }

  // Handle tile click
  function handleTileClick(index) {
    if (!gameStarted) {
      startTimer();
      gameStarted = true;
    }

    if (canMove(index)) {
      // Swap tiles
      [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
      emptyIndex = index;
      moves++;
      movesDisplay.textContent = moves;

      renderBoard();

      // Check if puzzle is solved
      if (isSolved()) {
        setTimeout(() => {
          showWinModal();
        }, 300);
      }
    }
  }

  // Check if a tile can move
  function canMove(index) {
    const row = Math.floor(index / 3);
    const col = index % 3;
    const emptyRow = Math.floor(emptyIndex / 3);
    const emptyCol = emptyIndex % 3;

    // Check if tile is adjacent to empty space
    return (
      (row === emptyRow && Math.abs(col - emptyCol) === 1) ||
      (col === emptyCol && Math.abs(row - emptyRow) === 1)
    );
  }

  // Check if puzzle is solved
  function isSolved() {
    for (let i = 0; i < tiles.length - 1; i++) {
      if (tiles[i] !== i + 1) return false;
    }
    return tiles[8] === 0;
  }

  // Shuffle the puzzle
  function shufflePuzzle() {
    // Reset state
    initPuzzle();

    // Perform random valid moves to shuffle
    const shuffleMoves = 100;
    for (let i = 0; i < shuffleMoves; i++) {
      const movableTiles = getMovableTiles();
      const randomTile =
        movableTiles[Math.floor(Math.random() * movableTiles.length)];
      [tiles[randomTile], tiles[emptyIndex]] = [
        tiles[emptyIndex],
        tiles[randomTile],
      ];
      emptyIndex = randomTile;
    }

    renderBoard();
  }

  // Get tiles that can move
  function getMovableTiles() {
    const movable = [];
    tiles.forEach((_, index) => {
      if (canMove(index)) movable.push(index);
    });
    return movable;
  }

  // Show hint
  function showHint() {
    const movableTiles = getMovableTiles();
    if (movableTiles.length > 0) {
      const hintIndex = movableTiles[0];
      const tileElements = puzzleBoard.querySelectorAll(".tile");
      tileElements[hintIndex].classList.add("hint");

      setTimeout(() => {
        tileElements[hintIndex].classList.remove("hint");
      }, 800);
    }
  }

  // Start timer
  function startTimer() {
    timerInterval = setInterval(() => {
      timeElapsed++;
      const minutes = Math.floor(timeElapsed / 60);
      const seconds = timeElapsed % 60;
      timerDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(
        seconds
      ).padStart(2, "0")}`;
    }, 1000);
  }

  // Show win modal
  function showWinModal() {
    clearInterval(timerInterval);
    finalMovesDisplay.textContent = moves;
    finalTimeDisplay.textContent = timerDisplay.textContent;
    winModal.classList.remove("hidden");

    // Save high score
    const currentBest = localStorage.getItem("highscore-Puzzle Master") || "999";
    if (moves < parseInt(currentBest)) {
      localStorage.setItem("highscore-Puzzle Master", moves.toString());
    }
  }

  // Event listeners
  shuffleBtn.addEventListener("click", shufflePuzzle);
  hintBtn.addEventListener("click", showHint);
  playAgainBtn.addEventListener("click", () => {
    winModal.classList.add("hidden");
    shufflePuzzle();
  });

  // Initialize the game
  shufflePuzzle();
});
