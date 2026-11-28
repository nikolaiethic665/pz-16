const list = document.querySelector("#parcel-list");
const status = document.querySelector("#status");
const summary = document.querySelector("#summary");
const scenario = document.querySelector("#scenario");
const loadButton = document.querySelector("#load-button");
const cancelButton = document.querySelector("#cancel-button");
let activeController = null;
let serial = 0;
function setStatus(message, kind = "info") {
  status.textContent = message;
  status.dataset.kind = kind;
}
function renderParcels(items) {
  list.replaceChildren();
  summary.textContent = `Доставок: ${items.length}`;
  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Доставок нет.";
    list.append(empty);
  }
  for (const parcel of items) {
    const card = document.createElement("article");
    card.className = "card";
    const title = document.createElement("h3");
    title.textContent = `Доставка #${parcel.id}`;
    const info = document.createElement("p");
    info.textContent = [parcel.recipient, parcel.destination, parcel.state].join(" · ");
    card.append(title, info);
    list.append(card);
  }
}

async function loadParcels() {
  const requestId = ++serial;
  if (activeController) activeController.abort();
  const controller = new AbortController();
  activeController = controller;
  cancelButton.disabled = false;
  setStatus("Загрузка…");
  let timedOut = false;
  const timeoutId = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, 2500);
  try {
    const mode = encodeURIComponent(scenario.value);
    const response = await fetch(`/api/parcels?mode=${mode}`, { signal: controller.signal });
    if (response.status === 503) throw new Error("HTTP 503. Сервер временно недоступен.");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data.items)) throw new Error("Ответ не содержит список доставок.");
    if (requestId !== serial) return;
    renderParcels(data.items);
    setStatus("Запрос завершён.", "success");
  } catch (error) {
    if (requestId !== serial) return;
    if (error.name === "AbortError") {
      setStatus(timedOut ? "Тайм-аут 2500 мс." : "Запрос отменён пользователем.", "error");
    } else if (error instanceof SyntaxError) {
      setStatus("Сервер вернул некорректный JSON.", "error");
    } else if (error instanceof TypeError) {
      setStatus("Сетевая ошибка при загрузке доставок.", "error");
    } else {
      setStatus(error.message, "error");
    }
  } finally {
    clearTimeout(timeoutId);
    if (requestId === serial) {
      activeController = null;
      cancelButton.disabled = true;
    }
  }
}
loadButton.addEventListener("click", loadParcels);
cancelButton.addEventListener("click", () => activeController?.abort());
