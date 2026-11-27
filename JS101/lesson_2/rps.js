const readline = require('readline-sync');
const VALID_CHOICES = ['rock', 'paper', 'scissors'];
let answer;
let computerWins = 0;
let playerWins = 0;

function prompt(message) {
  console.log(`=> ${message}`);
}

prompt(`Welcome to ${VALID_CHOICES.join(', ')}`);

function updateAndDisplayWinner(choice, computerChoice) {
  if ((choice === 'rock' && computerChoice === 'scissors') ||
      (choice === 'scissors' && computerChoice === 'paper') ||
      (choice === 'paper' && computerChoice === 'rock')) {
    playerWins++;
    prompt('You Win!');
  } else if ((computerChoice === 'rock' && choice === 'scissors') ||
      (computerChoice === 'scissors' && choice === 'paper') ||
      (computerChoice === 'paper' && choice === 'rock')) {
    computerWins++;
    prompt('Computer Wins!');
  } else {
    prompt("It's a tie!");
  }
  prompt(`Player wins: ${playerWins} / Computer wins: ${computerWins}`);
}

do {
  prompt(`Select ${VALID_CHOICES.join(', ')}`);
  let choice = readline.question().toLowerCase().trim();

  while (!VALID_CHOICES.includes(choice)) {
    prompt(`Not a valid entry. Please try again.`);
    choice = readline.question().toLowerCase().trim();
  }

  let randomChoice = Math.floor(Math.random() * VALID_CHOICES.length);
  let computerChoice = VALID_CHOICES[randomChoice];

  prompt(`You chose ${choice} and computer chose ${computerChoice}`);

  updateAndDisplayWinner(choice, computerChoice);

  prompt("Play again (y/n)?");
  answer = readline.question().toLowerCase().trim();

  while (answer[0] !== 'n' && answer[0] !== 'y') {
    prompt("Invalid entry. Please enter 'y' or 'n'.");
    answer = readline.question().toLowerCase().trim();
  }

} while (answer[0] === 'y');

prompt('Thanks for playing. Have a great day.');