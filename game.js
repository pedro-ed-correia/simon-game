
// Game Configuration
const buttonColours = ["red", "blue", "green", "yellow"];
let gamePattern = [];
let userClickedPattern = [];
let level = 0;
let started = false;
let acceptingInput = false; 

// Preload sounds for better performance
const sounds = {};
buttonColours.forEach(color => {
    sounds[color] = new Audio(`sounds/${color}.mp3`);
});
sounds["wrong"] = new Audio("sounds/wrong.mp3");

// Event Listeners
$(document).keypress(startGame);
$(document).on("touchstart click", startGame);
$(".btn").click(handleButtonClick);

// Start Game
function startGame() {
    if (!started) {
        updateTitle(level === 0 ? "Starting..." : `Level ${level}`);
        setTimeout(nextSequence, 1000);
        started = true;
    }
}

// Handle Button Click
function handleButtonClick() {
    if (!acceptingInput) return; // Ignore clicks unless expected

    const userChosenColour = $(this).attr("id");
    userClickedPattern.push(userChosenColour);

    playSound(userChosenColour);
    animatePress(userChosenColour);

    checkAnswer(userClickedPattern.length - 1);
}

// Check User Answer
function checkAnswer(currentIndex) {
    if (gamePattern[currentIndex] === userClickedPattern[currentIndex]) {
        if (userClickedPattern.length === gamePattern.length) {
            acceptingInput = false; // Stop accepting input until next sequence
            setTimeout(nextSequence, 1000);
        }
    } else {
        gameOver();
    }
}

// Game Over Logic
function gameOver() {
    acceptingInput = false; // Block clicks immediately
    userClickedPattern = []; // Immediate reset
    setButtonsEnabled(false); // Disable buttons during Game Over
    playSound("wrong");
    $("body").addClass("game-over");
    updateTitle("Game Over, Tap or Press Any Key to Restart");

    setTimeout(() => $("body").removeClass("game-over"), 200);
    startOver();
}

// Generate Next Sequence
async function nextSequence() {
    acceptingInput = false; // Block input during sequence
    setButtonsEnabled(false); // Disable buttons during sequence
    userClickedPattern = [];
    level++;
    updateTitle(`Level ${level}`);

    const randomColour = buttonColours[Math.floor(Math.random() * buttonColours.length)];
    gamePattern.push(randomColour);

    for (const color of gamePattern) {
        await flashButton(color);
    }

    acceptingInput = true; // Enable input after sequence
    setButtonsEnabled(true); // Enable buttons for user clicks
}

// Flash Button with Sound
async function flashButton(color) {
    $("#" + color).fadeOut(100).fadeIn(100);
    playSound(color);
    await sleep(600);
}

// Utility Functions
function animatePress(color) {
    $("#" + color).addClass("pressed");
    setTimeout(() => $("#" + color).removeClass("pressed"), 100);
}

function playSound(name) {
    sounds[name].currentTime = 0; // Reset sound for quick replay
    sounds[name].play();
}

function updateTitle(text) {
    $("#level-title").text(text);
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function startOver() {
    level = 0;
    gamePattern = [];
    started = false;
}

function setButtonsEnabled(enabled) {
    $(".btn").prop("disabled", !enabled);
}
