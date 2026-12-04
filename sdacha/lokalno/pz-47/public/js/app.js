const form = document.querySelector("#task-form");
const list = document.querySelector("#task-list");
const status = document.querySelector("#status");
const summary = document.querySelector("#summary");
const filter = document.querySelector("#filter");
const search = document.querySelector("#search");
const submitButton = document.querySelector("#submit-button");
let tasks = [];
function setStatus(message, kind = "info") {
  status.textContent = message;
  status.dataset.kind = kind;
}
async function apiRequest(path, options = {}) {
  const response = await fetch(path, options);
  if (response.status === 204) return null;
  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.error || `HTTP ${response.status}`);
  }
  return response.json();
}

function renderTasks() {
  const query = search.value.trim().toLowerCase();
  const doneCount = tasks.filter((task) => task.done).length;
  summary.textContent = `Всего: ${tasks.length}. Активных: ${tasks.length - doneCount}. Выполнено: ${doneCount}.`;
  const filtered = tasks.filter((task) => {
    const matchesText = task.title.toLowerCase().includes(query);
    const matchesStatus = filter.value === "all" ||
      (filter.value === "done" && task.done) ||
      (filter.value === "active" && !task.done);
    return matchesText && matchesStatus;
  });
  list.replaceChildren();
  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Подходящих задач нет.";
    list.append(empty);
  }
  for (const task of filtered) {
    const card = document.createElement("article");
    card.className = "card";
    const title = document.createElement("h3");
    title.textContent = task.title;
    const details = document.createElement("p");
    details.textContent = `${task.category} · ${task.priority} · ${task.done ? "Выполнено" : "Активна"}`;
    card.append(title, details);
    const actions = [["toggle", task.done ? "Вернуть" : "Выполнено"], ["delete", "Удалить"]];
    for (const [action, text] of actions) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = text;
      button.dataset.action = action;
      button.dataset.id = task.id;
      card.append(button);
    }
    list.append(card);
  }
}

let loadSerial = 0;
async function loadTasks() {
  const request = ++loadSerial;
  try {
    const data = await apiRequest("/api/tasks");
    if (!Array.isArray(data.items)) throw new Error("В ответе отсутствует список задач.");
    if (request !== loadSerial) return false;
    tasks = data.items;
    renderTasks();
    setStatus("Задачи загружены.", "success");
    return true;
  } catch (error) {
    if (request === loadSerial) setStatus(error.message, "error");
    return false;
  }
}

function jsonOptions(method, payload) {
  return { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) };
}
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;
  const title = form.elements.title.value.trim();
  if (title.length < 4) {
    setStatus("Введите название от 4 символов.", "error");
    return;
  }
  const category = form.elements.category.value;
  const priority = form.elements.priority.value;
  submitButton.disabled = true;
  try {
    await apiRequest("/api/tasks", jsonOptions("POST", { title, category, priority }));
    form.reset();
    if (await loadTasks()) setStatus("Задача создана.", "success");
  } catch (error) {
    setStatus(error.message, "error");
  } finally {
    submitButton.disabled = false;
  }
});

list.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button || button.disabled) return;
  const task = tasks.find((item) => String(item.id) === button.dataset.id);
  if (!task) return;
  const deleting = button.dataset.action === "delete";
  button.disabled = true;
  try {
    const options = deleting ? { method: "DELETE" } : jsonOptions("PATCH", { done: !task.done });
    await apiRequest(`/api/tasks/${task.id}`, options);
    if (await loadTasks()) setStatus(deleting ? "Задача удалена." : "Статус изменён.", "success");
  } catch (error) {
    setStatus(error.message, "error");
  } finally {
    button.disabled = false;
  }
});
filter.addEventListener("change", renderTasks);
search.addEventListener("input", renderTasks);
document.querySelector("#refresh-button").addEventListener("click", loadTasks);
loadTasks();
