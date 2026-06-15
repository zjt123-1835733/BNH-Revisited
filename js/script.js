// Bear Ninja hunter

const choices = ["Bear", "Ninja", "Hunter"];
let playerWins = 0;
let computerWins = 0;

// game logic
function playGame(playerChoice) {
  const randomIndex = Math.floor(Math.random() * choices.length);
  const computerChoice = choices[randomIndex];

  let winnerAnnouncement = "";

  switch (playerChoice) {
    case "Bear":
      if (computerChoice === "Bear") {
        winnerAnnouncement = "It's a tie!";
      } else if (computerChoice === "Ninja") {
        winnerAnnouncement = "You win!";        // Bear beats Ninja
        playerWins++;
      } else {
        winnerAnnouncement = "The computer wins!"; // Hunter beats Bear
        computerWins++;
      }
      break;

    case "Ninja":
      if (computerChoice === "Bear") {
        winnerAnnouncement = "The computer wins!"; // Bear beats Ninja
        computerWins++;
      } else if (computerChoice === "Ninja") {
        winnerAnnouncement = "It's a tie!";
      } else {
        winnerAnnouncement = "You win!";        // Ninja beats Hunter
        playerWins++;
      }
      break;

    case "Hunter":
      if (computerChoice === "Bear") {
        winnerAnnouncement = "You win!";        // Hunter beats Bear
        playerWins++;
      } else if (computerChoice === "Ninja") {
        winnerAnnouncement = "The computer wins!"; // Ninja beats Hunter
        computerWins++;
      } else {
        winnerAnnouncement = "It's a tie!";
      }
      break;
  }

  document.getElementById("user-result").innerHTML = "You chose " + playerChoice + ".";
  document.getElementById("cpu-result").innerHTML = "The computer chose " + computerChoice + ".";
  document.getElementById("winner-result").innerHTML = winnerAnnouncement;

  document.getElementById("player-wins").innerHTML = "Your Wins: " + playerWins;
  document.getElementById("computer-wins").innerHTML = "Computer Wins: " + computerWins;

  document.getElementById("results").style.display = "block";
}

document.getElementById("bear-button").addEventListener("click", function () {
  playGame("Bear");
});

document.getElementById("ninja-button").addEventListener("click", function () {
  playGame("Ninja");
});

document.getElementById("hunter-button").addEventListener("click", function () {
  playGame("Hunter");
});

// Play Again returns to the initial page but keeps the win counts
document.getElementById("play-again").addEventListener("click", function () {
  document.getElementById("results").style.display = "none";
});
