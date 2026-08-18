// ================================
// SCORE
// ================================

let userScore = 0;
let computerScore = 0;


// ================================
// COMPUTER OPTIONS
// ================================

let letters = "SWG";


// ================================
// HTML ELEMENTS
// ================================

let userScoreElement = document.getElementById("userScore");

let computerScoreElement =
    document.getElementById("computerScore");

let userChoiceElement =
    document.getElementById("userChoice");

let computerChoiceElement =
    document.getElementById("computerChoice");

let userChoiceName =
    document.getElementById("userChoiceName");

let computerChoiceName =
    document.getElementById("computerChoiceName");

let resultTitle =
    document.getElementById("resultTitle");

let resultMessage =
    document.getElementById("resultMessage");

let gameButtons =
    document.querySelectorAll(".game-btn");

let nextRound =
    document.getElementById("nextRound");


// ================================
// NAMES
// ================================

let names = {
    S: "Snake",
    W: "Water",
    G: "Gun"
};


// ================================
// EMOJIS
// ================================

let emojis = {
    S: "🐍",
    W: "💧",
    G: "🔫"
};


// ================================
// PLAY GAME
// ================================

function playGame(userInput) {

    // Computer random choice

    let randomLetters =
        letters[Math.floor(Math.random() * letters.length)];


    // Show user choice

    userChoiceElement.innerHTML =
        emojis[userInput];

    userChoiceName.innerHTML =
        names[userInput];


    // Show computer choice

    computerChoiceElement.innerHTML =
        emojis[randomLetters];

    computerChoiceName.innerHTML =
        names[randomLetters];


    // Disable all buttons
    // User cannot change choice
    // during this round

    gameButtons.forEach(function (button) {

        button.disabled = true;

    });


    // =================================
    // YOUR ORIGINAL GAME LOGIC
    // =================================

    if (randomLetters == "W" && userInput == "S") {

        userScore++;

        resultTitle.innerHTML =
            "🎉 You Win!";

        resultMessage.innerHTML =
            "Snake beats Water.";

    }

    else if (randomLetters == "S" && userInput == "W") {

        computerScore++;

        resultTitle.innerHTML =
            "😔 You Lose!";

        resultMessage.innerHTML =
            "Snake beats Water.";

    }

    else if (randomLetters == "G" && userInput == "S") {

        computerScore++;

        resultTitle.innerHTML =
            "😔 You Lose!";

        resultMessage.innerHTML =
            "Gun beats Snake.";

    }

    else if (randomLetters == "S" && userInput == "G") {

        userScore++;

        resultTitle.innerHTML =
            "🎉 You Win!";

        resultMessage.innerHTML =
            "Gun beats Snake.";

    }

    else if (randomLetters == "G" && userInput == "W") {

        userScore++;

        resultTitle.innerHTML =
            "🎉 You Win!";

        resultMessage.innerHTML =
            "Water beats Gun.";

    }

    else if (randomLetters == "W" && userInput == "G") {

        computerScore++;

        resultTitle.innerHTML =
            "😔 You Lose!";

        resultMessage.innerHTML =
            "Water beats Gun.";

    }

    else if (randomLetters == "S" && userInput == "S") {

        resultTitle.innerHTML =
            "🤝 Draw!";

        resultMessage.innerHTML =
            "Both selected Snake.";

    }

    else if (randomLetters == "W" && userInput == "W") {

        resultTitle.innerHTML =
            "🤝 Draw!";

        resultMessage.innerHTML =
            "Both selected Water.";

    }

    else if (randomLetters == "G" && userInput == "G") {

        resultTitle.innerHTML =
            "🤝 Draw!";

        resultMessage.innerHTML =
            "Both selected Gun.";

    }


    // Update score

    userScoreElement.innerHTML =
        userScore;

    computerScoreElement.innerHTML =
        computerScore;


    // Show Next Round button

    nextRound.style.display = "inline-block";
}


// ================================
// CHOICE BUTTONS
// ================================

gameButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        let userInput =
            button.dataset.choice;

        playGame(userInput);

    });

});


// ================================
// NEXT ROUND
// ================================

nextRound.addEventListener("click", function () {

    // Reset choices

    userChoiceElement.innerHTML = "?";

    computerChoiceElement.innerHTML = "?";

    userChoiceName.innerHTML = "Choose";

    computerChoiceName.innerHTML = "Waiting";


    // Reset result

    resultTitle.innerHTML =
        "Make your move!";

    resultMessage.innerHTML =
        "Select one option below.";


    // Enable buttons again

    gameButtons.forEach(function (button) {

        button.disabled = false;

    });


    // Hide next round

    nextRound.style.display = "none";

});