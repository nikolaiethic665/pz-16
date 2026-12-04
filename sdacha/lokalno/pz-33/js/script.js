"use strict";

const input = document.querySelector("#keyboard-input");
const lastKey = document.querySelector("#last-key");
const keyCode = document.querySelector("#key-code");
const keyState = document.querySelector("#key-state");
const keyCount = document.querySelector("#key-count");
let count = 0;

input.addEventListener("keydown", (event) => {
  lastKey.textContent = event.key === " " ? "Пробел" : event.key;
  keyCode.textContent = event.code;
  keyState.textContent = "Нажата";
  if (!event.repeat) {
    count += 1;
    keyCount.textContent = count;
  }
});
input.addEventListener("keyup", () => {
  keyState.textContent = "Отпущена";
});
input.addEventListener("keypress", (event) => console.log("keypress:", event.key));
