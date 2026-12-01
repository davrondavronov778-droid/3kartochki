console.log("JavaScript подключен");

// Шаг 2. Находим элементы
const cards = document.querySelectorAll(".product-card");
const favoritesCount = document.querySelector("#favorites-count");
const favoritesOnly = document.querySelector("#favorites-only");
const favoritesEmpty = document.querySelector("#favorites-empty");

console.log(cards.length);

// Шаг 4. Обновление счётчика, фильтрация карточек и сообщение о пустом списке
function updateCatalog() {
    // 1. Находим все карточки с классом .is-favorite и записываем их количество в счётчик
    const favoriteCards = document.querySelectorAll(".product-card.is-favorite");
    const count = favoriteCards.length;
    favoritesCount.textContent = count;

    // 2. Читаем состояние флажка
    const onlyFavorites = favoritesOnly.checked;

    // 3. Проходим по всем карточкам и обновляем свойство hidden
    cards.forEach((card) => {
        const isFavorite = card.classList.contains("is-favorite");
        card.hidden = onlyFavorites && !isFavorite;
    });

    // 4. Показываем сообщение, если фильтр включён и избранных 0 (иначе скрываем)
    favoritesEmpty.hidden = !(onlyFavorites && count === 0);
}

// Шаг 3. Переключение сердечка + ваши кнопки карточек
cards.forEach((card) => {
    const button = card.querySelector(".favorite-button");
    button.addEventListener("click", () => {
        const isFavorite = card.classList.toggle("is-favorite");
        if (isFavorite) {
            button.textContent = "♥";
        } else {
            button.textContent = "♡";
        }
        button.setAttribute("aria-pressed", String(isFavorite));
        updateCatalog();
    });

    // Логика ваших кнопок (Купить, Подробнее, Доставка, Очистить)
    const buyBtn = card.querySelector(".buy");
    const detailsBtn = card.querySelector(".details");
    const deliveryBtn = card.querySelector(".delivery");
    const clearBtn = card.querySelector(".clear");

    const messageEl = card.querySelector(".message");
    const infoEl = card.querySelector(".info");
    const deliveryInfoEl = card.querySelector(".delivery-info");

    buyBtn.addEventListener("click", function() {
        const productName = buyBtn.getAttribute("data-name");
        messageEl.textContent = productName + " добавлены в вашу корзину!";
    });

    detailsBtn.addEventListener("click", function() {
        infoEl.textContent = detailsBtn.getAttribute("data-details");
    });

    deliveryBtn.addEventListener("click", function() {
        deliveryInfoEl.textContent = "Доставка по городу - 300 р";
    });

    clearBtn.addEventListener("click", function() {
        messageEl.textContent = "";
        infoEl.textContent = "";
        deliveryInfoEl.textContent = "";
    });
});

// Назначаем обработчик флажку и обновляем каталог при запуске страницы
favoritesOnly.addEventListener("change", updateCatalog);
updateCatalog();
