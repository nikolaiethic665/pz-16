"use strict";

const delayButton = document.querySelector("#delay-button");
const delayedText = document.querySelector("#delayed-text");
const startButton = document.querySelector("#start-button");
const pauseButton = document.querySelector("#pause-button");
const resetButton = document.querySelector("#reset-button");
const secondsText = document.querySelector("#seconds");
const status = document.querySelector("#status");

let seconds = 10;
let timeoutId = null;
let intervalId = null;

const initialMessage = delayedText.textContent;
const initialStatus = status.textContent;

delayButton.addEventListener("click", () => {
  clearTimeout(timeoutId);
  delayedText.textContent = "Подождите 2 секунды...";
  timeoutId = setTimeout(() => {
    delayedText.textContent = "Две секунды прошли.";
    timeoutId = null;
  }, 2000);
});

function stopInterval() {
  clearInterval(intervalId);
  intervalId = null;
}
startButton.addEventListener("click", () => {
  if (intervalId !== null || seconds === 0) return;
  status.textContent = "Таймер запущен.";
  intervalId = setInterval(() => {
    seconds -= 1;
    secondsText.textContent = seconds;
    if (seconds === 0) {
      stopInterval();
      status.textContent = "Отсчёт завершён.";
    }
  }, 1000);
});
pauseButton.addEventListener("click", () => {
  if (intervalId === null) return;
  stopInterval();
  status.textContent = "Пауза.";
});
resetButton.addEventListener("click", () => {
  clearTimeout(timeoutId);
  timeoutId = null;
  stopInterval();
  seconds = 10;
  secondsText.textContent = seconds;
  delayedText.textContent = initialMessage;
  status.textContent = initialStatus;
});
