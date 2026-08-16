let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0,
    losses: 0,
    ties: 0
  }; // convertir de JSON a objeto JS;

updateScoreElement();

let isAutoPlaying = false;
let intervalId;

// 12s y 12t
const autoPlayButton = document.querySelector('.js-auto-play-button');

function autoPlay() {
  if (!isAutoPlaying) {
    intervalId = setInterval(() => {
      const playerMove = pickComputerMove();
      playGame(playerMove);
    }, 1000); // ejecutar la función cada 1000 milisegundos (1 segundo)
    isAutoPlaying = true;

    // 12t
    autoPlayButton.innerHTML = 'Stop Auto Play';
  } else {
    clearInterval(intervalId);
    isAutoPlaying = false;
    autoPlayButton.innerHTML = 'Auto Play';
  }
}

// 12s
autoPlayButton.addEventListener('click', () => {
  autoPlay();
});

document.querySelector('.js-rock-button').addEventListener('click', () => {
  playGame('rock');
});

document.querySelector('.js-paper-button').addEventListener('click', () => {
  playGame('paper');
});

document.querySelector('.js-scissors-button').addEventListener('click', () => {
  playGame('scissors');
});

document.body.addEventListener('keydown', (event) => {
  if (event.key === 'r') {
    playGame('rock');
  } else if (event.key === 'p') {
    playGame('paper');
  } else if (event.key === 's') {
    playGame('scissors');
    // 12u
  } else if (event.key === 'a') {
    autoPlay();
    // 12w
  } else if (event.key === 'Backspace') {
    /* 12W
    resetScore();
    */ 
    // 12x
    // Update 'Backspace' to show the
    // confirmation message instead of
    // resetting the score immediately.
    showResetConfirmation();
  }
});

function playGame(playerMove) {
  const computerMove = pickComputerMove();

  let result = '';

  if (playerMove == 'scissors') {
    if (computerMove === 'rock') {
      result = 'You lose.';
    } else if (computerMove === 'paper') {
      result = 'You win.';
    } else if (computerMove === 'scissors') {
      result = 'Tie.';
    }
  } else if (playerMove == 'paper') {
    if (computerMove === 'rock') {
      result = 'You win.';
    } else if (computerMove === 'paper') {
      result = 'Tie.';
    } else if (computerMove === 'scissors') {
      result = 'You lose.';
    }
  } else if (playerMove == 'rock') {
    if (computerMove === 'rock') {
      result = 'Tie.';
    } else if (computerMove === 'paper') {
      result = 'You lose.';
    } else if (computerMove === 'scissors') {
      result = 'You win.';
    }
  }
  
  if (result === 'You win.') {
    score.wins += 1; 
  } else  if (result === 'You lose.') {
    score.losses += 1;
  } else if (result === 'Tie.') {
    score.ties += 1;
  }

  localStorage.setItem('score', JSON.stringify(score)); // guardar un valor en el localStorage
  // localStorage.setItem('name', 'value') // guardar un valor en el localStorage
  // localStorage.getItem('name') // obtener un valor del localStorage

  updateScoreElement();
  
  document.querySelector('.js-result').innerHTML = result;

  document.querySelector('.js-moves').innerHTML = `You <img src="images/${playerMove}-emoji.png" class="move-icon"> <img src="images/${computerMove}-emoji.png" class="move-icon"> Computer`;
}

function updateScoreElement() {
  document.querySelector('.js-score')
  .innerHTML = `Wins: ${score.wins} , Losses: ${score.losses}, Ties: ${score.ties}`;
}

function pickComputerMove() {
  const randomNumber = Math.random();
  let computerMove = '';

  if(randomNumber >= 0 && randomNumber < 1/3) {
    computerMove ='rock';
  } else if(randomNumber >= 1/3 && randomNumber < 2/3) {
    computerMove = 'paper';
  } else if (randomNumber >= 2/3 && randomNumber < 1) {
    computerMove = 'scissors';
  }

  return computerMove;
}


// 12v
function resetScore() {
  score.wins = 0;
  score.losses = 0;
  score.ties = 0;
  localStorage.removeItem('score');
  updateScoreElement();
}

const resetButton = document.querySelector('.js-reset-score-button');

resetButton.addEventListener('click', () => {
  /* 12W
  resetScore();
  */
  // 12x
  // Update the click event listener to
  // show the confirmation message instead
  // of restting the score immediately.
  showResetConfirmation();
});


// Function for showing the confirmation message
function showResetConfirmation() {
  const confirmationElement = document.querySelector('.js-reset-confirmation');

  confirmationElement.innerHTML = `Are you sure you want to reset the score? 
  <button class="js-reset-confirm-yes reset-confirm-button">
    Yes
  </button> 
  <button class="js-reset-confirm-no reset-confirm-button">
    No
  </button>`;

  // You could use onclick="..." in the HTML above,
  // but it's recommended to use .addEventListener()
  const yesButton = document.querySelector('.js-reset-confirm-yes');

  yesButton.addEventListener('click', () => {
    resetScore();
    hideResetConfirmation();
  });

  const noButton = document.querySelector('.js-reset-confirm-no');

  noButton.addEventListener('click', () => {
    hideResetConfirmation();
  });

}

// A helper function (it helps us reuse the
// code for hiding the confirmation message).
function hideResetConfirmation() {
  const confirmationElement = document.querySelector('.js-reset-confirmation');
  confirmationElement.innerHTML = '';

}