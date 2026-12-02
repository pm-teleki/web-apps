const playPauseButton = document.getElementById("play-pause-button");
const timeDisplay = document.getElementById("time-display");

let counter = 0;
playPauseButton.addEventListener("click", () => {
    console.log("hello");
    setTimeout(() => {
        counter++;
        timeDisplay.textContent = `00:${counter.toString().padStart(2, "0")}.0`;
    }, 1000);
});
