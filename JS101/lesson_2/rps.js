const readline = require('readline-sync');
const VALID_CHOICES = ['rock', 'paper', 'scissors'];
let answer;
let computerWins = [0];
let playerWins = [0];

function prompt(message) {
  console.log(`=> ${message}`);
}

prompt(`Welcome to ${VALID_CHOICES.join(', ')}`);

function chooseWinner(choice, computerChoice) {
  if ((choice === 'rock' && computerChoice === 'scissors') ||
      (choice === 'scissors' && computerChoice === 'paper') ||
      (choice === 'paper' && computerChoice === 'rock')) {
    playerWins[0]++;
    prompt('You Win!');
    prompt(`Player wins: ${playerWins[0]}, Computer wins: ${computerWins[0]}`);
  } else if ((computerChoice === 'rock' && choice === 'scissors') ||
      (computerChoice === 'scissors' && choice === 'paper') ||
      (computerChoice === 'paper' && choice === 'rock')) {
    computerWins[0]++;
    prompt(`Player wins: ${playerWins[0]} / Computer wins: ${computerWins[0]}`);
    prompt('Computer Wins!');
  } else {
    prompt("It's a tie!");
  }
}

do {
  prompt(`Select ${VALID_CHOICES.join(', ')}`);
  let choice = readline.question();

  while (!VALID_CHOICES.includes(choice)) {
    prompt(`Not a valid entry. Please try again.`);
    choice = readline.question();
  }

  let randomChoice = Math.floor(Math.random() * VALID_CHOICES.length);
  let computerChoice = VALID_CHOICES[randomChoice];

  prompt(`You chose ${choice} and computer chose ${computerChoice}`);

  chooseWinner(choice, computerChoice);

  prompt("Play again (y/n)?");
  answer = readline.question();

  while (answer !== 'n' && answer !== 'y') {
    prompt("Invalid entry. Please enter 'y' or 'n'.");
    answer = readline.question();
  }

} while (answer === 'y');

prompt('Thanks for playing. Have a great day.');