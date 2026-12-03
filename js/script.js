const screens = document.querySelectorAll(".screen");

function showScreen(screenId) {
    const targetScreen = document.getElementById(screenId);

    if (!targetScreen) {
        console.error(`Экран "${screenId}" не найден.`);
        return;
    }

    screens.forEach((screen) => {
        screen.classList.remove("active");
    });

    targetScreen.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Переходы вперёд
document.querySelectorAll("[data-next]").forEach((button) => {
    button.addEventListener("click", () => {
        const nextScreen = button.dataset.next;
        showScreen(nextScreen);
    });
});

// Возврат на предыдущие экраны
document.querySelectorAll("[data-back]").forEach((button) => {
    button.addEventListener("click", () => {
        const previousScreen = button.dataset.back;
        showScreen(previousScreen);
    });
});

// Начать приглашение заново
const restartButton = document.getElementById("restartButton");

if (restartButton) {
    restartButton.addEventListener("click", () => {
        showScreen("welcomeScreen");
    });
}

// Проверка логотипов: отсутствующие изображения скрываем,
// чтобы на странице не появлялись значки битых картинок.
document.querySelectorAll(".team-logo img").forEach((image) => {
    image.addEventListener("error", () => {
        image.closest(".team-logo").style.display = "none";
        console.warn(`Не удалось загрузить логотип: ${image.src}`);
    });
});