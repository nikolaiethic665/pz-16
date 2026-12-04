"use strict";

const startButton = document.querySelector("#start-button");
const resetButton = document.querySelector("#reset-button");
const steps = document.querySelector("#steps");
const status = document.querySelector("#status");
let timerId = null;
let isRunning = false;

const initialStatus = status.textContent;

function runStep(text, next) {
  timerId = setTimeout(() => {
    timerId = null;
    const step = document.createElement("li");
    step.textContent = text;
    steps.append(step);
    status.textContent = text;
    if (next) next();
  }, 700);
}

startButton.addEventListener("click", () => {
  if (isRunning) return;
  isRunning = true;
  startButton.disabled = true;
  steps.replaceChildren();
  status.textContent = "Обрабатываем заказ.";
  runStep("Заказ принят", () => {
    runStep("Проверка выполнена", () => {
      runStep("Заказ готов", () => {
        isRunning = false;
        startButton.disabled = false;
        status.textContent = "Все этапы завершены";
      });
    });
  });
});
resetButton.addEventListener("click", () => {
  clearTimeout(timerId);
  timerId = null;
  isRunning = false;
  startButton.disabled = false;
  steps.replaceChildren();
  status.textContent = initialStatus;
});
