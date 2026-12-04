"use strict";

const widthText = document.querySelector("#window-width");
const scrollText = document.querySelector("#scroll-y");
const focusStatus = document.querySelector("#focus-status");
const nameButton = document.querySelector("#name-button");
const greeting = document.querySelector("#greeting");

function updateWidth() {
  widthText.textContent = window.innerWidth;
}
function updateScroll() {
  scrollText.textContent = Math.round(window.scrollY);
}
updateWidth();
updateScroll();
window.addEventListener("resize", updateWidth);
window.addEventListener("scroll", updateScroll);
window.addEventListener("focus", () => { focusStatus.textContent = "Окно активно"; });
window.addEventListener("blur", () => { focusStatus.textContent = "Окно неактивно"; });
nameButton.addEventListener("click", () => {
  const answer = window.prompt("Как вас зовут?");
  if (answer !== null && answer.trim()) {
    greeting.textContent = `Привет, ${answer.trim()}!`;
  }
});
