document.addEventListener("DOMContentLoaded", () => {
  const character = document.getElementById("character");
  const block = document.getElementById("block");
  const scoreEl = document.getElementById("score");
  const bestScoreEl = document.getElementById("best-score");
  const levelEl = document.getElementById("level");
  const retryBtn = document.getElementById("retry");
  const instructions = document.getElementById("instructions");

  let score = 0;
  let bestScore = parseInt(localStorage.getItem("highscore-Dragon Jump") || "0");
  let level = 1;
  let gameOver = false;
  let blockSpeed = 2; // seconds per loop

  // Display best score
  bestScoreEl.textContent = bestScore;

  // Make body focusable so SPACE key works
  document.body.tabIndex = 0;
  document.body.focus();

  // Jump function
  function jump() {
    if (gameOver) return;
    if (character.classList.contains("jump")) return;

    // Play jump animation
    character.classList.add("jump");
    
    // Increase score
    score += 10;
    scoreEl.textContent = score;

    // Level up system - gets harder every 100 points
    const newLevel = Math.floor(score / 100) + 1;
    if (newLevel > level) {
      level = newLevel;
      levelEl.textContent = level;
      
      // Increase difficulty
      if (level === 2) {
        block.classList.add("speed-up");
      } else if (level === 3) {
        block.classList.remove("speed-up");
        block.classList.add("speed-up-2");
      } else if (level >= 4) {
        block.classList.remove("speed-up-2");
        block.classList.add("speed-up-3");
      }
    }

    setTimeout(() => {
      character.classList.remove("jump");
    }, 500);
  }

  // Click to jump
  document.addEventListener("click", (e) => {
    e.preventDefault();
    jump();
  });

  // Space key to jump
  document.body.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      jump();
    }
  });

  // Collision detection
  const checkCollision = setInterval(() => {
    if (gameOver) return;

    // Get character position
    const characterRect = character.getBoundingClientRect();
    const blockRect = block.getBoundingClientRect();

    // Check if block and character overlap
    const isColliding = !(
      characterRect.right < blockRect.left ||
      characterRect.left > blockRect.right ||
      characterRect.bottom < blockRect.top ||
      characterRect.top > blockRect.bottom
    );

    if (isColliding) {
      // Game over
      gameOver = true;
      block.style.animationPlayState = "paused";
      
      // Update best score
      if (score > bestScore) {
        bestScore = score;
        bestScoreEl.textContent = bestScore;
        localStorage.setItem("highscore-Dragon Jump", bestScore.toString());
      }

      instructions.textContent = "💥 Game Over! 💥";
      instructions.classList.add("game-over");
      retryBtn.style.display = "inline-block";
    }
  }, 10);

  // Retry logic
  retryBtn.addEventListener("click", () => {
    // Reset all states
    score = 0;
    level = 1;
    blockSpeed = 2;
    scoreEl.textContent = score;
    levelEl.textContent = level;
    gameOver = false;

    // Reset block animation and classes
    block.style.animationPlayState = "running";
    block.classList.remove("speed-up", "speed-up-2", "speed-up-3");
    block.style.animation = "none";
    void block.offsetWidth; // force reflow
    block.style.animation = "";

    // Reset character
    character.classList.remove("jump");
    character.style.bottom = "";

    // Hide retry and reset instructions
    retryBtn.style.display = "none";
    instructions.textContent = "Click anywhere or press SPACE to jump!";
    instructions.classList.remove("game-over");

    // Refocus for keyboard controls
    document.body.focus();
  });
});
