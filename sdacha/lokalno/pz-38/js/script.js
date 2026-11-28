"use strict";

const searchInput = document.querySelector("#search-input");
const ideaForm = document.querySelector("#idea-form");
const ideaInput = document.querySelector("#idea-input");
const list = document.querySelector("#ideas-list");
const count = document.querySelector("#favorite-count");
const status = document.querySelector("#board-status");

function updateCount() {
  count.textContent = list.querySelectorAll(".fav-button.is-favorite").length;
}

function filterIdeas() {
  const query = searchInput.value.trim().toLowerCase();
  for (const card of list.querySelectorAll(".idea-card")) {
    const matches = card.dataset.title.toLowerCase().includes(query);
    card.classList.toggle("is-hidden", !matches);
  }
}
searchInput.addEventListener("input", filterIdeas);
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    searchInput.value = "";
    filterIdeas();
  }
});
ideaForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = ideaInput.value.trim();
  if (!title) {
    status.textContent = "Введите идею.";
    return;
  }
  const card = document.createElement("li");
  card.className = "idea-card";
  card.dataset.title = title;
  const label = document.createElement("span");
  label.textContent = title;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "fav-button";
  button.textContent = "☆";
  button.setAttribute("aria-label", "Избранное");
  button.setAttribute("aria-pressed", "false");
  card.append(label, button);
  list.append(card);
  ideaInput.value = "";
  status.textContent = "Идея добавлена.";
  filterIdeas();
});
list.addEventListener("click", (event) => {
  const button = event.target.closest(".fav-button");
  if (!button) return;
  const favorite = button.classList.toggle("is-favorite");
  button.textContent = favorite ? "★" : "☆";
  button.setAttribute("aria-pressed", String(favorite));
  updateCount();
});
updateCount();
