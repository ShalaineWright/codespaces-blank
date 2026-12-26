
let secretNumber = Math.floor(Math.random() * 100) + 1;

let attempts = 0;
let guessList = [];
const maxAttempts = 5;

const guessInput = document.getElementById("guess");
const guessButton = document.getElementById("guess-button");
const restartButton = document.getElementById("restart-button");

const feedback = document.getElementById("feedback");
const attemptsDisplay = document.getElementById("attempts");
const historyDisplay = document.getElementById("guess-history");


function checkGuess() {

    const guess = Number(guessInput.value);

    if (
        guessInput.value.trim() === "" ||
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > 100
    ) {
        feedback.textContent = "Enter a valid number between 1 and 100!";
        return;
    }

    attempts++;
    guessList.push(guess);

    attemptsDisplay.textContent = `${attempts} / ${maxAttempts}`;
    historyDisplay.textContent = guessList.join(", ");

    if (guess === secretNumber) {

        feedback.textContent = "WOOHOO! YOU GOT IT!";

        guessButton.disabled = true;

    } else if (Math.abs(guess - secretNumber) <= 5) {

        feedback.textContent = "You're so, so, SO close! I'm not kidding!";

    } else if (guess < secretNumber) {

        feedback.textContent = "Let me hold your hand... GO HIGHER!";

    } else {

        feedback.textContent = "So close... I'm kidding. GO LOWER!";

    }

    if (attempts === maxAttempts && guess !== secretNumber) {

        feedback.textContent = `Game over! The number was ${secretNumber}.`;

        guessButton.disabled = true;

    }

    guessInput.value = "";
}


function restartGame() {

    secretNumber = Math.floor(Math.random() * 100) + 1;

    attempts = 0;
    guessList = [];

    attemptsDisplay.textContent = "0 / 5";
    historyDisplay.textContent = "None yet";

    feedback.textContent = "Waiting for your first guess...";

    guessButton.disabled = false;

    guessInput.value = "";

}


guessButton.addEventListener("click", checkGuess);

restartButton.addEventListener("click", restartGame);


guessInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        checkGuess();
    }

});
