const playPauseButton = document.getElementById("play-pause-button");
const resetButton = document.getElementById("reset-button");
const timeDisplay = document.getElementById("time-display");

let counter = 0;
let isRunning = false;
let counterInterval;

const padder = (num) => num.toString().padStart(2, "0");

const parseTime = () => {
    const tenths = counter % 10;
    const seconds = Math.floor(counter / 10) % 60;
    const minutes = Math.floor(counter / 600) % 60;

    return `${padder(minutes)}:${padder(seconds)}.${tenths}`;
};

playPauseButton.addEventListener("click", () => {
    console.log("hello");
    if (!isRunning) {
        isRunning = true;
        counterInterval = setInterval(() => {
            counter++;
            timeDisplay.textContent = parseTime();
        }, 100);
        return;
    }
    clearInterval(counterInterval);
    isRunning = false;
});

resetButton.addEventListener("click", () => {
    clearInterval(counterInterval);
    isRunning = false;
    counter = 0;
    timeDisplay.textContent = `00:00.0`;
});
