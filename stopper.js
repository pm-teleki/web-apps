const playPauseButton = document.getElementById("play-pause-button");
const resetButton = document.getElementById("reset-button");
const timeDisplay = document.getElementById("time-display");
const playPausePath = document.getElementById("playPausePath");

const INTERVAL = 100; // 100 milliseconds for tenths of a second
const CLICK_EVENT = "click";
const TENTHS_MODULO = 10;
const SECONDS_MODULO = 60;
const MINUTES_MODULO = 60;
const PAUSE_ICON_PATH =
    "M144 479H48c-26.5 0-48-21.5-48-48V79c0-26.5 21.5-48 48-48h96c26.5 0 48 21.5 48 48v352c0 26.5-21.5 48-48 48zm304-48V79c0-26.5-21.5-48-48-48h-96c-26.5 0-48 21.5-48 48v352c0 26.5 21.5 48 48 48h96c26.5 0 48-21.5 48-48z";
const PLAY_ICON_PATH =
    "M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z";

let counter = 0;
let isRunning = false;
let counterInterval;

const padder = (num) => num.toString().padStart(2, "0");

const parseTime = () => {
    const tenths = counter % TENTHS_MODULO;
    const seconds = Math.floor(counter / TENTHS_MODULO) % SECONDS_MODULO;
    const minutes = Math.floor(counter / (SECONDS_MODULO * TENTHS_MODULO)) % MINUTES_MODULO;

    return `${padder(minutes)}:${padder(seconds)}.${tenths}`;
};

playPauseButton.addEventListener(CLICK_EVENT, () => {
    if (!isRunning) {
        isRunning = true;
        counterInterval = setInterval(() => {
            counter++;
            timeDisplay.textContent = parseTime();
        }, INTERVAL);

        playPausePath.setAttribute("d", PAUSE_ICON_PATH);
        return;
    }
    clearInterval(counterInterval);
    isRunning = false;
    playPausePath.setAttribute("d", PLAY_ICON_PATH);
});

resetButton.addEventListener(CLICK_EVENT, () => {
    clearInterval(counterInterval);
    isRunning = false;
    counter = 0;
    timeDisplay.textContent = parseTime();
});
