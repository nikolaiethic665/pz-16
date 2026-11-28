"use strict";

const bookSelect = document.querySelector("#book-select");
const checkButton = document.querySelector("#check-button");
const result = document.querySelector("#result");
const status = document.querySelector("#status");

const catalog = {
  atlas: { title: "Атлас мира", available: true },
  novel: { title: "Загадки океана", available: false },
  guide: { title: "Путеводитель по космосу", available: true },
};

// Таймер имитирует задержку каталога в 900 мс.
// проверьте catalog[code].available: если true — resolve(book.title),
// иначе — reject(new Error("Книга временно недоступна")) .
function checkAvailability(code) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const book = catalog[code];
      if (book && book.available === true) resolve(book.title);
      else reject(new Error("Книга временно недоступна"));
    }, 900);
  });
}

checkButton.addEventListener("click", () => {
  checkButton.disabled = true;
  result.textContent = "Проверяем каталог...";
  status.className = "status status--working";
  status.textContent = "Ожидание ответа...";

  checkAvailability(bookSelect.value)
    .then((title) => {
      result.textContent = title;
      status.className = "status status--success";
      status.textContent = "Книга доступна.";
    })
    .catch((error) => {
      result.textContent = error.message;
      status.className = "status status--error";
      status.textContent = "Книга недоступна.";
    })
    .finally(() => { checkButton.disabled = false; });
});
