const playPauseButton = document.getElementById("play-pause-button");
const timeDisplay = document.getElementById("time-display");

let counter = 0;
let isRunning = false;
let counterInterval;

playPauseButton.addEventListener("click", () => {
    console.log("hello");
    if (!isRunning) {
        isRunning = true;
        counterInterval = setInterval(() => {
            counter++;
            timeDisplay.textContent = `00:${counter.toString().padStart(2, "0")}.0`;
        }, 1000);
        return;
    }
    clearInterval(counterInterval);
    isRunning = false;
});
