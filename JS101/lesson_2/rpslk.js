const readline = require('readline-sync');
const VALID_CHOICES = ['r (rock)', 'p (paper)', 's (scissors)', 'l (lizard)', 'k (spock)'];
const MOVES = {
  r: 'rock',
  p: 'paper',
  s: 'scissors',
  l: 'lizard',
  k: 'spock'
};
const LETTERS = Object.keys(MOVES);
const BEATS = {
  rock: ['scissors', 'lizard'],
  paper: ['rock', 'spock'],
  scissors: ['paper', 'lizard'],
  lizard: ['spock', 'paper'],
  spock: ['rock', 'scissors'],
};
let computerScore = 0;
let playerScore = 0;
let answer;

function prompt(message) {
  console.log(`=> ${message}`);
}

function displayWinner(choice, computerChoice) {
  prompt(`You chose ${choice}, computer chose ${computerChoice}:`);

  if (BEATS[choice]?.includes(computerChoice)) {
    prompt('You Win!');
    playerScore++;
  } else if (BEATS[computerChoice]?.includes(choice)) {
    prompt('Computer wins!');
    computerScore++;
  } else {
    prompt("It's a tie!");
  }
  prompt(`Current Score is: Player ${playerScore} / Computer ${computerScore}`);
}

prompt(`Welcome to Rock, Paper, Scissors, Lizard, Spock.`);
prompt(`We play best out of 5. Let's begin...`);

do {
  prompt(`Choose one: ${VALID_CHOICES.join(', ')}`);
  let choice = readline.question();

  while (!Object.hasOwn(MOVES, choice)) {
    prompt("That's not a valid choice");
    choice = readline.question();
  }

  let randomIndex = Math.floor(Math.random() * LETTERS.length);
  let letter = LETTERS[randomIndex];
  let computerChoice = MOVES[letter];

  displayWinner(MOVES[choice], computerChoice);

  if (computerScore === 3) {
    console.log(`Computer wins this match.`);
    break;
  }
  if (playerScore === 3) {
    console.log(`Player wins this match.`);
    break;
  }

  prompt('Do you want to play again (y/n)?');
  answer = readline.question().toLowerCase();
  while (answer[0] !== 'n' && answer[0] !== 'y') {
    prompt('Please enter "y" or "n".');
    answer = readline.question().toLowerCase();
  }
} while (answer[0] === 'y');

prompt('Thanks for playing!');