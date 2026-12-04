const form = document.querySelector("#ticket-form");
const list = document.querySelector("#ticket-list");
const status = document.querySelector("#status");
const summary = document.querySelector("#summary");
const refreshButton = document.querySelector("#refresh-button");
const sendButton = document.querySelector("#send-button");
function setStatus(text, kind = "info") {
  status.textContent = text;
  status.dataset.kind = kind;
}
function renderTickets(items) {
  list.replaceChildren();
  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Обращений пока нет.";
    list.append(empty);
  }
  for (const ticket of items) {
    const card = document.createElement("article");
    card.className = "card";
    const title = document.createElement("h3");
    title.textContent = `#${ticket.id} · ${ticket.customer}`;
    const problem = document.createElement("p");
    problem.textContent = ticket.problem;
    const state = document.createElement("p");
    state.textContent = ticket.status;
    card.append(title, problem, state);
    list.append(card);
  }
}

async function loadTickets() {
  try {
    const response = await fetch("/api/tickets");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data.items)) throw new Error("Массив обращений отсутствует.");
    renderTickets(data.items);
    summary.textContent = `Всего обращений: ${data.total}`;
    setStatus("Обращения загружены.", "success");
    return true;
  } catch (error) {
    setStatus(`Ошибка загрузки: ${error.message}`, "error");
    return false;
  }
}

async function createTicket(payload) {
  const response = await fetch("/api/tickets", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || `HTTP ${response.status}`);
  return data;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (sendButton.disabled) return;
  const customer = form.elements.customer.value.trim();
  const problem = form.elements.problem.value.trim();
  if (customer.length < 2 || problem.length < 5) {
    setStatus("Введите имя от 2 и описание от 5 символов.", "error");
    return;
  }
  sendButton.disabled = true;
  try {
    const result = await createTicket({ customer, problem });
    form.reset();
    if (await loadTickets()) setStatus(result.message, "success");
  } catch (error) {
    setStatus(`Ошибка отправки: ${error.message}`, "error");
  } finally {
    sendButton.disabled = false;
  }
});
refreshButton.addEventListener("click", loadTickets);
loadTickets();
