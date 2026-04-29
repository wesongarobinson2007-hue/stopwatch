const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const lapList = document.getElementById("lapList");

let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;
let lapCounter = 1;

startPauseBtn.addEventListener("click", toggleStartPause);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", recordLap);

function toggleStartPause() {
  if (!running) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateTime, 10);
    running = true;

    startPauseBtn.textContent = "Pause";
    startPauseBtn.classList.remove("start");
    startPauseBtn.classList.add("pause");

    resetBtn.disabled = false;
    lapBtn.disabled = false;
  } else {
    clearInterval(timerInterval);
    running = false;

    startPauseBtn.textContent = "Start";
    startPauseBtn.classList.remove("pause");
    startPauseBtn.classList.add("start");
  }
}

function updateTime() {
  elapsedTime = Date.now() - startTime;
  display.textContent = formatTime(elapsedTime);
}

function formatTime(ms) {
  let milliseconds = Math.floor((ms % 1000));
  let seconds = Math.floor((ms / 1000) % 60);
  let minutes = Math.floor((ms / (1000 * 60)) % 60);
  let hours = Math.floor(ms / (1000 * 60 * 60));

  return (
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0") + "." +
    String(milliseconds).padStart(3, "0")
  );
}

function resetTimer() {
  clearInterval(timerInterval);

  running = false;
  elapsedTime = 0;
  lapCounter = 1;

  display.textContent = "00:00:00.000";
  lapList.innerHTML = "";

  startPauseBtn.textContent = "Start";
  startPauseBtn.classList.remove("pause");
  startPauseBtn.classList.add("start");

  resetBtn.disabled = true;
  lapBtn.disabled = true;
}

function recordLap() {
  const li = document.createElement("li");

  li.innerHTML = `
    <span>Lap ${lapCounter}</span>
    <span>${formatTime(elapsedTime)}</span>
  `;

  lapList.prepend(li);
  lapCounter++;
}