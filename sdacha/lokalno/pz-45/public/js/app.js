const list = document.querySelector("#movie-list");
const status = document.querySelector("#status");
const summary = document.querySelector("#summary");
const search = document.querySelector("#search");
const genre = document.querySelector("#genre");
let allMovies = [];
function setStatus(message, kind = "info") {
  status.textContent = message;
  status.dataset.kind = kind;
}
function normalizeMovie(raw) {
  function numberOrNull(value) {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    return null;
  }
  function strings(values) {
    return Array.isArray(values) ? values.filter((value) => typeof value === "string") : [];
  }
  return {
    title: typeof raw?.title === "string" ? raw.title : "Без названия",
    genre: typeof raw?.genre === "string" ? raw.genre : "Не указан",
    year: numberOrNull(raw?.year),
    rating: numberOrNull(raw?.rating),
    duration: numberOrNull(raw?.duration),
    sessions: strings(raw?.sessions),
    tags: strings(raw?.tags)
  };
}

function renderMovies(movies) {
  list.replaceChildren();
  if (!movies.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Фильмы не найдены.";
    list.append(empty);
  }
  for (const movie of movies) {
    const card = document.createElement("article");
    card.className = "card";
    const title = document.createElement("h3");
    title.textContent = movie.title;
    const details = document.createElement("p");
    details.textContent = `${movie.genre} · год: ${movie.year ?? "—"} · рейтинг: ${movie.rating ?? "—"} · минут: ${movie.duration ?? "—"}`;
    const sessions = document.createElement("p");
    sessions.textContent = movie.sessions.length ? `Сеансы: ${movie.sessions.join(", ")}` : "Сеансы пока не назначены";
    const tags = document.createElement("p");
    tags.textContent = `Теги: ${movie.tags.join(", ") || "—"}`;
    card.append(title, details, sessions, tags);
    list.append(card);
  }
}

function applyFilters() {
  const query = search.value.trim().toLowerCase();
  const movies = allMovies.filter((movie) => {
    const matchesTitle = movie.title.toLowerCase().includes(query);
    const matchesGenre = genre.value === "all" || genre.value === movie.genre;
    return matchesTitle && matchesGenre;
  });
  summary.textContent = `Найдено: ${movies.length} из ${allMovies.length}`;
  renderMovies(movies);
}

async function fetchMovies(empty = false) {
  try {
    const response = await fetch(empty ? "/api/movies?empty=1" : "/api/movies");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const result = await response.json();
    if (!Array.isArray(result.data?.movies)) throw new Error("Отсутствует массив data.movies.");
    allMovies = result.data.movies.map(normalizeMovie);
    applyFilters();
    setStatus("Данные получены.", "success");
  } catch (error) {
    setStatus(`Ошибка: ${error.message}`, "error");
  }
}

document.querySelector("#load-button").addEventListener("click", () => fetchMovies());
document.querySelector("#clear-button").addEventListener("click", () => fetchMovies(true));
search.addEventListener("input", applyFilters);
genre.addEventListener("change", applyFilters);
fetchMovies();
