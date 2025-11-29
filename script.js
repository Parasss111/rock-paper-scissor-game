const userScoreEl = document.querySelector('.userScore');
const compScoreEl = document.querySelector('.compScore');
const winnerBox = document.getElementById('winnerBox');
const restartBtn = document.getElementById('restartBtn');

let userScore = 0;
let compScore = 0;
const maxScore = 10;
const choices = ['stone', 'paper', 'scissors'];
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    if (userScore >= maxScore || compScore >= maxScore) return;

    const userChoice = button.id;
    const compChoice = choices[Math.floor(Math.random() * 3)];
    playRound(userChoice, compChoice);
  });
});

function playRound(userChoice, compChoice) {
  if (userChoice === compChoice) {
    winnerBox.style.display = "block";
    winnerBox.textContent = `🤝 Draw! Both chose ${userChoice}`;
    return;
  }

  if (
    (userChoice === 'stone' && compChoice === 'scissors') ||
    (userChoice === 'paper' && compChoice === 'stone') ||
    (userChoice === 'scissors' && compChoice === 'paper')
  ) {
    userScore++;
    updateScore(userScoreEl, userScore);
  } else {
    compScore++;
    updateScore(compScoreEl, compScore);
  }

  checkWinner();
}

function updateScore(element, score) {
  element.textContent = score;
  element.classList.add('score-animate');
  setTimeout(() => element.classList.remove('score-animate'), 300);
}

function checkWinner() {
  if (userScore >= maxScore) {
    showWinner('🏆 You Win!');
  } else if (compScore >= maxScore) {
    showWinner('💻 Computer Wins!');
  }
}

function showWinner(message) {
  winnerBox.style.display = 'block';
  winnerBox.textContent = message;
  restartBtn.style.display = 'inline-block';
}

restartBtn.addEventListener('click', () => {
  userScore = 0;
  compScore = 0;
  userScoreEl.textContent = 0;
  compScoreEl.textContent = 0;
  winnerBox.style.display = 'none';
  restartBtn.style.display = 'none';
});