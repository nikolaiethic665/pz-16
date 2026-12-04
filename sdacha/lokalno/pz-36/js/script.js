"use strict";

const form = document.querySelector("#card-form");
const input = document.querySelector("#card-input");
const list = document.querySelector("#card-list");
const status = document.querySelector("#card-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (title === "") { status.textContent = "Введите название карточки."; return; }
  const card = document.createElement("li");
  card.className = "item-card";
  card.dataset.card = "";
  const label = document.createElement("span");
  label.className = "item-title";
  label.textContent = title;
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "remove-card";
  remove.textContent = "Удалить";
  card.append(label, remove);
  list.append(card);
  input.value = "";
  status.textContent = "Карточка добавлена.";
});

list.addEventListener("click", (event) => {
  const remove = event.target.closest(".remove-card");
  if (remove) {
    remove.closest(".item-card").remove();
    status.textContent = "Карточка удалена.";
    return;
  }
  const card = event.target.closest(".item-card");
  if (card) card.classList.toggle("is-active");
});
