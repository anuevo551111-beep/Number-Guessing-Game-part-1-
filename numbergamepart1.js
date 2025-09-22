'use strict';

let randomNumber = getRandom(6, 94);

const userInput = document.getElementById('guessInput');
const submitBtn = document.getElementById('guessBtn');
const resetBtn = document.getElementById('resetBtn');
const resultDiv = document.getElementById('result');

function getRandom(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function displayResult(message, color) {
    resultDiv.textContent = message;
    resultDiv.style.color = color;
}

function checkGuess() {
    const guess = Number(userInput.value.trim());

    if (!guess && guess !== 0) {
        return displayResult("Please enter a valid number.", "red");
    }

    if (guess === randomNumber) {
        displayResult(`🎉 Congratulations! You guessed the correct number ${randomNumber}!`, "green");
    } else if (guess <= 5) {
        displayResult(`Too low! The number was ${randomNumber}.`, "blue");
    } else if (guess >= 95) {
        displayResult(`Too high! The number was ${randomNumber}.`, "blue");
    } else {
        displayResult(`Incorrect guess. The number was ${randomNumber}.`, "orange");
    }

    randomNumber = getRandom(6, 94);
    userInput.value = "";
}

function resetGame() {
    randomNumber = getRandom(1, 100);
    resultDiv.textContent = "";
    userInput.value = "";
    userInput.disabled = false;
    submitBtn.disabled = false;
    resetBtn.style.display = "none";
}

submitBtn.addEventListener('click', checkGuess);
resetBtn.addEventListener('click', resetGame);
userInput.addEventListener('keydown', e => e.key === 'Enter' && checkGuess());